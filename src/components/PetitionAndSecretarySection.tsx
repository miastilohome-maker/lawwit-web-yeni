import { useState } from 'react';
import {
  ArrowRight,
  Bell,
  Calendar,
  CheckCircle2,
  Download,
  FileCheck,
  Mic,
  Sparkles,
  UserPlus,
} from 'lucide-react';
import { PETITION_PREVIEWS } from '../data/lawwitData';

interface PetitionAndSecretarySectionProps {
  onOpenDemo: (topic?: string) => void;
}

export default function PetitionAndSecretarySection({
  onOpenDemo,
}: PetitionAndSecretarySectionProps) {
  const [activeCategory, setActiveCategory] = useState(PETITION_PREVIEWS[0].id);

  const activeDoc =
    PETITION_PREVIEWS.find((item) => item.id === activeCategory) ?? PETITION_PREVIEWS[0];

  return (
    <>
      {/* BÖLÜM 7 — DİLEKÇE ŞABLONLARI */}
      <section
        id="dilekce"
        className="scroll-mt-20 bg-white py-16 lg:py-22 border-b border-[#E1E8F0]"
      >
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Copy */}
            <div className="lg:col-span-6">
              <h2 className="text-[30px] sm:text-[36px] lg:text-[38px] font-bold tracking-tight text-[#142239] leading-[1.18]">
                Binlerce resmi dilekçe şablonu, mahkeme formatında
              </h2>

              <p className="mt-4 text-[16px] sm:text-[17px] text-[#64748B] leading-[1.65]">
                Hukuk, ceza, icra, iş ve tüketici alanlarında binlerce resmi şablon — orijinal
                mahkeme düzeniyle (antetli tablo, makam hitabı, imza bloğu) saklanır ve yapay zeka
                dilekçenizi bu formata göre üretir.
              </p>

              <div className="mt-8 space-y-5">
                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-lg bg-[#07182F] text-white flex items-center justify-center shrink-0 mt-0.5">
                    <FileCheck className="w-4 h-4" strokeWidth={1.8} aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-[16px] font-semibold text-[#142239]">Orijinaline sadık</h3>
                    <p className="text-[14.5px] text-[#64748B] mt-1 leading-[1.6]">
                      Şablonlar kaynak düzeyinde birebir; çerçeveli tablo, başlık stilleri,
                      resim/imza bloğu.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-lg bg-[#07182F] text-white flex items-center justify-center shrink-0 mt-0.5">
                    <Sparkles className="w-4 h-4" strokeWidth={1.8} aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-[16px] font-semibold text-[#142239]">AI ile birleşik</h3>
                    <p className="text-[14.5px] text-[#64748B] mt-1 leading-[1.6]">
                      Dilekçe üretilirken en yakın şablon otomatik bulunur; format ve içerik isabetli
                      sıradan gelir.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-lg bg-[#07182F] text-white flex items-center justify-center shrink-0 mt-0.5">
                    <Download className="w-4 h-4" strokeWidth={1.8} aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-[16px] font-semibold text-[#142239]">İndirmeye hazır</h3>
                    <p className="text-[14.5px] text-[#64748B] mt-1 leading-[1.6]">
                      DOC ve Word yerine aynı resmi kopyaya çıkar; UYAP için UDF olarak da indirir.
                    </p>
                  </div>
                </div>
              </div>

              {/* Category Controls */}
              <div className="mt-7 flex flex-wrap items-center gap-2">
                {PETITION_PREVIEWS.map((cat) => {
                  const selected = cat.id === activeDoc.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setActiveCategory(cat.id)}
                      className={`h-9 px-4 text-[13.5px] font-medium rounded-lg border transition-colors cursor-pointer whitespace-nowrap ${
                        selected
                          ? 'bg-[#2165D5] text-white border-[#2165D5]'
                          : 'bg-[#F5F7FA] text-[#142239] border-[#E1E8F0] hover:border-[#77A9F8] hover:text-[#2165D5]'
                      }`}
                    >
                      {cat.label}
                    </button>
                  );
                })}
              </div>

              <div className="mt-6">
                <button
                  type="button"
                  onClick={() => onOpenDemo('Dilekçe Modülü')}
                  className="inline-flex items-center gap-1.5 text-[14.5px] font-medium text-[#2165D5] hover:text-[#07182F] transition-colors cursor-pointer"
                >
                  <span>Dilekçe modülünü inceleyin</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Right High-Clarity Framed Court Petition Preview */}
            <div className="lg:col-span-6">
              <div className="bg-white border border-[#E1E8F0] rounded-[12px] shadow-[0_6px_24px_rgba(7,24,47,0.05)] p-6 sm:p-8">
                <div className="text-center text-[14px] sm:text-[15px] font-bold tracking-wide text-[#07182F] pb-4 border-b border-[#E1E8F0] font-serif">
                  {activeDoc.courtTitle}
                </div>

                <table className="w-full mt-5 text-[13px] border border-[#E1E8F0] border-collapse">
                  <tbody>
                    <tr className="border-b border-[#E1E8F0]">
                      <td className="py-2.5 px-3.5 font-semibold text-[#142239] bg-[#F5F7FA] w-32 border-r border-[#E1E8F0]">
                        DAVACI
                      </td>
                      <td className="py-2.5 px-3.5 text-[#142239]">{activeDoc.plaintiff}</td>
                    </tr>
                    <tr className="border-b border-[#E1E8F0]">
                      <td className="py-2.5 px-3.5 font-semibold text-[#142239] bg-[#F5F7FA] border-r border-[#E1E8F0]">
                        VEKİLİ
                      </td>
                      <td className="py-2.5 px-3.5 text-[#142239]">{activeDoc.attorney}</td>
                    </tr>
                    <tr className="border-b border-[#E1E8F0]">
                      <td className="py-2.5 px-3.5 font-semibold text-[#142239] bg-[#F5F7FA] border-r border-[#E1E8F0]">
                        DAVALI
                      </td>
                      <td className="py-2.5 px-3.5 text-[#142239]">{activeDoc.defendant}</td>
                    </tr>
                    <tr className="border-b border-[#E1E8F0]">
                      <td className="py-2.5 px-3.5 font-semibold text-[#142239] bg-[#F5F7FA] border-r border-[#E1E8F0]">
                        KONU
                      </td>
                      <td className="py-2.5 px-3.5 text-[#142239]">{activeDoc.subject}</td>
                    </tr>
                    <tr>
                      <td className="py-3 px-3.5 font-semibold text-[#142239] bg-[#F5F7FA] align-top border-r border-[#E1E8F0]">
                        AÇIKLAMALAR
                      </td>
                      <td className="py-3 px-3.5 text-[#64748B] space-y-2 leading-[1.6] font-serif text-[13.5px]">
                        {activeDoc.bodyLines.map((line) => (
                          <p key={line}>{line}</p>
                        ))}
                      </td>
                    </tr>
                  </tbody>
                </table>

                <div className="mt-5 pt-3.5 border-t border-[#E1E8F0] flex items-center justify-between text-[12px] text-[#64748B] font-mono">
                  <span>Format: UYAP (.udf) · Word (.docx)</span>
                  <span className="text-[#2165D5] font-sans font-semibold">Mahkeme Standardı</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BÖLÜM 8 — YAPAY ZEKÂ SEKRETERİ */}
      <section
        id="sekreter"
        className="scroll-mt-20 bg-white py-16 lg:py-22 border-b border-[#E1E8F0]"
      >
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Copy */}
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-1.5 text-[12px] font-semibold tracking-[0.08em] uppercase text-[#2165D5] mb-3">
                <Mic className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Sesli &amp; Metin</span>
              </div>

              <h2 className="text-[30px] sm:text-[36px] lg:text-[38px] font-bold tracking-tight text-[#142239] leading-[1.18]">
                Ofisinizin yapay zeka sekreteri
              </h2>

              <p className="mt-4 text-[16px] sm:text-[17px] text-[#64748B] leading-[1.65]">
                Yazın ya da konuşun — duruşma ve toplantı ekler, müvekkil oluşturur, hatırlatma
                kurar ve gününüzü özetler. Her işlem onayınızla yapılır.
              </p>

              <div className="mt-8 space-y-5">
                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-lg bg-[#F5F7FA] border border-[#E1E8F0] text-[#2165D5] flex items-center justify-center shrink-0">
                    <Calendar className="w-4 h-4" strokeWidth={1.8} aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-[16px] font-semibold text-[#142239]">
                      Randevu &amp; duruşma ekle
                    </h3>
                    <p className="text-[14.5px] text-[#64748B] mt-0.5">
                      “Yarın 14:00&apos;e Mehmet Bey ile toplantı ekle.”
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-lg bg-[#F5F7FA] border border-[#E1E8F0] text-[#2165D5] flex items-center justify-center shrink-0">
                    <UserPlus className="w-4 h-4" strokeWidth={1.8} aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-[16px] font-semibold text-[#142239]">Müvekkil oluştur</h3>
                    <p className="text-[14.5px] text-[#64748B] mt-0.5">
                      Konuşarak yeni müvekkil kaydı.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-lg bg-[#F5F7FA] border border-[#E1E8F0] text-[#2165D5] flex items-center justify-center shrink-0">
                    <Bell className="w-4 h-4" strokeWidth={1.8} aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-[16px] font-semibold text-[#142239]">Hatırlatma kur</h3>
                    <p className="text-[14.5px] text-[#64748B] mt-0.5">
                      SMS, e-posta veya bildirim ile.
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-7">
                <button
                  type="button"
                  onClick={() => onOpenDemo('Yapay Zeka Sekreteri')}
                  className="inline-flex items-center gap-1.5 text-[14.5px] font-medium text-[#2165D5] hover:text-[#07182F] transition-colors cursor-pointer"
                >
                  <span>Sekreteri keşfet</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Right Clean Navy-Blue-White Conversation Visual */}
            <div className="lg:col-span-6">
              <div className="bg-[#F5F7FA] border border-[#E1E8F0] rounded-[12px] p-6 sm:p-8 space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-white border border-[#E1E8F0] text-[13px] text-[#142239]">
                    <UserPlus className="w-4 h-4 text-[#2165D5]" strokeWidth={1.8} aria-hidden="true" />
                    <span className="font-medium">Yeni müvekkil ekle</span>
                    <span className="text-[12px] font-semibold text-[#2165D5]">· Onaylandı</span>
                  </div>
                  <span className="text-[12px] font-mono text-[#64748B]">10:42</span>
                </div>

                <div className="ml-auto max-w-md rounded-[10px] bg-[#07182F] text-white px-5 py-4">
                  <p className="text-[14.5px] leading-[1.6]">
                    “Perşembe duruşmamdan 1 gün önce hatırlat.”
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1">
                  <div className="p-4 rounded-[10px] bg-white border border-[#E1E8F0] flex items-start gap-3">
                    <CheckCircle2
                      className="w-4 h-4 text-[#2165D5] mt-0.5 shrink-0"
                      strokeWidth={1.8}
                      aria-hidden="true"
                    />
                    <div>
                      <div className="text-[13.5px] font-semibold text-[#142239]">
                        Hatırlatma kuruldu
                      </div>
                      <div className="text-[12.5px] text-[#64748B] mt-0.5">
                        Çarşamba 10:00 · SMS + Bildirim
                      </div>
                    </div>
                  </div>

                  <div className="p-4 rounded-[10px] bg-white border border-[#E1E8F0] flex items-start gap-3">
                    <Calendar
                      className="w-4 h-4 text-[#2165D5] mt-0.5 shrink-0"
                      strokeWidth={1.8}
                      aria-hidden="true"
                    />
                    <div>
                      <div className="text-[13.5px] font-semibold text-[#142239]">
                        Yaklaşan duruşma
                      </div>
                      <div className="text-[12.5px] text-[#64748B] mt-0.5">
                        İstanbul 4. Asliye · Perşembe 10:30
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-4 rounded-[10px] bg-white border border-[#E1E8F0] flex flex-wrap items-center justify-between gap-2 text-[13px]">
                  <span className="font-semibold text-[#142239]">Günlük özet hazır</span>
                  <span className="text-[#64748B]">3 görev · 2 duruşma · 1 tahsilat</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
