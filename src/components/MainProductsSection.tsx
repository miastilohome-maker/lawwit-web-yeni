import { ArrowRight } from 'lucide-react';
import { MAIN_PRODUCTS, MainProductCard } from '../data/lawwitData';

function ProductCardIllustration({ type }: { type: MainProductCard['iconType'] }) {
  return (
    <div className="h-44 rounded-[8px] bg-gradient-to-br from-[#07182F] via-[#102846] to-[#1A3F75] flex items-center justify-center p-5 relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #77A9F8 1px, transparent 1px), linear-gradient(to bottom, #77A9F8 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />

      {type === 'assistant' && (
        <svg viewBox="0 0 180 110" className="w-40 h-24 relative" fill="none">
          <rect
            x="22"
            y="18"
            width="92"
            height="60"
            rx="8"
            fill="#2165D5"
            fillOpacity="0.35"
            stroke="#77A9F8"
            strokeWidth="1.8"
          />
          <line x1="36" y1="38" x2="96" y2="38" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" />
          <line x1="36" y1="50" x2="84" y2="50" stroke="#CBD5E1" strokeWidth="1.8" strokeLinecap="round" />
          <line x1="36" y1="62" x2="72" y2="62" stroke="#77A9F8" strokeWidth="1.8" strokeLinecap="round" />
          <rect
            x="92"
            y="46"
            width="66"
            height="42"
            rx="8"
            fill="#07182F"
            stroke="#77A9F8"
            strokeWidth="1.8"
          />
          <circle cx="113" cy="67" r="3.5" fill="#FFFFFF" />
          <circle cx="125" cy="67" r="3.5" fill="#77A9F8" />
          <circle cx="137" cy="67" r="3.5" fill="#2165D5" />
        </svg>
      )}

      {type === 'petition' && (
        <svg viewBox="0 0 180 110" className="w-40 h-24 relative" fill="none">
          <rect
            x="48"
            y="12"
            width="68"
            height="86"
            rx="8"
            fill="#2165D5"
            fillOpacity="0.35"
            stroke="#77A9F8"
            strokeWidth="1.8"
          />
          <line x1="62" y1="30" x2="102" y2="30" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" />
          <line x1="62" y1="44" x2="100" y2="44" stroke="#CBD5E1" strokeWidth="1.8" strokeLinecap="round" />
          <line x1="62" y1="56" x2="94" y2="56" stroke="#CBD5E1" strokeWidth="1.8" strokeLinecap="round" />
          <line x1="62" y1="68" x2="86" y2="68" stroke="#77A9F8" strokeWidth="1.8" strokeLinecap="round" />
          <path
            d="M108 72L134 46L144 56L118 82L104 86L108 72Z"
            fill="#07182F"
            stroke="#FFFFFF"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
        </svg>
      )}

      {type === 'risk' && (
        <svg viewBox="0 0 180 110" className="w-40 h-24 relative" fill="none">
          <path
            d="M90 14L130 28V56C130 78 112 92 90 98C68 92 50 78 50 56V28L90 14Z"
            fill="#2165D5"
            fillOpacity="0.35"
            stroke="#77A9F8"
            strokeWidth="1.8"
          />
          <path
            d="M72 64L84 52L94 60L110 42"
            stroke="#FFFFFF"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="110" cy="42" r="3.5" fill="#77A9F8" />
        </svg>
      )}

      {type === 'precedent' && (
        <svg viewBox="0 0 180 110" className="w-40 h-24 relative" fill="none">
          <path d="M74 22V86M56 86H92" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M44 36H104" stroke="#77A9F8" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M44 36L32 62H56L44 36Z" stroke="#FFFFFF" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M104 36L92 62H116L104 36Z" stroke="#FFFFFF" strokeWidth="1.8" strokeLinejoin="round" />
          <circle cx="128" cy="56" r="18" fill="#07182F" stroke="#77A9F8" strokeWidth="1.8" />
          <line x1="141" y1="69" x2="154" y2="82" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
        </svg>
      )}

      {type === 'legislation' && (
        <svg viewBox="0 0 180 110" className="w-40 h-24 relative" fill="none">
          <rect
            x="40"
            y="18"
            width="84"
            height="74"
            rx="8"
            fill="#2165D5"
            fillOpacity="0.35"
            stroke="#77A9F8"
            strokeWidth="1.8"
          />
          <line x1="56" y1="18" x2="56" y2="92" stroke="#77A9F8" strokeWidth="1.8" />
          <line x1="68" y1="38" x2="108" y2="38" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" />
          <line x1="68" y1="52" x2="102" y2="52" stroke="#CBD5E1" strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="126" cy="40" r="18" fill="#07182F" stroke="#FFFFFF" strokeWidth="1.8" />
          <text
            x="126"
            y="46"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="18"
            fontWeight="600"
          >
            §
          </text>
        </svg>
      )}

      {type === 'time' && (
        <svg viewBox="0 0 180 110" className="w-40 h-24 relative" fill="none">
          <rect
            x="38"
            y="22"
            width="78"
            height="68"
            rx="8"
            fill="#2165D5"
            fillOpacity="0.35"
            stroke="#77A9F8"
            strokeWidth="1.8"
          />
          <line x1="38" y1="40" x2="116" y2="40" stroke="#77A9F8" strokeWidth="1.8" />
          <rect x="52" y="50" width="12" height="10" rx="2" fill="#FFFFFF" fillOpacity="0.9" />
          <rect x="70" y="50" width="12" height="10" rx="2" fill="#77A9F8" fillOpacity="0.85" />
          <rect x="52" y="66" width="12" height="10" rx="2" fill="#77A9F8" fillOpacity="0.55" />
          <circle cx="126" cy="64" r="20" fill="#07182F" stroke="#FFFFFF" strokeWidth="1.8" />
          <path d="M126 53V64L134 69" stroke="#77A9F8" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      )}
    </div>
  );
}

