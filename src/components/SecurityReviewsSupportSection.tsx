import { useState } from 'react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  FileSearch,
  Globe,
  Headphones,
  Lock,
  ShieldCheck,
  Star,
  UserCheck,
} from 'lucide-react';
import {
  SECURITY_CARDS,
  SecurityCard,
  STAT_BOXES,
  TESTIMONIAL_CARDS,
} from '../data/lawwitData';

interface SecurityReviewsSupportSectionProps {
  onOpenDemo: (topic?: string) => void;
}

function SecurityIcon({ iconKey }: { iconKey: SecurityCard['iconKey'] }) {
  const cls = 'w-5 h-5 text-[#2165D5]';
  switch (iconKey) {
    case 'eu':
      return <Globe className={cls} strokeWidth={1.8} aria-hidden="true" />;
    case 'encryption':
      return <Lock className={cls} strokeWidth={1.8} aria-hidden="true" />;
    case 'vault':
      return <ShieldCheck className={cls} strokeWidth={1.8} aria-hidden="true" />;
    case 'zero':
      return <UserCheck className={cls} strokeWidth={1.8} aria-hidden="true" />;
    case 'iso':
      return <ShieldCheck className={cls} strokeWidth={1.8} aria-hidden="true" />;
    case 'trace':
      return <FileSearch className={cls} strokeWidth={1.8} aria-hidden="true" />;
  }
}

