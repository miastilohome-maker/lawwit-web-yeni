import { FormEvent, useState } from 'react';
import { ArrowRight, Check, ChevronDown, MessageCircle, X } from 'lucide-react';
import { FAQ_ENTRIES } from '../data/lawwitData';
import { LawwitLogo } from './Navbar';
import type { LegalDocKey } from './LegalInfoModal';

interface FaqAndFooterSectionProps {
  onOpenDemo: (topic?: string) => void;
  onOpenMevzuat: () => void;
  onSelectRiskModule: () => void;
  onOpenLegalDoc: (doc: LegalDocKey) => void;
}

export default function FaqAndFooterSection({
  onOpenDemo,
  onOpenMevzuat,
  onSelectRiskModule,
  onOpenLegalDoc,
}: FaqAndFooterSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [email, setEmail] = useState('');
  const [emailError, setEmailError] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setEmailError('Lütfen geçerli bir e-posta adresi girin.');
      return;
    }
    setEmailError('');
    setSubscribed(true);
    setEmail('');
  };

  return (
    <>
      {/* BÖLÜM 18 — SIKÇA SORULAN SORULAR */}
      <section
        id="sss"
        className="scroll-mt-20 bg-[#F5F7FA] py-16 lg:py-22 border-b border-[#E1E8F0]"
      >
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-[12px] font-semibold tracking-[0.12em] uppercase text-[#64748B] mb-3">
              SSS
            </p>
            <h2 className="text-[30px] sm:text-[36px] lg:text-[38px] font-bold tracking-tight text-[#142239] leading-[1.18]">
              Sıkça sorulan sorular
            </h2>
          </div>

          <div className="space-y-3">
            {FAQ_ENTRIES.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={item.question}
                  className={`bg-white border rounded-[10px] px-6 transition-colors ${
                    isOpen ? 'border-[#2165D5]' : 'border-[#E1E8F0]'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full py-5 flex items-center justify-between gap-4 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2165D5] rounded-sm"
                  >
                    <span className="text-[15.5px] font-semibold text-[#142239] leading-snug">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#2165D5]' : 'text-[#64748B]'
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div className="pb-5 text-[15px] text-[#64748B] leading-[1.65]">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* BÖLÜM 19 — HIZLI, GÜVENİLİR, KAYNAKLI ANİMASYONU */}
      <section className="bg-white py-16 lg:py-22 overflow-hidden select-none">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="flex items-start justify-between">
            <div
              className="text-5xl sm:text-7xl lg:text-[84px] font-bold tracking-tight text-transparent leading-none"
              style={{ WebkitTextStroke: '1.5px #CBD5E1' }}
            >
              Hızlı
            </div>

            <div className="hidden sm:flex w-16 h-16 rounded-full border border-[#E1E8F0] items-center justify-center animate-slow-spin">
              <span className="w-8 h-8 rounded-full bg-[#07182F] text-white text-[11px] font-bold flex items-center justify-center">
                L
              </span>
            </div>
          </div>

          <div className="my-3 text-center">
            <div className="text-5xl sm:text-7xl lg:text-[90px] font-bold tracking-tight text-[#07182F] leading-none">
              Güvenilir
            </div>
          </div>

          <div className="flex items-center justify-between mt-3">
            <ArrowRight className="w-9 h-9 text-[#E1E8F0] hidden sm:block" aria-hidden="true" />
            <div
              className="ml-auto text-5xl sm:text-7xl lg:text-[84px] font-bold tracking-tight text-transparent leading-none"
              style={{ WebkitTextStroke: '1.5px #CBD5E1' }}
            >
              Kaynaklı
            </div>
          </div>
        </div>
      </section>

      {/* BÖLÜM 20 — SAYFA SONU BANNERI */}
      <section className="bg-white pb-16 lg:pb-22">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-[12px] bg-gradient-to-br from-[#07182F] via-[#0B203C] to-[#102846] text-white px-6 py-14 sm:px-12 sm:py-16 text-center border border-[#102846]">
            <h2 className="text-[30px] sm:text-[38px] font-bold tracking-tight text-white leading-[1.18]">
              Hukuk pratiğinizi bugün dönüştürün
            </h2>
            <p className="mt-4 text-[16px] text-slate-300 max-w-xl mx-auto leading-[1.65]">
              Ekibimiz Lawwit&apos;i büronuzun kendi dosyaları üzerinde size özel olarak tanıtır;
              kurulumdan ekip eğitimine kadar yanınızdayız.
            </p>
            <div className="mt-8">
              <button
                type="button"
                onClick={() => onOpenDemo()}
                className="inline-flex items-center justify-center gap-2 h-11 px-6 text-[14.5px] font-medium text-[#07182F] bg-white hover:bg-[#F5F7FA] rounded-lg transition-colors cursor-pointer"
              >
                <span>Demo Talep Et</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* BÖLÜM 21 — KOYU LACİVERT FOOTER */}
      <footer className="bg-[#07182F] text-slate-300 pt-16 pb-12 border-t border-white/10">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
            {/* Column 1: Brand & Contact */}
            <div className="lg:col-span-3 space-y-4">
              <LawwitLogo dark />
              <p className="text-[13.5px] text-slate-300/80 leading-[1.6] max-w-xs">
                Türk hukukuna özel yapay zeka destekli hukuk işletim sistemi.
              </p>
              <div className="text-[13px] text-slate-300/80 space-y-1.5 pt-1">
                <div>
                  Destek:{' '}
                  <a
                    href="tel:+902129881330"
                    className="text-white font-mono hover:text-[#77A9F8] transition-colors"
                  >
                    0212 988 13 30
                  </a>
                </div>
                <div>
                  Satış:{' '}
                  <a
                    href="tel:+902129881330"
                    className="text-white font-mono hover:text-[#77A9F8] transition-colors"
                  >
                    0212 988 13 30
                  </a>
                </div>
              </div>
            </div>

            {/* Column 2: Ürün */}
            <div className="lg:col-span-2 space-y-3">
              <h3 className="text-[13.5px] font-semibold text-white">Ürün</h3>
              <ul className="space-y-2 text-[13.5px] text-slate-300/80">
                <li>
                  <a href="#dilekce" className="hover:text-white transition-colors">
                    Dilekçe Sihirbazı
                  </a>
                </li>
                <li>
                  <a href="#kurumsal" className="hover:text-white transition-colors">
                    Sözleşme Odası
                  </a>
                </li>
                <li>
                  <a href="#kurumsal" className="hover:text-white transition-colors">
                    Sözleşme Yönetimi
                  </a>
                </li>
                <li>
                  <a href="#emsal" className="hover:text-white transition-colors">
                    Emsal Karar
                  </a>
                </li>
                <li>
                  <a
                    href="#moduller"
                    onClick={onSelectRiskModule}
                    className="hover:text-white transition-colors"
                  >
                    Risk Analizi
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={onOpenMevzuat}
                    className="hover:text-white transition-colors cursor-pointer text-left"
                  >
                    Mevzuat &amp; Kanun
                  </button>
                </li>
                <li>
                  <a href="#kurumsal" className="hover:text-white transition-colors">
                    Hukuk API
                  </a>
                </li>
                <li>
                  <a href="#mobil" className="hover:text-white transition-colors">
                    Android Uygulaması
                  </a>
                </li>
              </ul>
            </div>

            {/* Column 3: Çözümler */}
            <div className="lg:col-span-2 space-y-3">
              <h3 className="text-[13.5px] font-semibold text-white">Çözümler</h3>
              <ul className="space-y-2 text-[13.5px] text-slate-300/80">
                <li>
                  <a href="#fiyatlandirma" className="hover:text-white transition-colors">
                    Bireysel Avukatlar
                  </a>
                </li>
                <li>
                  <a href="#fiyatlandirma" className="hover:text-white transition-colors">
                    Hukuk Büroları
                  </a>
                </li>
                <li>
                  <a href="#kurumsal" className="hover:text-white transition-colors">
                    Şirket Hukuk Birimleri
                  </a>
                </li>
                <li>
                  <a href="#kurumsal" className="hover:text-white transition-colors">
                    Kamu Kurumları
                  </a>
                </li>
              </ul>
            </div>

            {/* Column 4: Kaynaklar */}
            <div className="lg:col-span-1 space-y-3">
              <h3 className="text-[13.5px] font-semibold text-white">Kaynaklar</h3>
              <ul className="space-y-2 text-[13.5px] text-slate-300/80">
                <li>
                  <a href="#derin-analiz" className="hover:text-white transition-colors">
                    Blog
                  </a>
                </li>
                <li>
                  <a href="#dilekce" className="hover:text-white transition-colors">
                    Kılavuzlar
                  </a>
                </li>
                <li>
                  <a href="#sss" className="hover:text-white transition-colors">
                    SSS
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenDemo('Webinarlar & Canlı Oturum')}
                    className="hover:text-white transition-colors cursor-pointer text-left"
                  >
                    Webinarlar
                  </button>
                </li>
              </ul>
            </div>

            {/* Column 5: Şirket */}
            <div className="lg:col-span-2 space-y-3">
              <h3 className="text-[13.5px] font-semibold text-white">Şirket</h3>
              <ul className="space-y-2 text-[13.5px] text-slate-300/80">
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenLegalDoc('gizlilik')}
                    className="hover:text-white transition-colors cursor-pointer text-left"
                  >
                    Gizlilik Politikası
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenLegalDoc('kvkk')}
                    className="hover:text-white transition-colors cursor-pointer text-left"
                  >
                    KVKK Aydınlatma Metni
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenLegalDoc('kullanim')}
                    className="hover:text-white transition-colors cursor-pointer text-left"
                  >
                    Kullanım Şartları
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenLegalDoc('cerez')}
                    className="hover:text-white transition-colors cursor-pointer text-left"
                  >
                    Çerez Politikası
                  </button>
                </li>
                <li>
                  <a href="#destek" className="hover:text-white transition-colors">
                    İletişim
                  </a>
                </li>
              </ul>
            </div>

            {/* Column 6: Bültenimize Abone Olun */}
            <div className="lg:col-span-2 space-y-3">
              <h3 className="text-[13.5px] font-semibold text-white">Bültenimize Abone Olun</h3>
              <p className="text-[13px] text-slate-300/80 leading-[1.6]">
                Yeniliklerden ve ürün duyurularımızdan haberdar olun.
              </p>

              {subscribed ? (
                <div className="flex items-center gap-1.5 text-[13px] text-[#77A9F8] pt-1">
                  <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Kaydınız alındı.</span>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} noValidate className="space-y-2.5">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (emailError) setEmailError('');
                    }}
                    placeholder="E-posta adresiniz"
                    aria-label="E-posta adresiniz"
                    className="w-full h-10 px-3.5 text-[13.5px] bg-[#102846] border border-white/15 rounded-lg text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#2165D5]"
                  />
                  <button
                    type="submit"
                    className="w-full h-10 px-4 text-[13.5px] font-medium text-white bg-[#2165D5] hover:bg-[#1953B5] rounded-lg transition-colors inline-flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <span>Abone Ol</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                  {emailError && (
                    <p className="text-[12px] text-[#77A9F8]" role="alert">
                      {emailError}
                    </p>
                  )}
                </form>
              )}
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[12.5px] text-slate-400">
            <div>
              <div>Hukuk&amp;Adliye Huk. Teknol. Tic. Ltd. Şti. — İstanbul, Türkiye</div>
              <div className="mt-1">© 2026 Lawwit.ai. Tüm hakları saklıdır.</div>
            </div>

            <div className="flex items-center gap-2 w-full sm:w-auto">
              <button
                type="button"
                onClick={() => setChatOpen((prev) => !prev)}
                className="w-full sm:w-auto inline-flex items-center justify-between gap-3 px-4 py-2.5 rounded-lg bg-white text-[#142239] text-[12.5px] font-medium text-left hover:bg-[#F5F7FA] transition-colors cursor-pointer"
              >
                <span>
                  Bir sorunuz mu var? Planlar, modüller ve demo hakkında bana sorabilirsiniz.
                </span>
                <span className="w-7 h-7 rounded-md bg-[#2165D5] text-white flex items-center justify-center shrink-0">
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                </span>
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* Interactive Support Helper Popover (360px-safe responsive width) */}
      {chatOpen && (
        <div className="fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-40 w-[calc(100vw-2rem)] sm:w-80 max-w-sm bg-white border border-[#E1E8F0] rounded-[10px] shadow-[0_12px_32px_rgba(7,24,47,0.18)] overflow-hidden">
          <div className="px-4 py-3.5 bg-[#07182F] text-white flex items-center justify-between">
            <div className="text-[13.5px] font-semibold">Lawwit Destek</div>
            <button
              type="button"
              onClick={() => setChatOpen(false)}
              aria-label="Kapat"
              className="text-slate-300 hover:text-white cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          <div className="p-4 space-y-3.5 text-[13.5px] text-[#64748B]">
            <p className="leading-[1.6]">
              Merhaba! Planlar, modüller veya büronuza özel canlı demo kurulumu hakkında hemen
              destek alabilirsiniz.
            </p>
            <button
              type="button"
              onClick={() => {
                setChatOpen(false);
                onOpenDemo('Canlı Destek & Demo');
              }}
              className="w-full h-10 px-4 text-[13.5px] font-medium text-white bg-[#2165D5] hover:bg-[#1953B5] rounded-lg cursor-pointer"
            >
              Canlı Demo Planla
            </button>
          </div>
        </div>
      )}
    </>
  );
}