export default function MainProductsSection({
  onOpenMevzuat,
}: {
  onOpenMevzuat: () => void;
}) {
  return (
    <section id="ana-urunler" className="scroll-mt-20 bg-white py-16 lg:py-22">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-[12px] font-semibold tracking-[0.12em] uppercase text-[#2165D5] mb-3">
            ANA ÜRÜNLER
          </p>
          <h2 className="text-[30px] sm:text-[36px] lg:text-[38px] font-bold tracking-tight text-[#142239] leading-[1.18]">
            Lawwit.ai ile hukukta yeni dönem
          </h2>
          <p className="mt-4 text-[16px] sm:text-[17px] text-[#64748B] leading-[1.65]">
            Avukatların günlük iş akışına göre tasarlanmış modüllerle daha hızlı, daha kontrollü ve
            daha kurumsal çalışın.
          </p>
        </div>

        {/* Standardized 3x2 Equal-Height Product Grid */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {MAIN_PRODUCTS.map((product) => {
            const legislation = product.id === 'mevzuat-kanun';
            const Card = legislation ? 'button' : 'a';
            return (
              <Card
                key={product.id}
                {...(legislation
                  ? { type: 'button' as const, onClick: onOpenMevzuat }
                  : { href: product.href })}
                className="text-left cursor-pointer group h-full bg-white border border-[#E1E8F0] rounded-[10px] p-5 shadow-[0_1px_3px_rgba(7,24,47,0.04)] hover:border-[#77A9F8] hover:shadow-[0_8px_20px_rgba(7,24,47,0.06)] transition-all flex flex-col justify-between"
              >
                <div>
                  <ProductCardIllustration type={product.iconType} />
                  <div className="pt-5 px-1">
                    <h3 className="text-[19px] font-semibold tracking-tight text-[#142239] group-hover:text-[#2165D5] transition-colors">
                      {product.title}
                    </h3>
                    <p className="mt-2 text-[15px] text-[#64748B] leading-[1.6]">
                      {product.description}
                    </p>
                  </div>
                </div>

                <div className="pt-5 px-1 mt-4 border-t border-[#E1E8F0]/70 flex items-center justify-between text-[14px] font-medium text-[#2165D5]">
                  <span>İncele</span>
                  <ArrowRight
                    className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
