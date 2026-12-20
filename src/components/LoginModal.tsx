import { FormEvent, useEffect, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Eye,
  EyeOff,
  Loader2,
  Lock,
  Mail,
  UserPlus,
  X,
} from 'lucide-react';
import { LawwitLogo } from './Navbar';
import { useAuth } from '../contexts/AuthContext';

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSwitchToDemo: () => void;
  onOpenAccount?: () => void;
}

type AuthMode = 'login' | 'register' | 'reset';

function GoogleMark() {
  return (
    <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.49 12.27c0-.79-.07-1.54-.2-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"
      />
      <path
        fill="#FBBC05"
        d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"
      />
    </svg>
  );
}

export default function LoginModal({
  isOpen,
  onClose,
  onSwitchToDemo,
  onOpenAccount,
}: LoginModalProps) {
  const { signInWithGoogle, signInWithEmail, registerWithEmail, resetPassword } = useAuth();
  const [mode, setMode] = useState<AuthMode>('login');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [googleSubmitting, setGoogleSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [statusMessage, setStatusMessage] = useState('');

  useEffect(() => {
    if (isOpen) {
      setError('');
      setStatusMessage('');
      setPassword('');
      setConfirmPassword('');
      setShowPassword(false);
      setMode('login');
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const switchMode = (nextMode: AuthMode) => {
    setMode(nextMode);
    setError('');
    setStatusMessage('');
    setShowPassword(false);
  };

  const handleGoogleLogin = async () => {
    setError('');
    setStatusMessage('');
    setGoogleSubmitting(true);
    try {
      await signInWithGoogle();
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Google ile giriş yapılamadı.');
    } finally {
      setGoogleSubmitting(false);
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setStatusMessage('');

    const cleanEmail = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setError('Lütfen geçerli bir e-posta adresi girin.');
      return;
    }

    if (mode === 'reset') {
      setSubmitting(true);
      try {
        await resetPassword(cleanEmail);
        setStatusMessage(
          'Şifre sıfırlama bağlantısı e-posta adresinize gönderildi. Gelen kutunuzu ve spam klasörünü kontrol edin.'
        );
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Şifre sıfırlama bağlantısı gönderilemedi.');
      } finally {
        setSubmitting(false);
      }
      return;
    }

    if (password.length < 6) {
      setError('Parolanız en az 6 karakter olmalıdır.');
      return;
    }

    if (mode === 'register') {
      if (fullName.trim().length < 2) {
        setError('Lütfen adınızı ve soyadınızı girin (en az 2 karakter).');
        return;
      }
      if (password !== confirmPassword) {
        setError('Girdiğiniz parolalar eşleşmiyor.');
        return;
      }

      setSubmitting(true);
      try {
        const result = await registerWithEmail({
          fullName: fullName.trim(),
          email: cleanEmail,
          password,
        });
        setStatusMessage(
          result.verificationSent
            ? 'Hesabınız oluşturuldu ve e-posta doğrulama bağlantısı gönderildi. Doğrulama sonrası profiliniz aktif olacaktır.'
            : 'Hesabınız oluşturuldu. Hesabım ekranından e-posta doğrulamasını tamamlayabilirsiniz.'
        );
        if (onOpenAccount) {
          onClose();
          onOpenAccount();
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Kayıt işlemi tamamlanamadı.');
      } finally {
        setSubmitting(false);
      }
      return;
    }

    setSubmitting(true);
    try {
      await signInWithEmail(cleanEmail, password);
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Giriş yapılamadı.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#07182F]/70 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="login-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-md bg-white rounded-lg border border-[#E1E8F0] shadow-xl overflow-hidden max-h-[92dvh] overflow-y-auto">
        <div className="px-6 py-5 border-b border-[#E1E8F0] flex items-center justify-between">
          <LawwitLogo />
          <button
            type="button"
            onClick={onClose}
            aria-label="Kapat"
            className="w-9 h-9 rounded-md flex items-center justify-center text-[#64748B] hover:bg-[#F5F7FA] hover:text-[#142239] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6">
          {mode !== 'reset' ? (
            <>
              <div
                className="grid grid-cols-2 p-1 bg-[#F5F7FA] border border-[#E1E8F0] rounded-lg mb-5"
                role="tablist"
                aria-label="Hesap işlemleri"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={mode === 'login'}
                  onClick={() => switchMode('login')}
                  className={`py-2 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                    mode === 'login'
                      ? 'bg-white text-[#142239] shadow-xs border border-[#E1E8F0]'
                      : 'text-[#64748B] hover:text-[#142239]'
                  }`}
                >
                  Giriş Yap
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={mode === 'register'}
                  onClick={() => switchMode('register')}
                  className={`py-2 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                    mode === 'register'
                      ? 'bg-white text-[#142239] shadow-xs border border-[#E1E8F0]'
                      : 'text-[#64748B] hover:text-[#142239]'
                  }`}
                >
                  Kayıt Ol
                </button>
              </div>

              <h2 id="login-modal-title" className="text-lg font-bold text-[#142239]">
                {mode === 'login' ? 'Avukat Paneline Giriş Yapın' : 'Yeni Lawwit Hesabı Oluşturun'}
              </h2>
              <p className="mt-1 text-xs text-[#64748B]">
                {mode === 'login'
                  ? 'Google hesabınız veya kayıtlı e-posta ve parolanızla giriş yapın.'
                  : 'Büro profilinizi oluşturun ve hesap bilgilerinizi güvenle saklayın.'}
              </p>

              <button
                type="button"
                onClick={handleGoogleLogin}
                disabled={googleSubmitting || submitting}
                className="mt-5 w-full py-2.5 px-4 text-sm font-medium text-[#142239] bg-white hover:bg-[#F5F7FA] border border-[#E1E8F0] rounded-md transition-colors inline-flex items-center justify-center gap-2.5 cursor-pointer disabled:opacity-60"
              >
                {googleSubmitting ? (
                  <Loader2 className="w-4 h-4 animate-spin text-[#2165D5]" aria-hidden="true" />
                ) : (
                  <GoogleMark />
                )}
                <span>Google ile Devam Et</span>
              </button>

              <div className="my-5 flex items-center gap-3">
                <div className="h-px flex-1 bg-[#E1E8F0]" />
                <span className="text-[11px] font-medium text-[#64748B]">veya e-posta ile</span>
                <div className="h-px flex-1 bg-[#E1E8F0]" />
              </div>
            </>
          ) : (
            <div className="mb-5">
              <button
                type="button"
                onClick={() => switchMode('login')}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2165D5] hover:underline mb-3 cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Giriş ekranına dön</span>
              </button>
              <h2 id="login-modal-title" className="text-lg font-bold text-[#142239]">
                Parola Sıfırlama
              </h2>
              <p className="mt-1 text-xs text-[#64748B]">
                Kayıtlı e-posta adresinizi girin, size parola sıfırlama bağlantısı gönderelim.
              </p>
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            {mode === 'register' && (
              <div>
                <label
                  htmlFor="register-fullname"
                  className="block text-xs font-semibold text-[#142239] mb-1.5"
                >
                  Ad Soyad
                </label>
                <input
                  id="register-fullname"
                  type="text"
                  autoComplete="name"
                  maxLength={100}
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Av. Deniz Kaya"
                  className="w-full px-3.5 py-2.5 text-sm border border-[#E1E8F0] rounded-md text-[#142239] focus:outline-none focus:ring-2 focus:ring-[#2165D5] focus:border-[#2165D5]"
                />
              </div>
            )}

            <div>
              <label
                htmlFor="login-email"
                className="block text-xs font-semibold text-[#142239] mb-1.5"
              >
                E-posta Adresi
              </label>
              <input
                id="login-email"
                type="email"
                autoComplete="email"
                maxLength={254}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="avukat@buro.av.tr"
                className="w-full px-3.5 py-2.5 text-sm border border-[#E1E8F0] rounded-md text-[#142239] focus:outline-none focus:ring-2 focus:ring-[#2165D5] focus:border-[#2165D5]"
              />
            </div>

            {mode !== 'reset' && (
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label
                    htmlFor="login-password"
                    className="block text-xs font-semibold text-[#142239]"
                  >
                    Parola
                  </label>
                  {mode === 'login' && (
                    <button
                      type="button"
                      onClick={() => switchMode('reset')}
                      className="text-xs font-medium text-[#2165D5] hover:underline cursor-pointer"
                    >
                      Şifremi unuttum
                    </button>
                  )}
                </div>
                <div className="relative">
                  <input
                    id="login-password"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete={mode === 'register' ? 'new-password' : 'current-password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="En az 6 karakter"
                    className="w-full pl-3.5 pr-10 py-2.5 text-sm border border-[#E1E8F0] rounded-md text-[#142239] focus:outline-none focus:ring-2 focus:ring-[#2165D5] focus:border-[#2165D5]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? 'Parolayı gizle' : 'Parolayı göster'}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#64748B] hover:text-[#142239] cursor-pointer"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>
            )}

            {mode === 'register' && (
              <div>
                <label
                  htmlFor="register-confirm-password"
                  className="block text-xs font-semibold text-[#142239] mb-1.5"
                >
                  Parola Tekrar
                </label>
                <input
                  id="register-confirm-password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="new-password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Parolanızı tekrar girin"
                  className="w-full px-3.5 py-2.5 text-sm border border-[#E1E8F0] rounded-md text-[#142239] focus:outline-none focus:ring-2 focus:ring-[#2165D5] focus:border-[#2165D5]"
                />
              </div>
            )}

            {error && (
              <div
                className="p-3 rounded-md bg-rose-50 border border-rose-200 text-xs text-rose-800 leading-relaxed"
                role="alert"
              >
                {error}
              </div>
            )}

            {statusMessage && (
              <div className="p-3 rounded-md bg-[#F5F7FA] border border-[#E1E8F0] text-xs text-[#142239] leading-relaxed flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#2165D5] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{statusMessage}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={submitting || googleSubmitting}
              className="w-full py-2.5 px-4 text-sm font-medium text-white bg-[#2165D5] hover:bg-[#1953B5] rounded-md transition-colors inline-flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
            >
              {submitting ? (
                <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
              ) : mode === 'register' ? (
                <UserPlus className="w-4 h-4" aria-hidden="true" />
              ) : mode === 'reset' ? (
                <Mail className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Lock className="w-4 h-4" aria-hidden="true" />
              )}
              <span>
                {mode === 'register'
                  ? 'Hesap Oluştur'
                  : mode === 'reset'
                    ? 'Sıfırlama Bağlantısı Gönder'
                    : 'Güvenli Giriş Yap'}
              </span>
            </button>
          </form>

          <div className="mt-5 pt-4 border-t border-[#E1E8F0] flex items-center justify-between text-xs text-[#64748B]">
            <span>Kurumsal büro planı mı arıyorsunuz?</span>
            <button
              type="button"
              onClick={() => {
                onClose();
                onSwitchToDemo();
              }}
              className="font-semibold text-[#2165D5] hover:underline cursor-pointer"
            >
              Demo Talep Et
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
