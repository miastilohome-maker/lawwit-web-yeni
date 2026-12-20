import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  sendEmailVerification,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
  type User,
} from 'firebase/auth';
import {
  addDoc,
  collection,
  doc,
  getDoc,
  limit,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  type Timestamp,
} from 'firebase/firestore';
import {
  auth,
  db,
  FIREBASE_PROJECT_ID,
  googleProvider,
  handleFirestoreError,
  OperationType,
} from '../firebase';

export interface UserProfile {
  uid: string;
  email: string;
  fullName: string;
  firmName: string;
  baroNo: string;
  phone: string;
  createdAt?: Timestamp | null;
  updatedAt?: Timestamp | null;
}

export interface DemoRequestRecord {
  id: string;
  uid: string;
  topic: string;
  fullName: string;
  email: string;
  firmName: string;
  phone: string;
  createdAt?: Timestamp | null;
}

export interface RegisterInput {
  fullName: string;
  email: string;
  password: string;
  firmName?: string;
}

export interface UpdateProfileInput {
  fullName: string;
  firmName: string;
  baroNo: string;
  phone: string;
}

export interface DemoRequestInput {
  topic: string;
  fullName: string;
  email: string;
  firmName: string;
  phone: string;
}

interface AuthContextValue {
  user: User | null;
  profile: UserProfile | null;
  demoRequests: DemoRequestRecord[];
  authReady: boolean;
  profileLoading: boolean;
  signInWithGoogle: () => Promise<void>;
  signInWithEmail: (email: string, password: string) => Promise<void>;
  registerWithEmail: (input: RegisterInput) => Promise<{ verificationSent: boolean }>;
  resetPassword: (email: string) => Promise<void>;
  resendVerificationEmail: () => Promise<void>;
  refreshVerificationStatus: () => Promise<boolean>;
  updateUserProfile: (input: UpdateProfileInput) => Promise<void>;
  saveDemoRequest: (input: DemoRequestInput) => Promise<boolean>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function sanitizeBounded(value: string, maxLen: number): string {
  return value.trim().slice(0, maxLen);
}

function buildSafeFullName(rawName: string | null | undefined, email: string): string {
  const candidate = (rawName ?? '').trim();
  if (candidate.length >= 2) {
    return candidate.slice(0, 100);
  }
  const emailPrefix = email.split('@')[0]?.replace(/[._-]+/g, ' ').trim() ?? '';
  if (emailPrefix.length >= 2) {
    return emailPrefix.slice(0, 100);
  }
  return 'Lawwit Üyesi';
}

export function mapAuthErrorToTurkish(error: unknown): string {
  const code =
    typeof error === 'object' && error !== null && 'code' in error
      ? String((error as { code?: unknown }).code)
      : '';

  switch (code) {
    case 'auth/invalid-credential':
    case 'auth/user-not-found':
    case 'auth/wrong-password':
      return 'E-posta adresi veya parola hatalı. Bilgilerinizi kontrol edip tekrar deneyin.';
    case 'auth/invalid-email':
      return 'Lütfen geçerli bir e-posta adresi girin.';
    case 'auth/email-already-in-use':
      return 'Bu e-posta adresiyle kayıtlı bir hesap zaten var. Giriş Yap sekmesini kullanabilirsiniz.';
    case 'auth/weak-password':
      return 'Parolanız en az 6 karakterden oluşmalıdır.';
    case 'auth/too-many-requests':
      return 'Çok fazla deneme yapıldı. Lütfen birkaç dakika bekleyip tekrar deneyin.';
    case 'auth/popup-closed-by-user':
      return 'Google giriş penceresi kapatıldı. Devam etmek için tekrar deneyin.';
    case 'auth/popup-blocked':
      return 'Tarayıcınız giriş penceresini engelledi. Açılır pencerelere izin verip tekrar deneyin.';
    case 'auth/operation-not-allowed':
      return `E-posta/Parola ile giriş Firebase Konsolunda (Proje: ${FIREBASE_PROJECT_ID} → Authentication → Sign-in method → Email/Password) henüz etkinleştirilmemiş. Şimdilik Google ile hemen giriş yapabilirsiniz.`;
    case 'auth/network-request-failed':
      return 'İnternet bağlantısı kurulamadı. Bağlantınızı kontrol edip tekrar deneyin.';
    case 'auth/user-disabled':
      return 'Bu kullanıcı hesabı devre dışı bırakılmıştır.';
    default:
      if (error instanceof Error && error.message) {
        return error.message;
      }
      return 'İşlem sırasında beklenmeyen bir hata oluştu. Lütfen tekrar deneyin.';
  }
}

export function FirebaseProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [demoRequests, setDemoRequests] = useState<DemoRequestRecord[]>([]);
  const [authReady, setAuthReady] = useState(false);
  const [profileLoading, setProfileLoading] = useState(false);
  const [verificationNonce, setVerificationNonce] = useState(0);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      setUser(firebaseUser);
      setAuthReady(true);
      if (!firebaseUser) {
        setProfile(null);
        setDemoRequests([]);
        setProfileLoading(false);
      }
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (!user || !user.email || !user.emailVerified) {
      setProfile(null);
      setDemoRequests([]);
      setProfileLoading(false);
      return;
    }

