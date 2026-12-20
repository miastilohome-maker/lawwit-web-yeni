import { useEffect } from 'react';
import { ArrowRight, Check, ChevronLeft, ChevronRight, Lock, Search, X } from 'lucide-react';
import { MENU_DATA, type MenuItem, type Resource } from '../data/menuData';
import HesaplamaIcon from './HesaplamaIcon';

export interface ActiveSubmenuSelection {
  resource: Resource;
  item: MenuItem;
}

interface SubmenuDetailModalProps {
  selection: ActiveSubmenuSelection | null;
  onClose: () => void;
  onSelectSibling: (selection: ActiveSubmenuSelection) => void;
  onOpenLogin: () => void;
  onOpenDemo: (topic?: string) => void;
  onJumpToPrecedentSearch: (preset?: string) => void;
}

export default function SubmenuDetailModal({
  selection,
  onClose,
  onSelectSibling,
  onOpenLogin,
  onOpenDemo,
  onJumpToPrecedentSearch,
}: SubmenuDetailModalProps) {
  useEffect(() => {
    if (!selection) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [selection, onClose]);

  if (!selection) return null;

  const { resource, item } = selection;
  const group = MENU_DATA[resource];
  const currentIndex = group.items.findIndex((entry) => entry.title === item.title);
  const prevItem =
    currentIndex > 0 ? group.items[currentIndex - 1] : group.items[group.items.length - 1];
  const nextItem =
    currentIndex < group.items.length - 1 ? group.items[currentIndex + 1] : group.items[0];

  const [x, y, width, height] = item.icon;
  const [sourceWidth, sourceHeight] = group.sourceSize;
  const factor = resource === 'ozellikler' ? 47 / 56 : 0.74;

  const isCalculation = resource === 'hesaplama';
  const isPrecedent = resource === 'ictihat';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#07182F]/70 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="submenu-detail-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-xl bg-white rounded-[12px] border border-[#E1E8F0] shadow-xl overflow-hidden max-h-[90dvh] flex flex-col">
        {/* Header */}
        <div className="px-6 py-5 border-b border-[#E1E8F0] flex items-start justify-between gap-4">
          <div className="flex items-center gap-3.5 min-w-0">
            {resource === 'hesaplama' ? (
              <HesaplamaIcon route={item.route} />
            ) : (
              <span
                className="shrink-0 w-[60px] h-[60px] rounded-lg bg-white border border-[#E1E8F0] flex items-center justify-center"
                aria-hidden="true"
              >
                <span
                  style={{
                    display: 'block',
                    backgroundImage: `url(${import.meta.env.BASE_URL}assets/menus/${resource}.webp)`,
                    backgroundRepeat: 'no-repeat',
                    backgroundSize: `${sourceWidth * factor}px ${sourceHeight * factor}px`,
                    backgroundPosition: `${-x * factor}px ${-y * factor}px`,
                    width: width * factor,
                    height: height * factor,
                  }}
                />
              </span>
            )}
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2 text-[11.5px] font-semibold uppercase tracking-wider text-[#2165D5]">
                <span>{group.title}</span>
                <span className="text-[#CBD5E1]" aria-hidden="true">
                  /
                </span>
                <span className="font-mono normal-case text-[#64748B] font-medium">
                  {item.route}
                </span>
              </div>
              <h2
                id="submenu-detail-title"
                className="mt-1 text-[19px] font-bold text-[#07182F] leading-snug"
              >
                {item.title}
              </h2>
              {item.legalBasis && (
                <p className="mt-0.5 text-[12.5px] text-[#64748B]">{item.legalBasis}</p>
              )}
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Kapat"
            className="w-9 h-9 rounded-md flex items-center justify-center text-[#64748B] hover:bg-[#F5F7FA] hover:text-[#142239] transition-colors shrink-0 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 space-y-5 overflow-y-auto">
          <p className="text-[15px] text-[#142239] leading-[1.65]">{item.detailSummary}</p>

          <div className="rounded-[10px] bg-[#F5F7FA] border border-[#E1E8F0] p-4 space-y-2.5">
            <div className="text-[12px] font-semibold uppercase tracking-wider text-[#64748B]">
              Kapsam ve Yetenekler
            </div>
            <ul className="space-y-2">
              {item.detailPoints.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-2.5 text-[14px] text-[#142239] leading-snug"
                >
                  <Check
                    className="w-4 h-4 text-[#2165D5] mt-0.5 shrink-0"
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <p className="text-[12.5px] text-[#64748B] leading-relaxed border-l-2 border-[#77A9F8] pl-3">
            {isCalculation
              ? 'Güncel resmi tarifelere bağlı canlı hesaplama motoru, oturum açılmış Lawwit Avukat Paneli içinde çalışır; bu önizleme ekranında sahte hesaplama sonucu üretilmez.'
              : 'Canlı mevzuat ve içtihat veri tabanı sorgulaması, oturum açılmış Lawwit Avukat Paneli içinde çalışır; bu önizleme ekranında sahte arama sonucu üretilmez.'}
          </p>

          {/* Actions */}
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenLogin();
              }}
              className="inline-flex items-center justify-center gap-2 h-11 px-5 text-[14px] font-medium text-white bg-[#07182F] hover:bg-[#102846] rounded-lg transition-colors cursor-pointer"
            >
              <Lock className="w-4 h-4" aria-hidden="true" />
              <span>Avukat Panelinde Aç</span>
            </button>

            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenDemo(`${group.title} — ${item.title}`);
              }}
              className="inline-flex items-center justify-center gap-2 h-11 px-5 text-[14px] font-medium text-white bg-[#2165D5] hover:bg-[#1953B5] rounded-lg transition-colors cursor-pointer"
            >
              <span>Demo Talep Et</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>

            {isPrecedent && (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onJumpToPrecedentSearch(item.searchPreset);
                }}
                className="inline-flex items-center justify-center gap-2 h-11 px-4 text-[13.5px] font-medium text-[#142239] bg-white border border-[#E1E8F0] hover:border-[#2165D5] hover:text-[#2165D5] rounded-lg transition-colors cursor-pointer"
              >
                <Search className="w-4 h-4 text-[#2165D5]" aria-hidden="true" />
                <span>Örnek Aramaya Git</span>
              </button>
            )}
          </div>
        </div>

        {/* Footer sibling navigation */}
        <div className="px-6 py-3.5 bg-[#F5F7FA] border-t border-[#E1E8F0] flex items-center justify-between gap-3 text-[13px]">
          <button
            type="button"
            onClick={() => onSelectSibling({ resource, item: prevItem })}
            className="inline-flex items-center gap-1.5 text-[#142239] hover:text-[#2165D5] font-medium truncate max-w-[44%] cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span className="truncate">{prevItem.title}</span>
          </button>

          <span className="text-[12px] font-mono text-[#64748B] shrink-0 tabular-nums">
            {currentIndex + 1} / {group.items.length}
          </span>

          <button
            type="button"
            onClick={() => onSelectSibling({ resource, item: nextItem })}
            className="inline-flex items-center gap-1.5 text-[#142239] hover:text-[#2165D5] font-medium truncate max-w-[44%] cursor-pointer"
          >
            <span className="truncate">{nextItem.title}</span>
            <ChevronRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
