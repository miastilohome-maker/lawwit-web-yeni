import { FormEvent, useEffect, useMemo, useState } from 'react';
import { ArrowRight, Scale, Search } from 'lucide-react';
import { SAMPLE_DECISIONS } from '../data/lawwitData';

interface PrecedentSearchSectionProps {
  onOpenDemo: (topic?: string) => void;
  presetQuery?: string;
  presetNonce?: number;
}

export default function PrecedentSearchSection({
  onOpenDemo,
  presetQuery,
  presetNonce,
}: PrecedentSearchSectionProps) {
  const [inputValue, setInputValue] = useState('');
  const [activeQuery, setActiveQuery] = useState('');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  useEffect(() => {
    if (presetNonce && presetQuery !== undefined) {
      setInputValue(presetQuery);
      setActiveQuery(presetQuery);
    }
  }, [presetQuery, presetNonce]);

  const results = useMemo(() => {
    const q = activeQuery.trim().toLocaleLowerCase('tr');
    if (!q) return SAMPLE_DECISIONS;
    return SAMPLE_DECISIONS.filter((d) =>
      [d.court, d.meta, d.excerpt, d.fullText, ...d.keywords]
        .join(' ')
        .toLocaleLowerCase('tr')
        .includes(q)
    );
  }, [activeQuery]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setActiveQuery(inputValue);
  };

  return (
    <section
      id="emsal"
      className="scroll-mt-20 bg-[#F5F7FA] py-16 lg:py-22 border-y border-[#E1E8F0]"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-[12px] font-semibold tracking-[0.12em] uppercase text-[#2165D5] mb-3">
            EMSAL KARAR ARAMA
          </p>
          <h2 className="text-[30px] sm:text-[36px] lg:text-[38px] font-bold tracking-tight text-[#142239] leading-[1.18]">
            Doğru kararı saniyeler içinde bulun
          </h2>
          <p className="mt-4 text-[16px] sm:text-[17px] text-[#64748B] leading-[1.65]">
            11 milyon+ karar arasında anahtar-kelime ve anlam-bazlı arama. Sorunuzu doğal dille
            yazın, en ilgili kararlar önünüze gelsin.
          </p>
        </div>

        {/* Elevated Corporate Search Container */}
        <div className="mt-10 bg-white border border-[#E1E8F0] rounded-[12px] p-5 sm:p-7 shadow-[0_2px_8px_rgba(7,24,47,0.04)]">
          <form onSubmit={handleSubmit} className="flex items-center gap-3">
            <div className="relative flex-1">
              <Search
                className="w-4 h-4 text-[#64748B] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={inputValue}
                onChange={(e) => {
                  setInputValue(e.target.value);
                  setActiveQuery(e.target.value);
                }}
                placeholder="Kira sözleşmesi erken fesih tazminat"
                aria-label="Emsal karar ara"
                className="w-full h-11 pl-11 pr-4 text-[15px] bg-[#F5F7FA] border border-[#E1E8F0] rounded-lg text-[#142239] placeholder:text-[#64748B] focus:outline-none focus:ring-2 focus:ring-[#2165D5] focus:bg-white focus:border-[#2165D5]"
              />
            </div>
            <button
              type="submit"
              className="h-11 px-6 text-[14.5px] font-medium text-white bg-[#2165D5] hover:bg-[#1953B5] rounded-lg transition-colors cursor-pointer whitespace-nowrap"
            >
              Ara
            </button>
          </form>

          <p className="mt-4 text-[13px] text-[#64748B]">
            Tasarım önizlemesi — yalnızca yerel örnek kayıtlar gösterilir; canlı karar veri tabanı
            bağlı değildir.
          </p>

          <div className="mt-5 space-y-3.5" aria-live="polite">
            {results.length === 0 && (
              <p className="py-6 text-center text-[14px] text-[#64748B]">
                Örnek kayıtlar içinde eşleşen sonuç bulunamadı.
              </p>
            )}
            {results.map((item) => {
              const isOpen = expandedId === item.id;
              return (
                <div
                  key={item.id}
                  onClick={() => setExpandedId(isOpen ? null : item.id)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setExpandedId(isOpen ? null : item.id);
                    }
                  }}
                  className={`p-5 rounded-[10px] border transition-colors cursor-pointer ${
                    isOpen
                      ? 'border-[#2165D5] bg-[#F5F7FA]/50'
                      : 'border-[#E1E8F0] bg-white hover:border-[#77A9F8]'
                  }`}
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-md bg-[#F5F7FA] border border-[#E1E8F0] flex items-center justify-center shrink-0 mt-0.5">
                        <Scale className="w-4 h-4 text-[#2165D5]" strokeWidth={1.8} aria-hidden="true" />
                      </div>
                      <div>
                        <div className="text-[16px] font-semibold text-[#142239]">{item.court}</div>
                        <div className="text-[12.5px] font-mono text-[#64748B] mt-0.5">
                          {item.meta}
                        </div>
                      </div>
                    </div>
                    <span className="text-[12.5px] font-semibold text-[#2165D5] bg-[#F5F7FA] border border-[#E1E8F0] px-3 py-1 rounded-md whitespace-nowrap tabular-nums">
                      {item.relevance}
                    </span>
                  </div>
                  <p className="mt-3 text-[14.5px] text-[#64748B] leading-[1.6]">{item.excerpt}</p>
                  {isOpen && (
                    <p className="mt-3.5 pt-3.5 border-t border-[#E1E8F0] text-[14.5px] text-[#142239] leading-[1.65]">
                      {item.fullText}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <div className="mt-7 text-center">
          <button
            type="button"
            onClick={() => onOpenDemo('Emsal Karar Arama')}
            className="inline-flex items-center gap-1.5 text-[14.5px] font-medium text-[#2165D5] hover:text-[#07182F] transition-colors cursor-pointer"
          >
            <span>Emsal arama hakkında daha fazlası</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
