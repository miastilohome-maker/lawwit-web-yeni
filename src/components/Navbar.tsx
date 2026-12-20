import { useEffect, useRef, useState } from 'react';
import { ArrowRight, ChevronDown, Menu, X } from 'lucide-react';
import ResourceMenu, { type MenuItem, type Resource } from './ResourceDialog';
import { useAuth } from '../contexts/AuthContext';

interface NavbarProps {
  onOpenDemo: (topic?: string) => void;
  onOpenLogin: () => void;
  onOpenAccount: () => void;
  activeResource: Resource | null;
  onOpenResource: (resource: Resource | null) => void;
  onSelectSubmenu: (resource: Resource, item: MenuItem) => void;
  onSelectFeature: (item: MenuItem) => void;
  onExploreAllModules: () => void;
}

export function LawwitLogo({ dark = false }: { dark?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0">
      <svg
        width="32"
        height="32"
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <circle cx="16" cy="16" r="15.5" fill={dark ? '#FFFFFF' : '#07182F'} />
        <path
          d="M16 8.5V22.5M11.5 22.5H20.5"
          stroke={dark ? '#07182F' : '#FFFFFF'}
          strokeWidth="1.9"
          strokeLinecap="round"
        />
        <path
          d="M10 11.5H22"
          stroke={dark ? '#2165D5' : '#77A9F8'}
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path
          d="M10 11.5L7.8 16.2C8.4 17.1 11.6 17.1 12.2 16.2L10 11.5Z"
          stroke={dark ? '#07182F' : '#FFFFFF'}
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
        <path
          d="M22 11.5L19.8 16.2C20.4 17.1 23.6 17.1 24.2 16.2L22 11.5Z"
          stroke={dark ? '#07182F' : '#FFFFFF'}
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
      </svg>
      <span
        className={`text-[19px] font-bold tracking-tight leading-none ${
          dark ? 'text-white' : 'text-[#07182F]'
        }`}
      >
        Lawwit{dark ? '.ai' : ''}
      </span>
    </span>
  );
}

