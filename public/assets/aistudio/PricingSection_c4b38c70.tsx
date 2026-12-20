import { ArrowRight, Check } from 'lucide-react';
import { COMPARISON_ROWS, PRICING_CARDS } from '../data/lawwitData';

interface PricingSectionProps {
  onOpenDemo: (topic?: string) => void;
}

export default function PricingSection({ onOpenDemo }: PricingSectionProps) {
  return (
    <>
      {/* BÖLÜM 16 — MALİYET KARŞILAŞTIRMA TABLOSU */}
      <section className="bg-[#F5F7FA] py-16 lg:py-22 border-b border-[#E1E8F0]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-[12px] font-semibold tracking-[0.08em] uppercase text-[#2165D5] mb-3">
              Yılda ₺25.000+ Tasarruf
            </p>
            <h2 className="text-[30px] sm:text-[36px] lg:text-[38px] font-bold tracking-tight text-[#142239] leading-[1.18]">
              Ayrı araçlara gerek yok — hepsi dahil
            </h2>
            <p className="mt-4 text-[16px] sm:text-[17px] text-[#64748B] leading-[1.65]">
              Bu yetenekleri ayrı araçlarla toplamaya çalışsanız aylık maliyet katlanır.
              Lawwit&apos;te tek panelde, tek fiyatla.
            </p>
          </div>

          <div className="mt-10 bg-white border border-[#E1E8F0] rounded-[12px] overflow-hidden shadow-[0_2px_8px_rgba(7,24,47,0.04)]">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-[#E1E8F0] bg-[#F5F7FA] text-[13px] font-semibold text-[#142239]">
                    <th className="py-4 px-6">Yetenek</th>
                    <th className="py-4 px-6 text-center">Ayrı araçla (aylık) *</th>
                    <th className="py-4 px-6 text-right bg-[#2165D5]/[0.06] text-[#2165D5]">
                      Lawwit
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E1E8F0] text-[14.5px]">
                  {COMPARISON_ROWS.map((row) => (
                    <tr key={row.capability} className="hover:bg-[#F5F7FA]/60 transition-colors">
                      <td className="py-4 px-6 text-[#142239] font-medium">{row.capability}</td>
                      <td className="py-4 px-6 text-center font-mono text-[#64748B] tabular-nums">
                        {row.separateCost}
                      </td>
                      <td className="py-4 px-6 text-right bg-[#2165D5]/[0.04]">
                        <span className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#2165D5]">
                          <Check className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
                          <span>Dahil</span>
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="p-5 sm:p-6 bg-[#F5F7FA] border-t border-[#E1E8F0] flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="text-[16px] font-bold text-[#142239]">Toplam</div>
              <div className="text-center">
                <span className="inline-block px-4 py-1.5 rounded-md bg-white border border-[#E1E8F0] text-[#64748B] font-mono font-semibold text-[15px] line-through tabular-nums">
                  ₺6.000/ay
                </span>
                <div className="text-[12px] text-[#64748B] mt-1">8 ayrı araç, 8 ayrı fatura</div>
              </div>
              <button
                type="button"
                onClick={() => onOpenDemo('Pro Planı — Hepsi Dahil')}
                className="px-6 py-3 rounded-lg bg-[#2165D5] hover:bg-[#1953B5] text-white text-center transition-colors cursor-pointer"
              >
                <div className="text-[15px] font-bold font-mono tabular-nums">₺3.900/ay</div>
                <div className="text-[11.5px] text-white/85">Pro — hepsi dahil</div>
              </button>
            </div>
          </div>

          <p className="mt-4 text-center text-[12.5px] text-[#64748B]">
            (*) Ayrı araç fiyatları tahmini piyasa ortalamasıdır.
          </p>
        </div>
      </section>

      {/* BÖLÜM 17 — FİYATLANDIRMA (Sizin İçin En Uygun Plan) */}
      <section
        id="fiyatlandirma"
        className="scroll-mt-20 bg-white py-16 lg:py-22 border-b border-[#E1E8F0]"
      >
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-[30px] sm:text-[36px] lg:text-[38px] font-bold tracking-tight text-[#142239] leading-[1.18]">
              Sizin İçin En Uygun Plan
            </h2>
            <p className="mt-4 text-[16px] sm:text-[17px] text-[#64748B] leading-[1.65]">
              Büronuza özel tasarım ve kurulum. Yıllık abonelikte lisans bedeli ücretsiz.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
            {PRICING_CARDS.map((plan) => (
              <div
                key={plan.id}
                className={`h-full rounded-[10px] p-6 sm:p-7 flex flex-col justify-between ${
                  plan.popular
                    ? 'bg-[#F5F7FA] border-2 border-[#2165D5] shadow-[0_6px_20px_rgba(33,101,213,0.08)]'
                    : 'bg-white border border-[#E1E8F0] shadow-[0_1px_2px_rgba(7,24,47,0.03)]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-[18px] font-semibold text-[#142239]">{plan.name}</h3>
                    {plan.popular && (
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-[#2165D5]">
                        Öne Çıkan
                      </span>
                    )}
                  </div>

                  <div className="mt-4 flex items-baseline gap-1">
                    <span className="text-[30px] sm:text-[32px] font-bold tracking-tight text-[#07182F] tabular-nums">
                      {plan.price}
                    </span>
                    {plan.period && (
                      <span className="text-[14px] text-[#64748B]">{plan.period}</span>
                    )}
                  </div>
                  <div className="mt-1.5 text-[13.5px] text-[#64748B]">{plan.subtitle}</div>

                  <ul className="mt-6 pt-5 border-t border-[#E1E8F0] space-y-3">
                    {plan.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2.5 text-[14px] text-[#142239] leading-snug"
                      >
                        <Check
                          className="w-4 h-4 text-[#2165D5] mt-0.5 shrink-0"
                          strokeWidth={2}
                          aria-hidden="true"
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8">
                  <button
                    type="button"
                    onClick={() => onOpenDemo(`${plan.name} Planı`)}
                    className={`w-full h-11 px-4 text-[14.5px] font-medium rounded-lg transition-colors cursor-pointer ${
                      plan.popular
                        ? 'bg-[#2165D5] hover:bg-[#1953B5] text-white'
                        : 'bg-[#07182F] hover:bg-[#102846] text-white'
                    }`}
                  >
                    {plan.ctaText}
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <button
              type="button"
              onClick={() => onOpenDemo('Plan Karşılaştırması')}
              className="inline-flex items-center justify-center gap-2 h-11 px-6 rounded-lg border border-[#E1E8F0] bg-white hover:border-[#2165D5] hover:text-[#2165D5] text-[14px] font-medium text-[#142239] transition-colors cursor-pointer"
            >
              <span>Tüm planları ve detaylı karşılaştırmayı gör</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
            <p className="mt-3 text-[12.5px] text-[#64748B]">
              (*) Yıllık abonelikte lisans bedeli ücretsizdir.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