    let cancelled = false;
    let unsubscribeProfile: (() => void) | null = null;
    let unsubscribeDemos: (() => void) | null = null;
    const profilePath = `users/${user.uid}`;
    const demoCollectionPath = `users/${user.uid}/demoRequests`;

    const initUserDocuments = async () => {
      setProfileLoading(true);
      try {
        const profileRef = doc(db, 'users', user.uid);
        const snap = await getDoc(profileRef);
        if (cancelled) return;

        if (!snap.exists()) {
          const initialProfile = {
            uid: user.uid,
            email: sanitizeBounded(user.email ?? '', 254),
            fullName: buildSafeFullName(user.displayName, user.email ?? ''),
            firmName: '',
            baroNo: '',
            phone: '',
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          };
          await setDoc(profileRef, initialProfile);
        }

        if (cancelled) return;

        unsubscribeProfile = onSnapshot(
          profileRef,
          (docSnap) => {
            if (docSnap.exists()) {
              setProfile(docSnap.data() as UserProfile);
            }
            setProfileLoading(false);
          },
          (error) => {
            setProfileLoading(false);
            console.error('Firestore profile listener error:', error);
          }
        );

        const demosQuery = query(
          collection(db, 'users', user.uid, 'demoRequests'),
          orderBy('createdAt', 'desc'),
          limit(20)
        );
        unsubscribeDemos = onSnapshot(
          demosQuery,
          (querySnap) => {
            const items: DemoRequestRecord[] = querySnap.docs.map((d) => ({
              id: d.id,
              ...(d.data() as Omit<DemoRequestRecord, 'id'>),
            }));
            setDemoRequests(items);
          },
          (error) => {
            console.error('Firestore demoRequests listener error:', error);
          }
        );
      } catch (error) {
        if (!cancelled) {
          setProfileLoading(false);
          try {
            handleFirestoreError(error, OperationType.WRITE, profilePath);
          } catch {
            // Logged via structured Firestore error handler; avoid crashing unmounted effect
          }
        }
      }
    };

    void initUserDocuments();

