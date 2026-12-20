import { FormEvent, useEffect, useState } from 'react';
import { Check, Loader2, X } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

interface DemoModalProps {
  isOpen: boolean;
  initialTopic: string;
  onClose: () => void;
}

interface FormState {
  fullName: string;
  email: string;
  phone: string;
  firmName: string;
  topic: string;
}

export default function DemoModal({ isOpen, initialTopic, onClose }: DemoModalProps) {
  const { user, profile, saveDemoRequest } = useAuth();
  const [form, setForm] = useState<FormState>({
    fullName: '',
    email: '',
    phone: '',
    firmName: '',
    topic: initialTopic || 'Pro Planı',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [submitError, setSubmitError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [savedToAccount, setSavedToAccount] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setForm((prev) => ({
        fullName: profile?.fullName || user?.displayName || prev.fullName,
        email: profile?.email || user?.email || prev.email,
        phone: profile?.phone || prev.phone,
        firmName: profile?.firmName || prev.firmName,
        topic: initialTopic || 'Pro Planı',
      }));
      setErrors({});
      setSubmitError('');
      setSubmitted(false);
      setSavedToAccount(false);
    }
  }, [isOpen, initialTopic, profile, user]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof FormState, string>> = {};
    if (form.fullName.trim().length < 3) {
      nextErrors.fullName = 'Lütfen adınızı ve soyadınızı girin.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Geçerli bir e-posta adresi girin.';
    }
    const digitsOnly = form.phone.replace(/\D/g, '');
    if (digitsOnly.length < 10) {
      nextErrors.phone = 'En az 10 haneli geçerli bir telefon numarası girin.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitError('');
    if (!validate()) return;

    if (user && user.emailVerified) {
      setSubmitting(true);
      try {
        const persisted = await saveDemoRequest({
          fullName: form.fullName,
          email: form.email,
          phone: form.phone,
          firmName: form.firmName,
          topic: form.topic || 'Pro Planı',
        });
        setSavedToAccount(persisted);
        setSubmitted(true);
      } catch {
        setSubmitError('Demo talebi hesabınıza kaydedilirken bir hata oluştu. Lütfen tekrar deneyin.');
      } finally {
        setSubmitting(false);
      }
      return;
    }

    setSavedToAccount(false);
    setSubmitted(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#07182F]/70 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="demo-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-lg bg-white rounded-lg border border-[#E1E8F0] shadow-xl overflow-hidden">
        <div className="px-6 py-5 border-b border-[#E1E8F0] flex items-center justify-between gap-4">
          <div>
            <h2 id="demo-modal-title" className="text-lg font-bold text-[#142239]">
              Canlı Demo Planlayın
            </h2>
            <p className="text-xs text-[#64748B] mt-0.5">
              25 dakikalık birebir ürün tanıtımı — büronuzun iş akışına özel
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Kapat"
            className="w-9 h-9 rounded-md flex items-center justify-center text-[#64748B] hover:bg-[#F5F7FA] hover:text-[#142239] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6">
          {submitted ? (
            <div className="py-6 text-center space-y-4">
              <div className="w-12 h-12 rounded-md bg-[#F5F7FA] border border-[#E1E8F0] text-[#2165D5] flex items-center justify-center mx-auto">
                <Check className="w-6 h-6" aria-hidden="true" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-[#142239]">
                  {savedToAccount ? 'Demo talebiniz hesabınıza kaydedildi' : 'Demo talebiniz alındı'}
                </h3>
                <p className="mt-2 text-sm text-[#64748B] leading-relaxed max-w-sm mx-auto">
                  Teşekkürler{' '}
                  <span className="font-semibold text-[#142239]">{form.fullName}</span>. Hukuk
                  teknolojisi ekibimiz <span className="font-medium">{form.topic}</span> kapsamında
                  1 iş günü içinde <span className="font-medium">{form.email}</span> adresinden
                  sizinle iletişime geçecektir.
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="mt-2 px-6 py-2.5 text-sm font-medium text-white bg-[#07182F] hover:bg-[#102846] rounded-md transition-colors cursor-pointer"
              >
                Sayfaya Dön
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div>
                <label
                  htmlFor="demo-name"
                  className="block text-xs font-semibold text-[#142239] mb-1.5"
                >
                  Ad Soyad *
                </label>
                <input
                  id="demo-name"
                  type="text"
                  maxLength={100}
                  value={form.fullName}
                  onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                  placeholder="Av. Deniz Kaya"
                  className="w-full px-3.5 py-2.5 text-sm border border-[#E1E8F0] rounded-md text-[#142239] focus:outline-none focus:ring-2 focus:ring-[#2165D5] focus:border-[#2165D5]"
                />
                {errors.fullName && (
                  <p className="mt-1 text-xs text-rose-700" role="alert">
                    {errors.fullName}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="demo-email"
                    className="block text-xs font-semibold text-[#142239] mb-1.5"
                  >
                    İş E-postası *
                  </label>
                  <input
                    id="demo-email"
                    type="email"
                    maxLength={254}
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="deniz@kayahukuk.av.tr"
                    className="w-full px-3.5 py-2.5 text-sm border border-[#E1E8F0] rounded-md text-[#142239] focus:outline-none focus:ring-2 focus:ring-[#2165D5] focus:border-[#2165D5]"
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-rose-700" role="alert">
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="demo-phone"
                    className="block text-xs font-semibold text-[#142239] mb-1.5"
                  >
                    Telefon *
                  </label>
                  <input
                    id="demo-phone"
                    type="tel"
                    maxLength={30}
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="0532 000 00 00"
                    className="w-full px-3.5 py-2.5 text-sm border border-[#E1E8F0] rounded-md text-[#142239] focus:outline-none focus:ring-2 focus:ring-[#2165D5] focus:border-[#2165D5]"
                  />
                  {errors.phone && (
                    <p className="mt-1 text-xs text-rose-700" role="alert">
                      {errors.phone}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="demo-firm"
                    className="block text-xs font-semibold text-[#142239] mb-1.5"
                  >
                    Hukuk Bürosu / Kurum
                  </label>
                  <input
                    id="demo-firm"
                    type="text"
                    maxLength={120}
                    value={form.firmName}
                    onChange={(e) => setForm({ ...form, firmName: e.target.value })}
                    placeholder="Kaya Hukuk & Danışmanlık"
                    className="w-full px-3.5 py-2.5 text-sm border border-[#E1E8F0] rounded-md text-[#142239] focus:outline-none focus:ring-2 focus:ring-[#2165D5] focus:border-[#2165D5]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="demo-topic"
                    className="block text-xs font-semibold text-[#142239] mb-1.5"
                  >
                    İlgi Alanı / Plan
                  </label>
                  <input
                    id="demo-topic"
                    type="text"
                    maxLength={140}
                    value={form.topic}
                    onChange={(e) => setForm({ ...form, topic: e.target.value })}
                    className="w-full px-3.5 py-2.5 text-sm border border-[#E1E8F0] rounded-md text-[#142239] focus:outline-none focus:ring-2 focus:ring-[#2165D5] focus:border-[#2165D5]"
                  />
                </div>
              </div>

              {submitError && (
                <p className="text-xs text-rose-700" role="alert">
                  {submitError}
                </p>
              )}

              <div className="pt-2 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2.5 text-sm font-medium text-[#64748B] hover:text-[#142239] rounded-md cursor-pointer"
                >
                  Vazgeç
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="px-6 py-2.5 text-sm font-medium text-white bg-[#2165D5] hover:bg-[#1953B5] rounded-md transition-colors inline-flex items-center gap-2 cursor-pointer disabled:opacity-60"
                >
                  {submitting && <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />}
                  <span>Demo Talebini Gönder</span>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
