import { useEffect, useState } from 'react';
import DemoModal from './components/DemoModal';
import LoginModal from './components/LoginModal';
import AccountModal from './components/AccountModal';
import SubmenuDetailModal, { type ActiveSubmenuSelection } from './components/SubmenuDetailModal';
import LegalInfoModal, { type LegalDocKey } from './components/LegalInfoModal';
import { MENU_DATA, type Resource } from './data/menuData';
import { useAuth } from './contexts/AuthContext';

// The published reference already supplies the homepage markup, CSS, menus,
// filters, search, video, and FAQ in index.html and the unchanged public assets.
// This small bridge reconnects the existing AI Studio account/demo/detail logic.
const RESOURCES: Resource[] = ['ozellikler', 'mevzuat', 'ictihat', 'hesaplama'];
const LEGAL_DOCS: LegalDocKey[] = ['gizlilik', 'kvkk', 'kullanim', 'cerez'];
type ApprovedItem = { title: string; target?: string };
const originalMenus = (window as Window & {
  MENUS?: Record<Resource, { title: string; items: ApprovedItem[] }>;
}).MENUS;

function closeNavigation() {
  document.querySelector<HTMLButtonElement>('#mega [data-mega-close]')?.click();
  const toggle = document.querySelector<HTMLButtonElement>('#mobile-toggle');
  if (toggle?.getAttribute('aria-expanded') === 'true') toggle.click();
}

function navigateTo(target: string) {
  if (!target.startsWith('#') || !document.getElementById(target.slice(1))) return;
  if (window.location.hash === target) document.getElementById(target.slice(1))?.scrollIntoView({ behavior: 'smooth' });
  else window.location.hash = target;
}

function setModuleFilter(filter: string) {
  Array.from(document.querySelectorAll<HTMLButtonElement>('#filters [data-filter]'))
    .find((button) => button.dataset.filter === filter)?.click();
}

export default function App() {
  const { user } = useAuth();
  const [demoModalOpen, setDemoModalOpen] = useState(false);
  const [demoTopic, setDemoTopic] = useState('Genel Ürün Demosu');
  const [loginModalOpen, setLoginModalOpen] = useState(false);
  const [accountModalOpen, setAccountModalOpen] = useState(false);
  const [submenuSelection, setSubmenuSelection] = useState<ActiveSubmenuSelection | null>(null);
  const [legalDoc, setLegalDoc] = useState<LegalDocKey | null>(null);

  const handleOpenDemo = (topic?: string) => {
    setDemoTopic(topic || 'Genel Ürün Demosu');
    setDemoModalOpen(true);
  };
  const handleOpenLogin = () => {
    if (user) setAccountModalOpen(true);
    else setLoginModalOpen(true);
  };
  const handleJumpToPrecedentSearch = (preset?: string) => {
    const input = document.querySelector<HTMLInputElement>('#search');
    const form = document.querySelector<HTMLFormElement>('#search-form');
    if (input && form) {
      input.value = preset || '';
      form.requestSubmit();
    }
    navigateTo('#emsal');
  };

  useEffect(() => {
    // Preserve the approved unauthenticated header; show account only when signed in.
    document.querySelectorAll<HTMLButtonElement>('header [data-dialog="Giriş Yap"]').forEach((button) => {
      button.textContent = user ? 'Hesabım' : 'Giriş Yap';
    });

    function handleClick(event: MouseEvent) {
      const target = event.target instanceof Element ? event.target : null;
      if (!target) return;

      const action = target.closest<HTMLElement>('[data-dialog]');
      if (action) {
        const label = action.dataset.dialog;
        if (!label) return;
        event.preventDefault();
        event.stopImmediatePropagation();
        closeNavigation();
        if (label === 'Giriş Yap') handleOpenLogin();
        else handleOpenDemo(label === 'Demo Talep Et' || label === 'Canlı Demo Planla' ? 'Genel Ürün Demosu' : label);
        return;
      }

      if (target.closest('#mega [data-mega-link]')) {
        event.preventDefault();
        event.stopImmediatePropagation();
        closeNavigation();
        setModuleFilter('Tümü');
        navigateTo('#moduller');
        return;
      }

      const menuItem = target.closest<HTMLElement>('#mega [data-mi]');
      if (!menuItem) return;
      const title = document.querySelector('#mega [role="region"]')?.getAttribute('aria-label');
      const resource = RESOURCES.find((key) => MENU_DATA[key].title === title);
      const index = Number(menuItem.dataset.mi);
      if (!resource || !Number.isInteger(index) || index < 0) return;
      const approved = originalMenus?.[resource]?.items[index];
      const item = approved
        ? MENU_DATA[resource].items.find((entry) => entry.title === approved.title) || MENU_DATA[resource].items[index]
        : MENU_DATA[resource].items[index];
      if (!item) return;

      if (resource === 'ozellikler') {
        // Reference destinations have priority; retain the original project's additional destinations.
        const target = approved?.target || item.target;
        if (target === 'mevzuat' || target === 'hesaplama') {
          if (approved?.target === target) return; // original nested-menu behavior
          event.preventDefault();
          event.stopImmediatePropagation();
          document.querySelector<HTMLButtonElement>('header .nav [data-menu="' + target + '"]')?.click();
          return;
        }
        if (target?.startsWith('#') && document.getElementById(target.slice(1))) {
          event.preventDefault();
          event.stopImmediatePropagation();
          closeNavigation();
          if (item.moduleFilter) setModuleFilter(item.moduleFilter);
          navigateTo(target);
          return;
        }
      }

      event.preventDefault();
      event.stopImmediatePropagation();
      closeNavigation();
      setSubmenuSelection({ resource, item });
    }

    // Capture before the static preview handler: keep visual rendering intact,
    // and use the original React app's actual login, account, demo and menu dialogs.
    document.addEventListener('click', handleClick, true);
    const handleLegalHash = () => {
      const key = window.location.hash.slice(1) as LegalDocKey;
      if (LEGAL_DOCS.includes(key)) setLegalDoc(key);
    };
    window.addEventListener('hashchange', handleLegalHash);
    handleLegalHash();
    return () => {
      document.removeEventListener('click', handleClick, true);
      window.removeEventListener('hashchange', handleLegalHash);
    };
  }, [user]);

  const closeLegal = () => {
    setLegalDoc(null);
    if (LEGAL_DOCS.includes(window.location.hash.slice(1) as LegalDocKey)) {
      history.replaceState(null, '', window.location.pathname + window.location.search);
    }
  };

  return (
    <>
      <SubmenuDetailModal
        selection={submenuSelection}
        onClose={() => setSubmenuSelection(null)}
        onSelectSibling={setSubmenuSelection}
        onOpenLogin={() => { setSubmenuSelection(null); handleOpenLogin(); }}
        onOpenDemo={(topic) => { setSubmenuSelection(null); handleOpenDemo(topic); }}
        onJumpToPrecedentSearch={(preset) => { setSubmenuSelection(null); handleJumpToPrecedentSearch(preset); }}
      />
      <LegalInfoModal docKey={legalDoc} onClose={closeLegal} />
      <DemoModal isOpen={demoModalOpen} initialTopic={demoTopic} onClose={() => setDemoModalOpen(false)} />
      <LoginModal
        isOpen={loginModalOpen}
        onClose={() => setLoginModalOpen(false)}
        onSwitchToDemo={() => handleOpenDemo('Yeni Hesap ve Demo Talebi')}
        onOpenAccount={() => setAccountModalOpen(true)}
      />
      <AccountModal isOpen={accountModalOpen} onClose={() => setAccountModalOpen(false)} />
    </>
  );
}
