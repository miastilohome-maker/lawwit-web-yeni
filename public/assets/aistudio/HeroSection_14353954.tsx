import { useState } from 'react';
import {
  ArrowRight,
  Check,
  Pause,
  Play,
  Smartphone,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { TRUST_LOGOS } from '../data/lawwitData';

interface HeroSectionProps {
  onOpenDemo: (topic?: string) => void;
}

export default function HeroSection({ onOpenDemo }: HeroSectionProps) {
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);

  return (
    <>
      {/* BÖLÜM 1 — ANA BANNER (11.000.000+ KARAR.) */}
      <section className="relative bg-gradient-to-br from-[#07182F] via-[#0B203C] to-[#102846] text-white overflow-hidden">
        {/* Controlled corporate grid texture — zero neon or excessive glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.05]"
          style={{
            backgroundImage:
              'linear-gradient(to right, #77A9F8 1px, transparent 1px), linear-gradient(to bottom, #77A9F8 1px, transparent 1px)',
            backgroundSize: '80px 80px',
          }}
        />

        <div className="relative max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 lg:py-20 min-h-[360px] sm:min-h-[430px] flex flex-col justify-between">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left Massive Typography */}
            <div className="lg:col-span-7">
              <h1 className="font-bold tracking-tight leading-[0.98] select-none">
                <span className="block text-white text-5xl sm:text-7xl lg:text-[84px] tabular-nums">
                  11.000.000+
                </span>
                <span className="block text-[#2165D5] text-5xl sm:text-7xl lg:text-[84px] mt-1.5">
                  KARAR.
                </span>
              </h1>
            </div>

            {/* Right Scales of Justice Graphic (preserved composition, higher crispness) */}
            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <svg
                viewBox="0 0 360 270"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-label="Adalet Terazisi"
                className={`w-64 sm:w-80 lg:w-[350px] h-auto transition-transform duration-700 ${
                  isPlaying ? 'translate-y-0' : 'translate-y-1'
                }`}
              >
                <path
                  d="M112 246H248"
                  stroke="#77A9F8"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
                <path
                  d="M136 234H224"
                  stroke="#E1E8F0"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
                <path
                  d="M164 234C166 218 172 212 180 212C188 212 194 218 196 234"
                  stroke="#FFFFFF"
                  strokeWidth="3.2"
                />
                <path
                  d="M180 42V212"
                  stroke="#FFFFFF"
                  strokeWidth="4.5"
                  strokeLinecap="round"
                />
                <circle cx="180" cy="36" r="10" stroke="#77A9F8" strokeWidth="3.2" />
                <circle cx="180" cy="70" r="6" fill="#2165D5" />

                <path
                  d="M66 74C108 62 146 66 180 70C214 66 252 62 294 74"
                  stroke="#FFFFFF"
                  strokeWidth="4"
                  strokeLinecap="round"
                />

                <path d="M74 75L42 162" stroke="#CBD5E1" strokeWidth="2.2" />
                <path d="M74 75L106 162" stroke="#CBD5E1" strokeWidth="2.2" />
                <path d="M74 75V162" stroke="#77A9F8" strokeWidth="1.6" strokeDasharray="3 3" />
                <path
                  d="M32 162H116C112 184 94 196 74 196C54 196 36 184 32 162Z"
                  fill="#102846"
                  stroke="#FFFFFF"
                  strokeWidth="2.8"
                />

                <path d="M286 75L254 162" stroke="#CBD5E1" strokeWidth="2.2" />
                <path d="M286 75L318 162" stroke="#CBD5E1" strokeWidth="2.2" />
                <path d="M286 75V162" stroke="#77A9F8" strokeWidth="1.6" strokeDasharray="3 3" />
                <path
                  d="M244 162H328C324 184 306 196 286 196C266 196 248 184 244 162Z"
                  fill="#102846"
                  stroke="#FFFFFF"
                  strokeWidth="2.8"
                />
              </svg>
            </div>
          </div>

          {/* Preserved Bottom Media Controls Bar */}
          <div className="mt-8 flex flex-wrap items-center gap-3 text-xs">
            <button
              type="button"
              onClick={() => setIsPlaying((prev) => !prev)}
              aria-label={isPlaying ? 'Duraklat' : 'Oynat'}
              className="w-9 h-9 rounded-lg bg-white/10 hover:bg-white/15 border border-white/15 flex items-center justify-center text-white transition-colors cursor-pointer"
            >
              {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            </button>
            <button
              type="button"
              onClick={() => setIsMuted((prev) => !prev)}
              className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-lg bg-white/10 hover:bg-white/15 border border-white/15 text-slate-200 transition-colors cursor-pointer"
            >
              {isMuted ? (
                <VolumeX className="w-3.5 h-3.5" aria-hidden="true" />
              ) : (
                <Volume2 className="w-3.5 h-3.5 text-[#77A9F8]" aria-hidden="true" />
              )}
              <span>{isMuted ? 'Sesli aç' : 'Sesi kapat'}</span>
            </button>
            <span className="text-[12px] font-mono tracking-widest text-slate-300/80 ml-1">
              YARGITAY · DANIŞTAY · AYM · BARO
            </span>
          </div>
        </div>
      </section>

      {/* BÖLÜM 2 — PLATFORM TANITIMI */}
      <section className="bg-gradient-to-b from-[#F5F7FA] to-white py-16 lg:py-22 border-b border-[#E1E8F0]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Copy & Standardized Corporate Buttons */}
            <div className="lg:col-span-6">
              <h2 className="text-[36px] sm:text-[46px] lg:text-[52px] font-bold tracking-tight text-[#142239] leading-[1.12]">
                Hukuk büronuzu <span className="text-[#2165D5]">tek</span> akıllı panelden
                yönetin.
              </h2>

              <p className="mt-5 text-[16px] sm:text-[17px] text-[#64748B] leading-[1.65] max-w-xl">
                Lawwit.ai; hukuk danışmanı, dilekçe hazırlama, risk analizi, dosya analizi ve
                duruşma/zapt süreçlerini panelinizdeki lacivert-beyaz profesyonel çizgiyle tek
                sistemde toplar.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onOpenDemo()}
                  className="inline-flex items-center justify-center gap-2 h-11 px-6 text-[14.5px] font-medium text-white bg-[#2165D5] hover:bg-[#1953B5] rounded-lg transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#2165D5]"
                >
                  <span>Demo Talep Et</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>

                <a
                  href="#moduller"
                  className="inline-flex items-center justify-center h-11 px-5 text-[14.5px] font-medium text-[#142239] bg-white border border-[#E1E8F0] hover:border-[#2165D5] hover:text-[#2165D5] rounded-lg transition-colors whitespace-nowrap"
                >
                  Modülleri İncele
                </a>

                <a
                  href="#mobil"
                  className="inline-flex items-center justify-center gap-2 h-11 px-5 text-[14.5px] font-medium text-[#142239] bg-white border border-[#E1E8F0] hover:border-[#2165D5] hover:text-[#2165D5] rounded-lg transition-colors whitespace-nowrap"
                >
                  <Smartphone className="w-4 h-4 text-[#2165D5]" aria-hidden="true" />
                  <span>Android Uygulaması</span>
                </a>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2 text-[13.5px] text-[#64748B]">
                <span className="inline-flex items-center gap-1.5">
                  <Check className="w-4 h-4 text-[#2165D5]" aria-hidden="true" />
                  Kurumsal görünüm
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Check className="w-4 h-4 text-[#2165D5]" aria-hidden="true" />
                  Responsive yapı
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Check className="w-4 h-4 text-[#2165D5]" aria-hidden="true" />
                  Panel renkleriyle uyumlu
                </span>
              </div>
            </div>

            {/* Right High-Clarity Lawyer Panel Screen */}
            <div className="lg:col-span-6">
              <div className="rounded-[12px] border border-[#E1E8F0] bg-white shadow-[0_10px_30px_rgba(7,24,47,0.07)] overflow-hidden">
                <div className="px-4 py-3 bg-[#F5F7FA] border-b border-[#E1E8F0] flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#CBD5E1]" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#CBD5E1]" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#CBD5E1]" />
                  </div>
                  <span className="text-[12px] font-mono text-[#64748B]">panel.lawwit.ai</span>
                  <span className="w-10" aria-hidden="true" />
                </div>

                <div className="grid grid-cols-12 min-h-[340px]">
                  {/* Dark Navy Left Sidebar */}
                  <div className="col-span-4 bg-[#07182F] text-slate-300 p-4 space-y-1.5 text-[12px]">
                    <div className="font-bold text-white text-[13px] pb-3 mb-2 border-b border-white/10">
                      Lawwit.ai Panel
                    </div>
                    <div className="px-3 py-2 rounded-md bg-[#2165D5] text-white font-medium">
                      Hukuk Asistanı
                    </div>
                    <div className="px-3 py-2 rounded-md text-slate-300">Dilekçe Sihirbazı</div>
                    <div className="px-3 py-2 rounded-md text-slate-300">Emsal Karar Ara</div>
                    <div className="px-3 py-2 rounded-md text-slate-300">Sözleşme Analizi</div>
                    <div className="px-3 py-2 rounded-md text-slate-300">Takvim &amp; Ajanda</div>
                    <div className="px-3 py-2 rounded-md text-slate-300">Müvekkillerim</div>
                    <div className="px-3 py-2 rounded-md text-slate-300">Büro Muhasebe</div>
                  </div>

                  {/* Crisp White Main Workspace */}
                  <div className="col-span-8 bg-[#F5F7FA] p-5 flex flex-col justify-between gap-4">
                    <div>
                      <div className="text-[12px] text-[#64748B]">Hoş geldiniz</div>
                      <div className="text-[15px] font-bold text-[#142239] mt-0.5">
                        Hukuki Asistan ve Büro Özeti
                      </div>

                      <div className="mt-4 grid grid-cols-3 gap-2.5">
                        <div className="p-3 rounded-lg bg-white border border-[#E1E8F0]">
                          <div className="text-[11px] text-[#64748B]">Aktif Dosya</div>
                          <div className="text-[17px] font-bold text-[#142239] tabular-nums mt-0.5">
                            42
                          </div>
                        </div>
                        <div className="p-3 rounded-lg bg-white border border-[#E1E8F0]">
                          <div className="text-[11px] text-[#64748B]">Duruşma</div>
                          <div className="text-[17px] font-bold text-[#2165D5] tabular-nums mt-0.5">
                            6
                          </div>
                        </div>
                        <div className="p-3 rounded-lg bg-white border border-[#E1E8F0]">
                          <div className="text-[11px] text-[#64748B]">Taslak</div>
                          <div className="text-[17px] font-bold text-[#142239] tabular-nums mt-0.5">
                            18
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="p-4 rounded-lg bg-white border border-[#E1E8F0] space-y-2">
                      <div className="flex items-center justify-between text-[12px]">
                        <span className="font-semibold text-[#142239]">Son Emsal Sorgusu</span>
                        <span className="text-[#2165D5] font-mono font-medium">TBK m. 325</span>
                      </div>
                      <p className="text-[12.5px] text-[#64748B] leading-relaxed">
                        Yargıtay 3. HD E. 2023/4182 K. 2024/1094 — Erken tahliye halinde makul
                        süre kira alacağı doğrulandı.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TRUST STRIP */}
      <section className="bg-white py-9 border-b border-[#E1E8F0] overflow-hidden">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 text-center mb-4">
          <p className="text-[12px] font-semibold tracking-[0.12em] uppercase text-[#64748B]">
            TÜRKİYE HUKUK VERİ KAYNAKLARI &amp; GÜVENLİK STANDARTLARI
          </p>
        </div>

        <div className="relative overflow-hidden">
          <div className="animate-marquee flex items-center gap-14 text-[14px] font-semibold text-[#64748B]/80">
            {[...TRUST_LOGOS, ...TRUST_LOGOS].map((logo, idx) => (
              <span key={`${logo}-${idx}`} className="whitespace-nowrap">
                {logo}
              </span>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
