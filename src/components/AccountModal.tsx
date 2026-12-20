import { FormEvent, useEffect, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  LogOut,
  MailCheck,
  RefreshCw,
  Save,
  ShieldCheck,
  X,
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { LawwitLogo } from './Navbar';

interface AccountModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function AccountModal({ isOpen, onClose }: AccountModalProps) {
  const {
    user,
    profile,
    demoRequests,
    profileLoading,
    updateUserProfile,
    resendVerificationEmail,
    refreshVerificationStatus,
    logout,
  } = useAuth();

  const [fullName, setFullName] = useState('');
  const [firmName, setFirmName] = useState('');
  const [baroNo, setBaroNo] = useState('');
  const [phone, setPhone] = useState('');
  const [saving, setSaving] = useState(false);
  const [verifying, setVerifying] = useState(false);
  const [resending, setResending] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    setFullName(profile?.fullName ?? user?.displayName ?? '');
    setFirmName(profile?.firmName ?? '');
    setBaroNo(profile?.baroNo ?? '');
    setPhone(profile?.phone ?? '');
    setError('');
    setNotice('');
  }, [isOpen, profile, user]);

  useEffect(() => {
    if (!isOpen) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isOpen, onClose]);

  if (!isOpen || !user) return null;

  const displayName = profile?.fullName || user.displayName || user.email || 'Lawwit Üyesi';
  const initials = displayName
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');

  const handleSaveProfile = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setNotice('');

    if (fullName.trim().length < 2) {
      setError('Ad soyad en az 2 karakter olmalıdır.');
      return;
    }

    setSaving(true);
    try {
      await updateUserProfile({
        fullName,
        firmName,
        baroNo,
        phone,
      });
      setNotice('Profil bilgileriniz güvenle kaydedildi.');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Profil bilgileri güncellenemedi.');
    } finally {
      setSaving(false);
    }
  };

  const handleResendVerification = async () => {
    setError('');
    setNotice('');
    setResending(true);
    try {
      await resendVerificationEmail();
      setNotice('Doğrulama e-postası tekrar gönderildi. Lütfen gelen kutunuzu kontrol edin.');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Doğrulama e-postası gönderilemedi.');
    } finally {
      setResending(false);
    }
  };

  const handleCheckVerification = async () => {
    setError('');
    setNotice('');
    setVerifying(true);
    try {
      const verified = await refreshVerificationStatus();
      if (verified) {
        setNotice('E-posta adresiniz doğrulandı. Profiliniz artık aktif.');
      } else {
        setError('E-posta adresiniz henüz doğrulanmamış görünüyor. Bağlantıya tıkladıktan sonra tekrar deneyin.');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Doğrulama durumu kontrol edilemedi.');
    } finally {
      setVerifying(false);
    }
  };

  const handleLogout = async () => {
    setLoggingOut(true);
    try {
      await logout();
      onClose();
    } finally {
      setLoggingOut(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#07182F]/70 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="account-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-lg bg-white rounded-lg border border-[#E1E8F0] shadow-xl overflow-hidden max-h-[92dvh] flex flex-col">
        <div className="px-6 py-4 border-b border-[#E1E8F0] flex items-center justify-between shrink-0">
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

        <div className="p-6 overflow-y-auto space-y-5">
          {/* Account Header */}
          <div className="flex items-center gap-3.5 p-4 rounded-lg bg-[#F5F7FA] border border-[#E1E8F0]">
            <div className="w-11 h-11 rounded-lg bg-[#07182F] text-white font-bold text-sm flex items-center justify-center shrink-0">
              {initials || 'LW'}
            </div>
            <div className="min-w-0 flex-1">
              <h2
                id="account-modal-title"
                className="text-base font-bold text-[#142239] truncate"
              >
                {displayName}
              </h2>
              <p className="text-xs text-[#64748B] truncate">{user.email}</p>
            </div>
            {user.emailVerified ? (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-white border border-[#E1E8F0] text-[11px] font-semibold text-[#142239] shrink-0">
                <ShieldCheck className="w-3.5 h-3.5 text-[#2165D5]" aria-hidden="true" />
                Doğrulanmış
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-amber-50 border border-amber-200 text-[11px] font-semibold text-amber-800 shrink-0">
                <AlertCircle className="w-3.5 h-3.5" aria-hidden="true" />
                Doğrulama Bekliyor
              </span>
            )}
          </div>

          {!user.emailVerified ? (
            <div className="p-4 rounded-lg bg-amber-50/70 border border-amber-200 space-y-3">
              <div className="flex items-start gap-2.5">
                <MailCheck className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <h3 className="text-sm font-semibold text-[#142239]">
                    E-posta adresinizi doğrulayın
                  </h3>
                  <p className="mt-1 text-xs text-[#64748B] leading-relaxed">
                    Hesap güvenliğinizi korumak için profil bilgilerini kaydetmeden önce{' '}
                    <span className="font-medium text-[#142239]">{user.email}</span> adresine
                    gönderilen doğrulama bağlantısına tıklamanız gerekir.
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-2 pt-1">
                <button
                  type="button"
                  onClick={handleCheckVerification}
                  disabled={verifying}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-white bg-[#2165D5] hover:bg-[#1953B5] rounded-md transition-colors cursor-pointer disabled:opacity-60"
                >
                  {verifying ? (
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  ) : (
                    <RefreshCw className="w-3.5 h-3.5" />
                  )}
                  <span>Doğruladım, Kontrol Et</span>
                </button>
                <button
                  type="button"
                  onClick={handleResendVerification}
                  disabled={resending}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#142239] bg-white hover:bg-[#F5F7FA] border border-[#E1E8F0] rounded-md transition-colors cursor-pointer disabled:opacity-60"
                >
                  {resending && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                  <span>E-postayı Tekrar Gönder</span>
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSaveProfile} noValidate className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-[#142239]">Büro ve Hesap Bilgileri</h3>
                {profileLoading && (
                  <span className="inline-flex items-center gap-1 text-xs text-[#64748B]">
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    Yükleniyor
                  </span>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label
                    htmlFor="profile-fullname"
                    className="block text-xs font-semibold text-[#142239] mb-1.5"
                  >
                    Ad Soyad *
                  </label>
                  <input
                    id="profile-fullname"
                    type="text"
                    maxLength={100}
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Av. Deniz Kaya"
                    className="w-full px-3 py-2 text-sm border border-[#E1E8F0] rounded-md text-[#142239] focus:outline-none focus:ring-2 focus:ring-[#2165D5] focus:border-[#2165D5]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="profile-firm"
                    className="block text-xs font-semibold text-[#142239] mb-1.5"
                  >
                    Hukuk Bürosu / Kurum
                  </label>
                  <input
                    id="profile-firm"
                    type="text"
                    maxLength={120}
                    value={firmName}
                    onChange={(e) => setFirmName(e.target.value)}
                    placeholder="Kaya Hukuk & Danışmanlık"
                    className="w-full px-3 py-2 text-sm border border-[#E1E8F0] rounded-md text-[#142239] focus:outline-none focus:ring-2 focus:ring-[#2165D5] focus:border-[#2165D5]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="profile-baro"
                    className="block text-xs font-semibold text-[#142239] mb-1.5"
                  >
                    Baro Sicil No
                  </label>
                  <input
                    id="profile-baro"
                    type="text"
                    maxLength={40}
                    value={baroNo}
                    onChange={(e) => setBaroNo(e.target.value)}
                    placeholder="İstanbul Barosu / 12345"
                    className="w-full px-3 py-2 text-sm border border-[#E1E8F0] rounded-md text-[#142239] focus:outline-none focus:ring-2 focus:ring-[#2165D5] focus:border-[#2165D5]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="profile-phone"
                    className="block text-xs font-semibold text-[#142239] mb-1.5"
                  >
                    Telefon
                  </label>
                  <input
                    id="profile-phone"
                    type="tel"
                    maxLength={30}
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="0532 000 00 00"
                    className="w-full px-3 py-2 text-sm border border-[#E1E8F0] rounded-md text-[#142239] focus:outline-none focus:ring-2 focus:ring-[#2165D5] focus:border-[#2165D5]"
                  />
                </div>
              </div>

              <div className="flex justify-end">
                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-white bg-[#2165D5] hover:bg-[#1953B5] rounded-md transition-colors cursor-pointer disabled:opacity-60"
                >
                  {saving ? (
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  ) : (
                    <Save className="w-3.5 h-3.5" />
                  )}
                  <span>Değişiklikleri Kaydet</span>
                </button>
              </div>
            </form>
          )}

          {error && (
            <div
              className="p-3 rounded-md bg-rose-50 border border-rose-200 text-xs text-rose-800 leading-relaxed"
              role="alert"
            >
              {error}
            </div>
          )}

          {notice && (
            <div className="p-3 rounded-md bg-[#F5F7FA] border border-[#E1E8F0] text-xs text-[#142239] flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#2165D5] shrink-0 mt-0.5" aria-hidden="true" />
              <span>{notice}</span>
            </div>
          )}

          {user.emailVerified && demoRequests.length > 0 && (
            <div className="pt-4 border-t border-[#E1E8F0] space-y-2.5">
              <h3 className="text-xs font-bold uppercase tracking-wide text-[#64748B]">
                Kayıtlı Demo Talepleriniz ({demoRequests.length})
              </h3>
              <div className="space-y-2 max-h-40 overflow-y-auto pr-1">
                {demoRequests.map((req) => (
                  <div
                    key={req.id}
                    className="p-3 rounded-md bg-[#F5F7FA] border border-[#E1E8F0] flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-[#142239] truncate">{req.topic}</p>
                      <p className="text-[11px] text-[#64748B] truncate">
                        {req.firmName ? `${req.firmName} · ` : ''}
                        {req.phone}
                      </p>
                    </div>
                    <span className="text-[11px] font-medium text-[#2165D5] shrink-0">
                      Kaydedildi
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="px-6 py-4 border-t border-[#E1E8F0] bg-[#F5F7FA] flex items-center justify-between shrink-0">
          <button
            type="button"
            onClick={handleLogout}
            disabled={loggingOut}
            className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold text-rose-700 hover:bg-rose-50 rounded-md transition-colors cursor-pointer disabled:opacity-60"
          >
            {loggingOut ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
            ) : (
              <LogOut className="w-3.5 h-3.5" />
            )}
            <span>Çıkış Yap</span>
          </button>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-xs font-medium text-[#142239] bg-white hover:bg-slate-50 border border-[#E1E8F0] rounded-md transition-colors cursor-pointer"
          >
            Kapat
          </button>
        </div>
      </div>
    </div>
  );
}
