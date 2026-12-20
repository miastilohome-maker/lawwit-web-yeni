import { useState } from 'react';
import {
  ArrowRight,
  Bell,
  Building2,
  Calendar,
  Check,
  ChevronDown,
  Code2,
  Download,
  FileSignature,
  FolderKanban,
  Mic,
  Smartphone,
  Users,
  Wallet,
} from 'lucide-react';
import { CORPORATE_CARDS, CorporateCard } from '../data/lawwitData';

interface OfficeCorporateMobileSectionProps {
  onOpenDemo: (topic?: string) => void;
}

function CorporateIcon({ iconKey }: { iconKey: CorporateCard['iconKey'] }) {
  const cls = 'w-5 h-5 text-[#2165D5]';
  switch (iconKey) {
    case 'room':
      return <FileSignature className={cls} strokeWidth={1.8} aria-hidden="true" />;
    case 'lifecycle':
      return <FolderKanban className={cls} strokeWidth={1.8} aria-hidden="true" />;
    case 'department':
      return <Building2 className={cls} strokeWidth={1.8} aria-hidden="true" />;
    case 'api':
      return <Code2 className={cls} strokeWidth={1.8} aria-hidden="true" />;
  }
}

export default function OfficeCorporateMobileSection({
  onOpenDemo,
}: OfficeCorporateMobileSectionProps) {
  const [collapsedIds, setCollapsedIds] = useState<Record<string, boolean>>({});

  const toggleCard = (id: string) => {
    setCollapsedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <>
      {/* BÖLÜM 9 — BÜRO YÖNETİMİ */}
      <section
        id="buro-yonetimi"
        className="scroll-mt-20 bg-[#F5F7FA] py-16 lg:py-22 border-b border-[#E1E8F0]"
      >
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-[12px] font-semibold tracking-[0.12em] uppercase text-[#2165D5] mb-3">
              YAPAY ZEKADAN FAZLASI — EKSİKSİZ BÜRO YÖNETİMİ
            </p>
            <h2 className="text-[30px] sm:text-[36px] lg:text-[38px] font-bold tracking-tight text-[#142239] leading-[1.18]">
              Takvim, müvekkil ve muhasebe tek panelde
            </h2>
            <p className="mt-4 text-[16px] sm:text-[17px] text-[#64748B] leading-[1.65]">
              Lawwit sadece araştırma yapmaz; büronuzun günlük operasyonunu da yönetir.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
            {/* Card 1: Takvim / Ajanda */}
            <div className="h-full bg-white border border-[#E1E8F0] rounded-[10px] p-5 shadow-[0_1px_3px_rgba(7,24,47,0.04)] flex flex-col justify-between">
              <div>
                <div className="h-40 rounded-[8px] bg-gradient-to-br from-[#07182F] via-[#102846] to-[#1A3F75] flex items-center justify-center p-4">
                  <svg viewBox="0 0 160 96" className="w-36 h-20" fill="none">
                    <rect x="24" y="14" width="76" height="68" rx="8" fill="#2165D5" fillOpacity="0.4" stroke="#77A9F8" strokeWidth="1.8" />
                    <line x1="24" y1="32" x2="100" y2="32" stroke="#77A9F8" strokeWidth="1.8" />
                    <rect x="36" y="42" width="14" height="10" rx="2" fill="#FFFFFF" />
                    <rect x="56" y="42" width="14" height="10" rx="2" fill="#77A9F8" />
                    <rect x="36" y="58" width="14" height="10" rx="2" fill="#77A9F8" fillOpacity="0.6" />
                    <path d="M110 64L134 40L142 48L118 72L106 76L110 64Z" fill="#07182F" stroke="#FFFFFF" strokeWidth="1.8" />
                  </svg>
                </div>
                <div className="pt-5 px-1">
                  <h3 className="text-[19px] font-semibold text-[#142239]">Takvim / Ajanda</h3>
                  <p className="mt-2 text-[14.5px] text-[#64748B] leading-[1.6]">
                    Duruşma, görev ve toplantılar. SMS/e-posta/bildirim hatırlatmaları. Tüm saatler
                    İstanbul (UTC+3).
                  </p>
                </div>
              </div>

              <div className="mt-5 pt-4 border-t border-[#E1E8F0] space-y-2 text-[13px]">
                <div className="px-3.5 py-2.5 rounded-lg bg-[#F5F7FA] text-[#142239] flex items-center gap-2.5">
                  <Calendar className="w-4 h-4 text-[#2165D5] shrink-0" strokeWidth={1.8} aria-hidden="true" />
                  <span>Duruşma — 14 Tem, 10:00</span>
                </div>
                <div className="px-3.5 py-2.5 rounded-lg bg-[#F5F7FA] text-[#142239] flex items-center gap-2.5">
                  <Bell className="w-4 h-4 text-[#2165D5] shrink-0" strokeWidth={1.8} aria-hidden="true" />
                  <span>Hatırlatma: 1 gün önce</span>
                </div>
                <div className="px-3.5 py-2.5 rounded-lg bg-[#F5F7FA] text-[#142239] flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-[#2165D5] shrink-0" strokeWidth={1.8} aria-hidden="true" />
                  <span>Görev — İhtarname hazırlığı</span>
                </div>
              </div>
            </div>

            {/* Card 2: Müvekkillerim (CRM) */}
            <div className="h-full bg-white border border-[#E1E8F0] rounded-[10px] p-5 shadow-[0_1px_3px_rgba(7,24,47,0.04)] flex flex-col justify-between">
              <div>
                <div className="h-40 rounded-[8px] bg-gradient-to-br from-[#07182F] via-[#102846] to-[#1A3F75] flex items-center justify-center p-4">
                  <svg viewBox="0 0 160 96" className="w-36 h-20" fill="none">
                    <circle cx="80" cy="34" r="14" fill="#2165D5" fillOpacity="0.45" stroke="#FFFFFF" strokeWidth="1.8" />
                    <path d="M54 74C54 60 66 52 80 52C94 52 106 60 106 74" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" />
                    <circle cx="44" cy="42" r="9" stroke="#77A9F8" strokeWidth="1.8" />
                    <circle cx="116" cy="42" r="9" stroke="#77A9F8" strokeWidth="1.8" />
                    <path d="M28 70C28 61 35 56 44 56" stroke="#77A9F8" strokeWidth="1.8" strokeLinecap="round" />
                    <path d="M132 70C132 61 125 56 116 56" stroke="#77A9F8" strokeWidth="1.8" strokeLinecap="round" />
                  </svg>
                </div>
                <div className="pt-5 px-1">
                  <h3 className="text-[19px] font-semibold text-[#142239]">Müvekkillerim (CRM)</h3>
                  <p className="mt-2 text-[14.5px] text-[#64748B] leading-[1.6]">
                    Şahıs/tüzel müvekkil yönetimi, dava ve belgeleri, tek ekranda takip.
                  </p>
                </div>
              </div>

              <div className="mt-5 pt-4 border-t border-[#E1E8F0] space-y-2 text-[13px]">
                <div className="px-3.5 py-2.5 rounded-lg bg-[#F5F7FA] text-[#142239] flex items-center gap-2.5">
                  <Users className="w-4 h-4 text-[#2165D5] shrink-0" strokeWidth={1.8} aria-hidden="true" />
                  <span>Ahmet Yılmaz — Şahıs</span>
                </div>
                <div className="px-3.5 py-2.5 rounded-lg bg-[#F5F7FA] text-[#142239] flex items-center gap-2.5">
                  <Building2 className="w-4 h-4 text-[#2165D5] shrink-0" strokeWidth={1.8} aria-hidden="true" />
                  <span>ABC Ltd. Şti. — Tüzel</span>
                </div>
                <div className="px-3.5 py-2.5 rounded-lg bg-[#F5F7FA] text-[#142239] flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-[#2165D5] shrink-0" strokeWidth={1.8} aria-hidden="true" />
                  <span>3 aktif dava</span>
                </div>
              </div>
            </div>

            {/* Card 3: Muhasebe */}
            <div className="h-full bg-white border border-[#E1E8F0] rounded-[10px] p-5 shadow-[0_1px_3px_rgba(7,24,47,0.04)] flex flex-col justify-between">
              <div>
                <div className="h-40 rounded-[8px] bg-gradient-to-br from-[#07182F] via-[#102846] to-[#1A3F75] flex items-center justify-center p-4">
                  <svg viewBox="0 0 160 96" className="w-36 h-20" fill="none">
                    <rect x="28" y="20" width="48" height="58" rx="6" fill="#2165D5" fillOpacity="0.4" stroke="#77A9F8" strokeWidth="1.8" />
                    <line x1="38" y1="36" x2="66" y2="36" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" />
                    <line x1="38" y1="48" x2="62" y2="48" stroke="#CBD5E1" strokeWidth="1.8" strokeLinecap="round" />
                    <rect x="92" y="54" width="10" height="24" rx="2" fill="#2165D5" />
                    <rect x="108" y="40" width="10" height="38" rx="2" fill="#77A9F8" />
                    <rect x="124" y="26" width="10" height="52" rx="2" fill="#FFFFFF" />
                  </svg>
                </div>
                <div className="pt-5 px-1">
                  <h3 className="text-[19px] font-semibold text-[#142239]">Muhasebe</h3>
                  <p className="mt-2 text-[14.5px] text-[#64748B] leading-[1.6]">
                    Gelir/gider, dava vekalet ücreti, tahsilat ve borç/alacak takibi.
                  </p>
                </div>
              </div>

              <div className="mt-5 pt-4 border-t border-[#E1E8F0] space-y-2 text-[13px] tabular-nums">
                <div className="px-3.5 py-2.5 rounded-lg bg-[#F5F7FA] text-[#142239] flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-[#2165D5] shrink-0" strokeWidth={1.8} aria-hidden="true" />
                  <span>Tahsil edilen ₺48.500</span>
                </div>
                <div className="px-3.5 py-2.5 rounded-lg bg-[#F5F7FA] text-[#142239] flex items-center gap-2.5">
                  <Wallet className="w-4 h-4 text-[#2165D5] shrink-0" strokeWidth={1.8} aria-hidden="true" />
                  <span>Bekleyen ₺12.000</span>
                </div>
                <div className="px-3.5 py-2.5 rounded-lg bg-[#F5F7FA] text-[#142239] flex items-center gap-2.5">
                  <ArrowRight className="w-4 h-4 text-[#2165D5] shrink-0" strokeWidth={1.8} aria-hidden="true" />
                  <span>Bu ay: +%18</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BÖLÜM 10 — KURUMSAL ÇALIŞMA ALANI */}
      <section id="kurumsal" className="scroll-mt-20 bg-white py-16 lg:py-22">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-[12px] font-semibold tracking-[0.12em] uppercase text-[#2165D5] mb-3">
              ŞİRKETLER VE HUKUK BİRİMLERİ İÇİN
            </p>
            <h2 className="text-[30px] sm:text-[36px] lg:text-[38px] font-bold tracking-tight text-[#142239] leading-[1.18]">
              Sözleşme yoğun ekipler için kurumsal çalışma alanı
            </h2>
            <p className="mt-4 text-[16px] sm:text-[17px] text-[#64748B] leading-[1.65]">
              Taslaktan imzaya sözleşme incelemesi, süre ve ihtar takibi, ekip yönetimi ve kendi
              sistemlerinize API — şirket hukuk departmanları ve kurumsal müvekkilleri olan bürolar
              için.
            </p>
          </div>

          <div className="mt-12 max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
            {CORPORATE_CARDS.map((card) => {
              const isCollapsed = Boolean(collapsedIds[card.id]);
              return (
                <div
                  key={card.id}
                  className="bg-white border border-[#E1E8F0] rounded-[10px] p-6 sm:p-7 shadow-[0_1px_2px_rgba(7,24,47,0.03)] hover:border-[#77A9F8] transition-colors flex flex-col justify-between"
                >
                  <div>
                    <button
                      type="button"
                      onClick={() => toggleCard(card.id)}
                      aria-expanded={!isCollapsed}
                      className="w-full flex items-center justify-between gap-3 text-left cursor-pointer"
                    >
                      <span className="inline-flex items-center gap-3.5">
                        <span className="w-10 h-10 rounded-lg bg-[#F5F7FA] border border-[#E1E8F0] flex items-center justify-center shrink-0">
                          <CorporateIcon iconKey={card.iconKey} />
                        </span>
                        <span className="text-[19px] font-semibold tracking-tight text-[#142239]">
                          {card.title}
                        </span>
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-[#64748B] transition-transform ${
                          isCollapsed ? '' : 'rotate-180 text-[#2165D5]'
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    {!isCollapsed && (
                      <>
                        <p className="mt-4 text-[15px] text-[#64748B] leading-[1.6]">
                          {card.description}
                        </p>
                        <ul className="mt-5 pt-4 border-t border-[#E1E8F0] space-y-2.5">
                          {card.bullets.map((bullet) => (
                            <li
                              key={bullet}
                              className="flex items-start gap-2.5 text-[14px] text-[#142239]"
                            >
                              <Check
                                className="w-4 h-4 text-[#2165D5] mt-0.5 shrink-0"
                                strokeWidth={1.8}
                                aria-hidden="true"
                              />
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>
                        <button
                          type="button"
                          onClick={() => onOpenDemo(card.title)}
                          className="mt-5 inline-flex items-center gap-1.5 text-[14px] font-medium text-[#2165D5] hover:text-[#07182F] cursor-pointer"
                        >
                          <span>İncele</span>
                          <ArrowRight className="w-4 h-4" aria-hidden="true" />
                        </button>
                      </>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-10 text-center">
            <button
              type="button"
              onClick={() => onOpenDemo('Şirket Hukuk Birimleri')}
              className="inline-flex items-center justify-center gap-2 h-11 px-6 text-[14.5px] font-medium text-white bg-[#07182F] hover:bg-[#102846] rounded-lg transition-colors cursor-pointer"
            >
              <span>Şirket hukuk birimleriyle Lawwit</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      {/* BÖLÜM 11 — MOBİL UYGULAMA BANNER (Lawwit artık cebinizde.) */}
      <section id="mobil" className="scroll-mt-20 bg-white pb-16 lg:pb-22">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-5xl mx-auto rounded-[12px] bg-gradient-to-br from-[#07182F] via-[#0C213E] to-[#102846] text-white p-8 sm:p-10 lg:p-12 border border-[#102846]">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-7">
                <div className="inline-flex items-center gap-1.5 text-[12px] font-semibold tracking-[0.1em] uppercase text-[#77A9F8] mb-4">
                  <Smartphone className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>ANDROID UYGULAMASI · YENİ</span>
                </div>

                <h2 className="text-[30px] sm:text-[36px] lg:text-[38px] font-bold tracking-tight leading-[1.16]">
                  Lawwit artık <span className="text-[#77A9F8]">cebinizde.</span>
                </h2>

                <p className="mt-4 text-[16px] text-slate-300 leading-[1.65] max-w-lg">
                  Duruşma arasında, adliye koridorunda, yolda — büronuz nerede siz oradaysanız.
                  Sesli sekreterinizle konuşun, dilekçenizi telefondan yönetin, hiçbir gelişmeyi
                  kaçırmayın.
                </p>

                <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-[14px] text-slate-200">
                  <div className="flex items-center gap-2.5">
                    <Mic className="w-4 h-4 text-[#77A9F8] shrink-0" strokeWidth={1.8} aria-hidden="true" />
                    <span>Sesli sekreterle canlı konuşma</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Bell className="w-4 h-4 text-[#77A9F8] shrink-0" strokeWidth={1.8} aria-hidden="true" />
                    <span>Anlık push bildirimleri</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Calendar className="w-4 h-4 text-[#77A9F8] shrink-0" strokeWidth={1.8} aria-hidden="true" />
                    <span>Duruşma &amp; ajanda hatırlatmaları</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Check className="w-4 h-4 text-[#77A9F8] shrink-0" strokeWidth={1.8} aria-hidden="true" />
                    <span>Panelinizin tüm gücü, cepte</span>
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => onOpenDemo('Android Uygulaması (APK)')}
                    className="inline-flex items-center justify-center gap-2 h-11 px-6 text-[14.5px] font-medium text-[#07182F] bg-white hover:bg-[#F5F7FA] rounded-lg transition-colors cursor-pointer"
                  >
                    <Download className="w-4 h-4" aria-hidden="true" />
                    <span>APK İndir — Ücretsiz</span>
                  </button>
                  <span className="text-[13px] text-slate-300 font-mono">
                    Android 8.0+ · ~18 MB
                  </span>
                </div>
              </div>

              {/* Right Crisp Smartphone Screen */}
              <div className="lg:col-span-5 flex justify-center lg:justify-end">
                <div className="w-64 rounded-[24px] border-[5px] border-[#1E3A5F] bg-[#07182F] p-3 shadow-[0_16px_40px_rgba(0,0,0,0.35)]">
                  <div className="w-16 h-1.5 bg-white/20 rounded-full mx-auto mb-3" />
                  <div className="rounded-[16px] bg-white text-[#142239] p-4 space-y-3">
                    <div className="flex items-center justify-between text-[12px] font-bold">
                      <span>Lawwit Mobil</span>
                      <span className="text-[#2165D5]">Aktif</span>
                    </div>
                    <div className="p-3 rounded-lg bg-[#07182F] text-white">
                      <div className="text-[11px] text-[#77A9F8]">Sesli Sekreter</div>
                      <div className="text-[12px] font-medium mt-0.5 leading-snug">
                        Yarın 10:30 duruşmanız hatırlatıldı
                      </div>
                    </div>
                    <div className="space-y-2 text-[11.5px]">
                      <div className="p-2.5 rounded-md bg-[#F5F7FA] border border-[#E1E8F0] font-medium text-[#142239]">
                        Emsal Karar Ara · 11M+
                      </div>
                      <div className="p-2.5 rounded-md bg-[#F5F7FA] border border-[#E1E8F0] font-medium text-[#142239]">
                        Dilekçe Taslağı Oluştur
                      </div>
                      <div className="p-2.5 rounded-md bg-[#F5F7FA] border border-[#E1E8F0] font-medium text-[#142239]">
                        Müvekkil Dosyalarım (42)
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