export default function Navbar({
  onOpenDemo,
  onOpenLogin,
  onOpenAccount,
  activeResource,
  onOpenResource,
  onSelectSubmenu,
  onSelectFeature,
  onExploreAllModules,
}: NavbarProps) {
  const { user, profile } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);
  const headerRef = useRef<HTMLElement | null>(null);

  const accountLabel = profile?.fullName || user?.displayName || user?.email?.split('@')[0] || 'Hesabım';
  const accountInitials = accountLabel
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setMobileOpen(false);
        onOpenResource(null);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
        onOpenResource(null);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, [onOpenResource]);

  const toggleResource = (resource: Resource) => {
    setMobileOpen(false);
    onOpenResource(activeResource === resource ? null : resource);
  };

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-40 bg-white border-b border-[#E1E8F0]"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 h-[72px] flex items-center justify-between gap-5">
        {/* Left: Original Logo + 7-item Nav Ordering */}
        <div className="flex items-center gap-6 xl:gap-7 min-w-0">
          <a
            href="#"
            onClick={() => {
              setMobileOpen(false);
              onOpenResource(null);
            }}
            className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2165D5] rounded-md"
            aria-label="Lawwit Ana Sayfa"
          >
            <LawwitLogo />
          </a>

          <nav
            aria-label="Ana menü"
            className="hidden lg:flex items-center gap-4 xl:gap-5 text-[13.5px] xl:text-[14px] font-medium text-[#142239]"
          >
            <button
              type="button"
              onClick={() => toggleResource('ozellikler')}
              aria-expanded={activeResource === 'ozellikler'}
              aria-controls={activeResource === 'ozellikler' ? 'resource-menu' : undefined}
              className={`inline-flex items-center gap-1.5 py-2 transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2165D5] rounded-sm ${
                activeResource === 'ozellikler'
                  ? 'text-[#2165D5]'
                  : 'text-[#142239] hover:text-[#2165D5]'
              }`}
            >
              <span>Özellikler</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-150 ${
                  activeResource === 'ozellikler'
                    ? 'rotate-180 text-[#2165D5]'
                    : 'text-[#64748B]'
                }`}
                aria-hidden="true"
              />
            </button>

            <button
              type="button"
              onClick={() => toggleResource('mevzuat')}
              aria-expanded={activeResource === 'mevzuat'}
              aria-controls={activeResource === 'mevzuat' ? 'resource-menu' : undefined}
              className={`inline-flex items-center gap-1 py-2 transition-colors whitespace-nowrap cursor-pointer rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2165D5] ${
                activeResource === 'mevzuat'
                  ? 'text-[#2165D5]'
                  : 'text-[#142239] hover:text-[#2165D5]'
              }`}
            >
              <span>Mevzuat</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-150 ${
                  activeResource === 'mevzuat'
                    ? 'rotate-180 text-[#2165D5]'
                    : 'text-[#64748B]'
                }`}
                aria-hidden="true"
              />
            </button>

            <button
              type="button"
              onClick={() => toggleResource('ictihat')}
              aria-expanded={activeResource === 'ictihat'}
              aria-controls={activeResource === 'ictihat' ? 'resource-menu' : undefined}
              className={`inline-flex items-center gap-1 py-2 transition-colors whitespace-nowrap cursor-pointer rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2165D5] ${
                activeResource === 'ictihat'
                  ? 'text-[#2165D5]'
                  : 'text-[#142239] hover:text-[#2165D5]'
              }`}
            >
              <span>İçtihat</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-150 ${
                  activeResource === 'ictihat'
                    ? 'rotate-180 text-[#2165D5]'
                    : 'text-[#64748B]'
                }`}
                aria-hidden="true"
              />
            </button>

            <button
              type="button"
              onClick={() => toggleResource('hesaplama')}
              aria-expanded={activeResource === 'hesaplama'}
              aria-controls={activeResource === 'hesaplama' ? 'resource-menu' : undefined}
              className={`inline-flex items-center gap-1 py-2 transition-colors whitespace-nowrap cursor-pointer rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2165D5] ${
                activeResource === 'hesaplama'
                  ? 'text-[#2165D5]'
                  : 'text-[#142239] hover:text-[#2165D5]'
              }`}
            >
              <span>Hesaplama</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-150 ${
                  activeResource === 'hesaplama'
                    ? 'rotate-180 text-[#2165D5]'
                    : 'text-[#64748B]'
                }`}
                aria-hidden="true"
              />
            </button>

            <a
              href="#fiyatlandirma"
              onClick={() => onOpenResource(null)}
              className="py-2 text-[#142239] hover:text-[#2165D5] transition-colors whitespace-nowrap"
            >
              Fiyatlandırma
            </a>
            <a
              href="#guvenlik"
              onClick={() => onOpenResource(null)}
              className="py-2 text-[#142239] hover:text-[#2165D5] transition-colors whitespace-nowrap"
            >
              Hakkımızda
            </a>
            <a
              href="#destek"
              onClick={() => onOpenResource(null)}
              className="py-2 text-[#142239] hover:text-[#2165D5] transition-colors whitespace-nowrap"
            >
              Destek
            </a>
          </nav>
        </div>

        {/* Right: Existing Giriş Yap (or Account when signed in) & Demo Talep Et buttons */}
        <div className="flex items-center gap-2.5 xl:gap-3 shrink-0">
          {user ? (
            <button
              type="button"
              onClick={() => {
                onOpenResource(null);
                onOpenAccount();
              }}
              className="hidden sm:inline-flex items-center gap-2 h-10 px-3 text-[13.5px] font-medium text-[#142239] bg-[#F5F7FA] hover:bg-[#E1E8F0]/60 border border-[#E1E8F0] rounded-lg transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2165D5]"
            >
              <span className="w-6 h-6 rounded-md bg-[#07182F] text-white text-[11px] font-bold inline-flex items-center justify-center shrink-0">
                {accountInitials || 'LW'}
              </span>
              <span className="max-w-[120px] truncate">{accountLabel}</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => {
                onOpenResource(null);
                onOpenLogin();
              }}
              className="hidden sm:inline-flex items-center justify-center h-10 px-3.5 xl:px-4 text-[13.5px] xl:text-[14px] font-medium text-[#142239] hover:text-[#2165D5] hover:bg-[#F5F7FA] rounded-lg transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2165D5]"
            >
              Giriş Yap
            </button>
          )}

          <button
            type="button"
            onClick={() => {
              onOpenResource(null);
              onOpenDemo();
            }}
            className="hidden sm:inline-flex items-center justify-center gap-1.5 h-10 px-4 xl:px-5 text-[13.5px] xl:text-[14px] font-medium text-white bg-[#07182F] hover:bg-[#102846] rounded-lg transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#2165D5]"
          >
            <span>Demo Talep Et</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => {
              onOpenResource(null);
              setMobileOpen((prev) => !prev);
            }}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-[#142239] hover:bg-[#F5F7FA] cursor-pointer"
            aria-label={mobileOpen ? 'Menüyü kapat' : 'Menüyü aç'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-main-menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-main-menu"
          aria-label="Mobil ana menü"
          className="lg:hidden absolute left-0 right-0 top-full z-40 border-t border-b border-[#E1E8F0] bg-white shadow-[0_12px_32px_rgba(7,24,47,0.12)] px-4 py-4 space-y-1.5 max-h-[calc(100dvh-72px)] overflow-y-auto"
        >
          <button
            type="button"
            onClick={() => toggleResource('ozellikler')}
            className="flex items-center justify-between w-full text-left px-3 py-2.5 text-[14.5px] font-medium text-[#142239] hover:bg-[#F5F7FA] rounded-lg cursor-pointer"
            aria-expanded={activeResource === 'ozellikler'}
          >
            <span>Özellikler</span>
            <ChevronDown className="w-4 h-4 text-[#64748B]" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => toggleResource('mevzuat')}
            className="flex items-center justify-between w-full text-left px-3 py-2.5 text-[14.5px] font-medium text-[#142239] hover:bg-[#F5F7FA] rounded-lg cursor-pointer"
            aria-expanded={activeResource === 'mevzuat'}
          >
            <span>Mevzuat</span>
            <ChevronDown className="w-4 h-4 text-[#64748B]" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => toggleResource('ictihat')}
            className="flex items-center justify-between w-full text-left px-3 py-2.5 text-[14.5px] font-medium text-[#142239] hover:bg-[#F5F7FA] rounded-lg cursor-pointer"
            aria-expanded={activeResource === 'ictihat'}
          >
            <span>İçtihat</span>
            <ChevronDown className="w-4 h-4 text-[#64748B]" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => toggleResource('hesaplama')}
            className="flex items-center justify-between w-full text-left px-3 py-2.5 text-[14.5px] font-medium text-[#142239] hover:bg-[#F5F7FA] rounded-lg cursor-pointer"
            aria-expanded={activeResource === 'hesaplama'}
          >
            <span>Hesaplama</span>
            <ChevronDown className="w-4 h-4 text-[#64748B]" aria-hidden="true" />
          </button>
          <a
            href="#fiyatlandirma"
            onClick={() => setMobileOpen(false)}
            className="block px-3 py-2.5 text-[14.5px] font-medium text-[#142239] hover:bg-[#F5F7FA] rounded-lg"
          >
            Fiyatlandırma
          </a>
          <a
            href="#guvenlik"
            onClick={() => setMobileOpen(false)}
            className="block px-3 py-2.5 text-[14.5px] font-medium text-[#142239] hover:bg-[#F5F7FA] rounded-lg"
          >
            Hakkımızda
          </a>
          <a
            href="#destek"
            onClick={() => setMobileOpen(false)}
            className="block px-3 py-2.5 text-[14.5px] font-medium text-[#142239] hover:bg-[#F5F7FA] rounded-lg"
          >
            Destek
          </a>
          <div className="pt-3 mt-2 border-t border-[#E1E8F0] flex items-center gap-2.5">
            {user ? (
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenAccount();
                }}
                className="flex-1 h-11 px-3 text-[14px] font-medium text-[#142239] bg-[#F5F7FA] border border-[#E1E8F0] rounded-lg cursor-pointer truncate"
              >
                {accountLabel}
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenLogin();
                }}
                className="flex-1 h-11 text-[14px] font-medium text-[#142239] border border-[#E1E8F0] rounded-lg cursor-pointer"
              >
                Giriş Yap
              </button>
            )}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenDemo();
              }}
              className="flex-1 h-11 text-[14px] font-medium text-white bg-[#07182F] rounded-lg cursor-pointer"
            >
              Demo Talep Et
            </button>
          </div>
        </nav>
      )}

      {activeResource && (
        <ResourceMenu
          resource={activeResource}
          onClose={() => onOpenResource(null)}
          onNavigate={onOpenResource}
          onSelectItem={onSelectSubmenu}
          onSelectFeature={onSelectFeature}
          onExploreAllModules={onExploreAllModules}
        />
      )}
    </header>
  );
}
