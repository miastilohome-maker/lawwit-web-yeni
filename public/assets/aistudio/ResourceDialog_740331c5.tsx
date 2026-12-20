import { ArrowRight, X } from 'lucide-react';
import { MENU_DATA, type MenuItem, type Resource } from '../data/menuData';
export type { Resource } from '../data/menuData';

function OriginalIcon({ resource, item }: { resource: Resource; item: MenuItem }) {
  const [x, y, width, height] = item.icon;
  const [sourceWidth, sourceHeight] = MENU_DATA[resource].sourceSize;
  // Use the original screenshot icon itself as a CSS sprite, not a replacement glyph.
  const factor = resource === 'ozellikler' ? 47 / 56 : 0.76;
  return (
    <span className="shrink-0 w-[60px] h-[60px] flex items-center justify-center" aria-hidden="true">
      <span style={{
        display: 'block',
        backgroundImage: `url(${import.meta.env.BASE_URL}assets/menus/${resource}.webp)`,
        backgroundRepeat: 'no-repeat',
        backgroundSize: `${sourceWidth * factor}px ${sourceHeight * factor}px`,
        backgroundPosition: `${-x * factor}px ${-y * factor}px`,
        width: width * factor,
        height: height * factor,
      }} />
    </span>
  );
}

export default function ResourceMenu({ resource, onClose, onNavigate }: {
  resource: Resource;
  onClose: () => void;
  onNavigate: (resource: Resource) => void;
}) {
  const content = MENU_DATA[resource];
  const isFeatures = resource === 'ozellikler';

  return (
    <div className="absolute left-0 right-0 top-full px-3 sm:px-6 lg:px-8">
      <section
        id="resource-menu"
        aria-label={content.title}
        className="mx-auto max-w-[1560px] max-h-[calc(100dvh-88px)] overflow-auto rounded-b-xl border border-[#E1E8F0] bg-white text-[#142239] shadow-[0_12px_36px_rgba(7,24,47,0.14)]"
      >
        <div className="flex items-center justify-end px-5 sm:px-7 pt-2">
          <button type="button" onClick={onClose} aria-label="Menüyü kapat" className="grid h-8 w-8 place-items-center rounded-lg hover:bg-[#F5F7FA] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2165D5]">
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
        <ul className={`grid grid-cols-1 md:grid-cols-2 ${isFeatures ? 'xl:grid-cols-4' : 'xl:grid-cols-3'} gap-x-5 gap-y-3 px-5 sm:px-7 pb-5`}>
          {content.items.map((item) => {
            const row = (
              <>
                <OriginalIcon resource={resource} item={item} />
                <span className="min-w-0 flex-1">
                  <span className="text-[15px] font-semibold leading-snug block">
                    {item.title}
                    {item.badge && <span className="ml-1.5 align-middle inline-block bg-[#103F68] text-white rounded-full font-extrabold text-[10px] px-1.5 py-0.5 whitespace-nowrap">{item.badge}</span>}
                  </span>
                  {item.description && <span title={item.description} className="block mt-1.5 text-[13px] leading-snug text-[#8B98AA] truncate">{item.description}</span>}
                </span>
              </>
            );
            const className = `flex w-full text-left ${isFeatures ? 'items-start min-h-[84px]' : 'items-center min-h-[78px]'} gap-2 px-1 py-2 rounded-lg`;
            return (
              <li key={item.title}>
                {item.target?.startsWith('#') ? (
                  <a href={item.target} onClick={onClose} className={className + ' hover:bg-[#F5F7FA] focus-visible:ring-2 focus-visible:ring-[#2165D5] focus-visible:outline-none'}>{row}</a>
                ) : item.target === 'mevzuat' || item.target === 'hesaplama' ? (
                  <button type="button" onClick={() => onNavigate(item.target as Resource)} className={className + ' cursor-pointer hover:bg-[#F5F7FA] focus-visible:ring-2 focus-visible:ring-[#2165D5] focus-visible:outline-none'}>{row}</button>
                ) : (
                  <div className={className}>{row}</div>
                )}
              </li>
            );
          })}
        </ul>
        <div className="border-t border-[#E1E8F0] px-5 sm:px-7 py-3.5 flex flex-wrap items-center justify-between gap-3">
          <div>
            {isFeatures && <p className="text-sm text-[#8B98AA] mb-1">Tüm modüller tek panelde</p>}
            <p className="text-xs text-[#64748B] leading-relaxed">
              Tasarım önizlemesi: {resource === 'hesaplama' ? 'doğrulanmış hesaplama motoru' : resource === 'ozellikler' ? 'canlı modül altyapısı' : 'canlı veri tabanı'} bu projeye bağlı değildir.
            </p>
          </div>
          {isFeatures && (
            <a href="#moduller" onClick={onClose} className="inline-flex items-center gap-3 rounded-lg bg-gradient-to-r from-[#07182F] to-[#103F68] px-5 py-3 text-sm font-semibold text-white">
              Tümünü keşfet <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          )}
          {resource === 'ictihat' && (
            <a href="#emsal" onClick={onClose} className="text-sm text-[#2165D5] hover:underline font-medium">Ana sayfadaki örnek aramayı gör</a>
          )}
        </div>
      </section>
    </div>
  );
}
