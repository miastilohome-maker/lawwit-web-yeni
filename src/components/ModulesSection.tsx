import { useState } from 'react';
import {
  BookOpen,
  FileCheck2,
  FileText,
  FolderSearch,
  Mic,
  Scale,
  ShieldAlert,
  Sparkles,
} from 'lucide-react';
import { FilterTab, ModuleItem, PRACTICAL_MODULES } from '../data/lawwitData';

const FILTER_TABS: FilterTab[] = ['Tümü', 'Danışmanlık', 'Belge', 'Analiz', 'Sesli İçerik'];

function ModuleIcon({ iconKey }: { iconKey: ModuleItem['iconKey'] }) {
  const cls = 'w-5 h-5 text-[#2165D5]';
  switch (iconKey) {
    case 'consultant':
      return <Scale className={cls} strokeWidth={1.8} aria-hidden="true" />;
    case 'petition':
      return <FileText className={cls} strokeWidth={1.8} aria-hidden="true" />;
    case 'review':
      return <FileCheck2 className={cls} strokeWidth={1.8} aria-hidden="true" />;
    case 'strategy':
      return <Sparkles className={cls} strokeWidth={1.8} aria-hidden="true" />;
    case 'risk':
      return <ShieldAlert className={cls} strokeWidth={1.8} aria-hidden="true" />;
    case 'file':
      return <FolderSearch className={cls} strokeWidth={1.8} aria-hidden="true" />;
    case 'hearing':
      return <BookOpen className={cls} strokeWidth={1.8} aria-hidden="true" />;
    case 'podcast':
      return <Mic className={cls} strokeWidth={1.8} aria-hidden="true" />;
  }
}

interface ModulesSectionProps {
  activeFilter?: FilterTab;
  onFilterChange?: (tab: FilterTab) => void;
}

export default function ModulesSection({
  activeFilter: controlledFilter,
  onFilterChange,
}: ModulesSectionProps) {
  const [localFilter, setLocalFilter] = useState<FilterTab>('Tümü');
  const activeFilter = controlledFilter ?? localFilter;

  const setActiveFilter = (tab: FilterTab) => {
    setLocalFilter(tab);
    onFilterChange?.(tab);
  };

  const items =
    activeFilter === 'Tümü'
      ? PRACTICAL_MODULES
      : PRACTICAL_MODULES.filter((item) => item.category === activeFilter);

  return (
    <section id="moduller" className="scroll-mt-20 bg-white py-16 lg:py-22">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-[12px] font-semibold tracking-[0.12em] uppercase text-[#2165D5] mb-3">
            AKILLI OFİS ARAÇLARI
          </p>
          <h2 className="text-[30px] sm:text-[36px] lg:text-[38px] font-bold tracking-tight text-[#142239] leading-[1.18]">
            Güçlü modüller, pratik kullanım
          </h2>
          <p className="mt-4 text-[16px] sm:text-[17px] text-[#64748B] leading-[1.65]">
            Dosya açılışından duruşma zaptına kadar her aşamada yapay zeka destekli analiz ve
            raporlama.
          </p>
        </div>

        {/* Filter Controls — Active Filter Distinctly Corporate Blue (#2165D5) */}
        <div
          role="tablist"
          aria-label="Modül kategorileri"
          className="mt-9 flex flex-wrap items-center justify-center gap-2.5"
        >
          {FILTER_TABS.map((tab) => {
            const active = activeFilter === tab;
            return (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveFilter(tab)}
                className={`h-10 px-5 text-[14px] font-medium rounded-lg border transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2165D5] ${
                  active
                    ? 'bg-[#2165D5] text-white border-[#2165D5]'
                    : 'bg-[#F5F7FA] text-[#142239] border-[#E1E8F0] hover:border-[#77A9F8] hover:text-[#2165D5]'
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>

        {/* Standardized 2-Column Equal-Height Module Cards */}
        <div className="mt-10 max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-6 items-stretch">
          {items.map((mod) => (
            <div
              key={mod.id}
              className="h-full bg-white border border-[#E1E8F0] rounded-[10px] p-6 flex items-start gap-4 shadow-[0_1px_2px_rgba(7,24,47,0.03)] hover:border-[#77A9F8] transition-colors"
            >
              <div className="w-10 h-10 rounded-lg bg-[#F5F7FA] border border-[#E1E8F0] flex items-center justify-center shrink-0">
                <ModuleIcon iconKey={mod.iconKey} />
              </div>
              <div className="min-w-0">
                <h3 className="text-[18px] font-semibold tracking-tight text-[#142239]">
                  {mod.title}
                </h3>
                <p className="mt-1.5 text-[15px] text-[#64748B] leading-[1.6]">
                  {mod.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