export default function SecurityReviewsSupportSection({
  onOpenDemo,
}: SecurityReviewsSupportSectionProps) {
  const [rotationOffset, setRotationOffset] = useState(0);

  const orderedTestimonials = TESTIMONIAL_CARDS.map(
    (_, idx) => TESTIMONIAL_CARDS[(idx + rotationOffset) % TESTIMONIAL_CARDS.length]
  );

  const handlePrev = () => {
    setRotationOffset(
      (prev) => (prev - 1 + TESTIMONIAL_CARDS.length) % TESTIMONIAL_CARDS.length
    );
  };

  const handleNext = () => {
    setRotationOffset((prev) => (prev + 1) % TESTIMONIAL_CARDS.length);
  };

  return (
    <>
      {/* BÖLÜM 12 — GÜVENLİK & KVKK */}
      <section
        id="guvenlik"
        className="scroll-mt-20 bg-[#F5F7FA] py-16 lg:py-22 border-y border-[#E1E8F0]"
      >
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-[12px] font-semibold tracking-[0.12em] uppercase text-[#64748B] mb-3">
              GÜVENLİK &amp; KVKK
            </p>
            <h2 className="text-[30px] sm:text-[36px] lg:text-[38px] font-bold tracking-tight text-[#142239] leading-[1.18]">
              Müvekkil verisi en yüksek güvenlikle korunur
            </h2>
            <p className="mt-4 text-[16px] sm:text-[17px] text-[#64748B] leading-[1.65]">
              Hukuk verisi hassastır. Lawwit, baştan sona güvenlik ve KVKK uyumu düşünülerek inşa
              edildi.
            </p>
          </div>

          <div className="mt-12 max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 items-stretch">
            {SECURITY_CARDS.map((card) => (
              <div
                key={card.title}
                className="h-full bg-white border border-[#E1E8F0] rounded-[10px] p-6 flex items-start gap-4 shadow-[0_1px_2px_rgba(7,24,47,0.03)]"
              >
                <div className="w-10 h-10 rounded-lg bg-[#F5F7FA] border border-[#E1E8F0] flex items-center justify-center shrink-0">
                  <SecurityIcon iconKey={card.iconKey} />
                </div>
                <div>
                  <h3 className="text-[16.5px] font-semibold text-[#142239]">{card.title}</h3>
                  <p className="mt-1.5 text-[14.5px] text-[#64748B] leading-[1.6]">
                    {card.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* BÖLÜM 13 — 5 İSTATİSTİK KUTUSU */}
          <div className="mt-12 max-w-5xl mx-auto grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 items-stretch">
            {STAT_BOXES.map((stat) => (
              <div
                key={stat.label}
                className="h-full bg-white border border-[#E1E8F0] rounded-[10px] p-5 text-center shadow-[0_1px_2px_rgba(7,24,47,0.03)] flex flex-col justify-center"
              >
                <div className="text-[26px] sm:text-[28px] font-bold text-[#2165D5] tracking-tight tabular-nums leading-tight">
                  {stat.value}
                </div>
                <div className="mt-2 text-[13px] font-medium text-[#64748B] leading-snug">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BÖLÜM 14 — AVUKAT YORUMLARI */}
      <section className="bg-white py-16 lg:py-22 border-b border-[#E1E8F0]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-[12px] font-semibold tracking-[0.12em] uppercase text-[#64748B] mb-3">
              AVUKATLAR NE DİYOR?
            </p>
            <h2 className="text-[30px] sm:text-[36px] lg:text-[38px] font-bold tracking-tight text-[#142239] leading-[1.18]">
              Türkiye&apos;nin dört bir yanından hukukçular Lawwit kullanıyor
            </h2>
          </div>

          <div className="mt-12 max-w-5xl mx-auto flex items-center gap-4">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Önceki yorum"
              className="hidden sm:flex w-10 h-10 rounded-lg border border-[#E1E8F0] bg-white hover:border-[#2165D5] hover:text-[#2165D5] items-center justify-center text-[#64748B] shrink-0 transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 flex-1 items-stretch">
              {orderedTestimonials.map((item) => (
                <figure
                  key={item.id}
                  className="h-full bg-white border border-[#E1E8F0] rounded-[10px] p-6 shadow-[0_1px_2px_rgba(7,24,47,0.03)] flex flex-col justify-between gap-6"
                >
                  <div>
                    <div className="flex items-center gap-1 text-[#2165D5] mb-4">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className="w-3.5 h-3.5 fill-[#2165D5] text-[#2165D5]"
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                    <blockquote className="text-[15px] text-[#142239] leading-[1.65]">
                      “{item.quote}”
                    </blockquote>
                  </div>

                  <figcaption className="flex items-center gap-3 pt-4 border-t border-[#E1E8F0]">
                    <span className="w-9 h-9 rounded-lg bg-[#F5F7FA] border border-[#E1E8F0] text-[#07182F] text-[13px] font-semibold flex items-center justify-center shrink-0">
                      {item.initials}
                    </span>
                    <div>
                      <div className="text-[14px] font-semibold text-[#142239]">{item.name}</div>
                      <div className="text-[12.5px] text-[#64748B]">{item.role}</div>
                    </div>
                  </figcaption>
                </figure>
              ))}
            </div>

            <button
              type="button"
              onClick={handleNext}
              aria-label="Sonraki yorum"
              className="hidden sm:flex w-10 h-10 rounded-lg border border-[#E1E8F0] bg-white hover:border-[#2165D5] hover:text-[#2165D5] items-center justify-center text-[#64748B] shrink-0 transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* BÖLÜM 15 — DESTEK BÖLÜMÜ (Etkili destek, her aşamada.) */}
      <section
        id="destek"
        className="scroll-mt-20 bg-white py-16 lg:py-22 border-b border-[#E1E8F0]"
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-5">
              <h2 className="text-[30px] sm:text-[36px] font-bold tracking-tight text-[#142239] leading-[1.18]">
                Etkili destek, her aşamada.
              </h2>
              <p className="mt-4 text-[16px] text-[#64748B] leading-[1.65]">
                Panel içi destek merkezi, e-posta ve dokümantasyon — sorunuz yanıtsız kalmaz.
                Teknik ekip ve hukukçu danışmanlar aynı masada.
              </p>

              <div className="mt-6">
                <div className="text-[14px] font-semibold text-[#142239]">Lawwit Destek Ekibi</div>
                <div className="mt-1.5 flex items-center gap-2">
                  <div className="flex items-center gap-0.5 text-[#2165D5]">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className="w-4 h-4 fill-[#2165D5] text-[#2165D5]"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <span className="text-[14px] font-bold text-[#142239] tabular-nums">4.9</span>
                </div>
              </div>

              <div className="mt-7">
                <button
                  type="button"
                  onClick={() => onOpenDemo('Destek Merkezi İletişim')}
                  className="inline-flex items-center justify-center gap-2 h-11 px-5 text-[14.5px] font-medium text-white bg-[#07182F] hover:bg-[#102846] rounded-lg transition-colors cursor-pointer"
                >
                  <Headphones className="w-4 h-4" aria-hidden="true" />
                  <span>Destek Merkezi</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Right Clean Support Preview */}
            <div className="lg:col-span-7">
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
                <div className="sm:col-span-7 rounded-[10px] bg-[#07182F] text-white p-5 space-y-3 border border-[#102846]">
                  <div className="flex items-center gap-3 p-3 rounded-lg bg-[#102846]">
                    <span className="w-8 h-8 rounded-md bg-[#2165D5] text-white text-[12px] font-bold flex items-center justify-center shrink-0">
                      L
                    </span>
                    <div>
                      <div className="text-[13px] font-semibold">Lawwit Destek Ekibi</div>
                      <div className="text-[11px] text-[#77A9F8]">Hukuk &amp; Teknik Danışman</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-3 rounded-lg bg-white/5 border border-white/10">
                    <span className="w-8 h-8 rounded-md bg-[#102846] text-white text-[12px] font-semibold flex items-center justify-center shrink-0">
                      M
                    </span>
                    <div>
                      <div className="text-[13px] font-semibold">Müşteri</div>
                      <div className="text-[11px] text-slate-300 font-mono">Talep #1482</div>
                    </div>
                  </div>
                  <div className="p-3.5 rounded-lg bg-white text-[#142239] text-[12.5px] leading-[1.6]">
                    <div className="font-semibold text-[#07182F] mb-1">Müşteri · Talep #1482</div>
                    Hazırlanan dilekçeyi UDF olarak indirdim ama UYAP editöründe tablo nasıl
                    görünür, kontrol edebilir miyiz?
                  </div>
                </div>

                <div className="sm:col-span-5 rounded-[10px] bg-[#F5F7FA] border border-[#E1E8F0] p-5 text-[13px] text-[#142239] leading-[1.65]">
                  <div className="font-semibold text-[#2165D5] mb-2">Lawwit Destek Ekibi</div>
                  Merhaba! Evet — UDF çıktınız UYAP editör formatına birebir uyumludur; paneldeki
                  Önizleme bölümünden mahkeme anteti ve tablo hizalamasını anında kontrol
                  edebilirsiniz.
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
