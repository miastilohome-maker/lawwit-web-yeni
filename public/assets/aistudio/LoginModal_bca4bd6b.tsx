import { FormEvent, useEffect, useState } from 'react';
import { Lock, X } from 'lucide-react';
import { LawwitLogo } from './Navbar';

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSwitchToDemo: () => void;
}

export default function LoginModal({
  isOpen,
  onClose,
  onSwitchToDemo,
}: LoginModalProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [statusMessage, setStatusMessage] = useState('');

  useEffect(() => {
    if (isOpen) {
      setError('');
      setStatusMessage('');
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

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Lütfen kayıtlı kurumsal e-posta adresinizi girin.');
      return;
    }
    if (password.length < 6) {
      setError('Parolanız en az 6 karakter olmalıdır.');
      return;
    }
    setError('');
    setStatusMessage(
      'Avukat paneli oturum doğrulaması mevcut kimlik sistemine yönlendirilecektir.'
    );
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
      <div className="w-full max-w-md bg-white rounded-lg border border-[#E1E8F0] shadow-xl overflow-hidden">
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
          <h2 id="login-modal-title" className="text-lg font-bold text-[#142239]">
            Avukat Paneline Giriş Yapın
          </h2>
          <p className="mt-1 text-xs text-[#64748B]">
            Kayıtlı büro hesabınızla Lawwit hukuk işletim sistemine erişin.
          </p>

          <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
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
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="avukat@buro.av.tr"
                className="w-full px-3.5 py-2.5 text-sm border border-[#E1E8F0] rounded-md text-[#142239] focus:outline-none focus:ring-2 focus:ring-[#2165D5] focus:border-[#2165D5]"
              />
            </div>

            <div>
              <label
                htmlFor="login-password"
                className="block text-xs font-semibold text-[#142239] mb-1.5"
              >
                Parola
              </label>
              <input
                id="login-password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full px-3.5 py-2.5 text-sm border border-[#E1E8F0] rounded-md text-[#142239] focus:outline-none focus:ring-2 focus:ring-[#2165D5] focus:border-[#2165D5]"
              />
            </div>

            {error && (
              <p className="text-xs text-rose-700" role="alert">
                {error}
              </p>
            )}

            {statusMessage && (
              <div className="p-3 rounded-md bg-[#F5F7FA] border border-[#E1E8F0] text-xs text-[#142239]">
                {statusMessage}
              </div>
            )}

            <button
              type="submit"
              className="w-full py-2.5 px-4 text-sm font-medium text-white bg-[#2165D5] hover:bg-[#1953B5] rounded-md transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <Lock className="w-4 h-4" aria-hidden="true" />
              <span>Güvenli Giriş Yap</span>
            </button>
          </form>

          <div className="mt-5 pt-4 border-t border-[#E1E8F0] flex items-center justify-between text-xs text-[#64748B]">
            <span>Henüz kurumsal hesabınız yok mu?</span>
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