    return () => {
      cancelled = true;
      if (unsubscribeProfile) unsubscribeProfile();
      if (unsubscribeDemos) unsubscribeDemos();
      void demoCollectionPath;
    };
  }, [user, verificationNonce]);

  const signInWithGoogle = useCallback(async () => {
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (error) {
      throw new Error(mapAuthErrorToTurkish(error));
    }
  }, []);

  const signInWithEmail = useCallback(async (email: string, password: string) => {
    const cleanEmail = email.trim();
    if (!EMAIL_PATTERN.test(cleanEmail)) {
      throw new Error('Lütfen geçerli bir e-posta adresi girin.');
    }
    if (password.length < 6) {
      throw new Error('Parolanız en az 6 karakter olmalıdır.');
    }
    try {
      await signInWithEmailAndPassword(auth, cleanEmail, password);
    } catch (error) {
      throw new Error(mapAuthErrorToTurkish(error));
    }
  }, []);

  const registerWithEmail = useCallback(async (input: RegisterInput) => {
    const cleanName = sanitizeBounded(input.fullName, 100);
    const cleanEmail = sanitizeBounded(input.email, 254);

    if (cleanName.length < 2) {
      throw new Error('Ad soyad en az 2 karakter olmalıdır.');
    }
    if (!EMAIL_PATTERN.test(cleanEmail)) {
      throw new Error('Lütfen geçerli bir e-posta adresi girin.');
    }
    if (input.password.length < 6) {
      throw new Error('Parolanız en az 6 karakter olmalıdır.');
    }

    try {
      const credential = await createUserWithEmailAndPassword(auth, cleanEmail, input.password);
      await updateProfile(credential.user, { displayName: cleanName });
      let verificationSent = false;
      try {
        await sendEmailVerification(credential.user);
        verificationSent = true;
      } catch {
        verificationSent = false;
      }
      return { verificationSent };
    } catch (error) {
      throw new Error(mapAuthErrorToTurkish(error));
    }
  }, []);

  const resetPassword = useCallback(async (email: string) => {
    const cleanEmail = email.trim();
    if (!EMAIL_PATTERN.test(cleanEmail)) {
      throw new Error('Şifre sıfırlama bağlantısı için geçerli bir e-posta adresi girin.');
    }
    try {
      await sendPasswordResetEmail(auth, cleanEmail);
    } catch (error) {
      throw new Error(mapAuthErrorToTurkish(error));
    }
  }, []);

  const resendVerificationEmail = useCallback(async () => {
    if (!auth.currentUser) {
      throw new Error('Aktif kullanıcı oturumu bulunamadı.');
    }
    try {
      await sendEmailVerification(auth.currentUser);
    } catch (error) {
      throw new Error(mapAuthErrorToTurkish(error));
    }
  }, []);

  const refreshVerificationStatus = useCallback(async (): Promise<boolean> => {
    if (!auth.currentUser) return false;
    await auth.currentUser.reload();
    if (auth.currentUser.emailVerified) {
      await auth.currentUser.getIdToken(true);
      setUser(auth.currentUser);
      setVerificationNonce((n) => n + 1);
      return true;
    }
    return false;
  }, []);

  const updateUserProfile = useCallback(async (input: UpdateProfileInput) => {
    const current = auth.currentUser;
    if (!current || !current.emailVerified) {
      throw new Error('Profil bilgilerini kaydetmek için e-posta adresinizi doğrulamanız gerekir.');
    }

    const cleanFullName = sanitizeBounded(input.fullName, 100);
    const cleanFirmName = sanitizeBounded(input.firmName, 120);
    const cleanBaroNo = sanitizeBounded(input.baroNo, 40);
    const cleanPhone = sanitizeBounded(input.phone, 30);

    if (cleanFullName.length < 2) {
      throw new Error('Ad soyad en az 2 karakter olmalıdır.');
    }

    const path = `users/${current.uid}`;
    try {
      await updateProfile(current, { displayName: cleanFullName });
      await updateDoc(doc(db, 'users', current.uid), {
        fullName: cleanFullName,
        firmName: cleanFirmName,
        baroNo: cleanBaroNo,
        phone: cleanPhone,
        updatedAt: serverTimestamp(),
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, path);
    }
  }, []);

  const saveDemoRequest = useCallback(async (input: DemoRequestInput): Promise<boolean> => {
    const current = auth.currentUser;
    if (!current || !current.emailVerified) {
      return false;
    }

    const cleanTopic = sanitizeBounded(input.topic || 'Genel Ürün Demosu', 140);
    const cleanFullName = sanitizeBounded(input.fullName, 100);
    const cleanEmail = sanitizeBounded(input.email, 254);
    const cleanFirmName = sanitizeBounded(input.firmName, 120);
    const cleanPhone = sanitizeBounded(input.phone, 30);

    if (
      cleanTopic.length < 2 ||
      cleanFullName.length < 2 ||
      !EMAIL_PATTERN.test(cleanEmail) ||
      cleanPhone.length < 6
    ) {
      return false;
    }

    const path = `users/${current.uid}/demoRequests`;
    try {
      await addDoc(collection(db, 'users', current.uid, 'demoRequests'), {
        uid: current.uid,
        topic: cleanTopic,
        fullName: cleanFullName,
        email: cleanEmail,
        firmName: cleanFirmName,
        phone: cleanPhone,
        createdAt: serverTimestamp(),
      });
      return true;
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, path);
    }
  }, []);

  const logout = useCallback(async () => {
    await signOut(auth);
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      profile,
      demoRequests,
      authReady,
      profileLoading,
      signInWithGoogle,
      signInWithEmail,
      registerWithEmail,
      resetPassword,
      resendVerificationEmail,
      refreshVerificationStatus,
      updateUserProfile,
      saveDemoRequest,
      logout,
    }),
    [
      user,
      profile,
      demoRequests,
      authReady,
      profileLoading,
      signInWithGoogle,
      signInWithEmail,
      registerWithEmail,
      resetPassword,
      resendVerificationEmail,
      refreshVerificationStatus,
      updateUserProfile,
      saveDemoRequest,
      logout,
    ]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used within a FirebaseProvider');
  }
  return ctx;
}
