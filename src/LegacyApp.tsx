import { useState } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import MainProductsSection from './components/MainProductsSection';
import DeepAnalysisSection from './components/DeepAnalysisSection';
import ModulesSection from './components/ModulesSection';
import PrecedentSearchSection from './components/PrecedentSearchSection';
import PetitionAndSecretarySection from './components/PetitionAndSecretarySection';
import OfficeCorporateMobileSection from './components/OfficeCorporateMobileSection';
import SecurityReviewsSupportSection from './components/SecurityReviewsSupportSection';
import PricingSection from './components/PricingSection';
import FaqAndFooterSection from './components/FaqAndFooterSection';
import DemoModal from './components/DemoModal';
import LoginModal from './components/LoginModal';
import AccountModal from './components/AccountModal';
import SubmenuDetailModal, {
  type ActiveSubmenuSelection,
} from './components/SubmenuDetailModal';
import LegalInfoModal, { type LegalDocKey } from './components/LegalInfoModal';
import type { MenuItem, Resource } from './components/ResourceDialog';
import type { FilterTab } from './data/lawwitData';
import { useAuth } from './contexts/AuthContext';

export default function App() {
  const { user } = useAuth();
  const [demoModalOpen, setDemoModalOpen] = useState(false);
  const [demoTopic, setDemoTopic] = useState('');
  const [loginModalOpen, setLoginModalOpen] = useState(false);
  const [accountModalOpen, setAccountModalOpen] = useState(false);
  const [resource, setResource] = useState<Resource | null>(null);
  const [submenuSelection, setSubmenuSelection] = useState<ActiveSubmenuSelection | null>(null);
  const [legalDoc, setLegalDoc] = useState<LegalDocKey | null>(null);
  const [moduleFilter, setModuleFilter] = useState<FilterTab>('Tümü');
  const [precedentPreset, setPrecedentPreset] = useState<{ query: string; nonce: number }>({
    query: '',
    nonce: 0,
  });

  const handleOpenDemo = (topic?: string) => {
    setDemoTopic(topic ?? 'Genel Ürün Demosu');
    setDemoModalOpen(true);
  };

  const handleSelectSubmenu = (selectedResource: Resource, item: MenuItem) => {
    setResource(null);
    setSubmenuSelection({ resource: selectedResource, item });
  };

  const handleSelectFeature = (item: MenuItem) => {
    if (item.moduleFilter) {
      setModuleFilter(item.moduleFilter);
    }
    setResource(null);
  };

  const handleExploreAllModules = () => {
    setModuleFilter('Tümü');
    setResource(null);
  };

  const handleJumpToPrecedentSearch = (preset?: string) => {
    setPrecedentPreset((prev) => ({
      query: preset ?? '',
      nonce: prev.nonce + 1,
    }));
    const el = document.getElementById('emsal');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleOpenMevzuatFromPage = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setResource('mevzuat');
  };

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Navbar
        onOpenDemo={handleOpenDemo}
        onOpenLogin={() => setLoginModalOpen(true)}
        onOpenAccount={() => setAccountModalOpen(true)}
        activeResource={resource}
        onOpenResource={setResource}
        onSelectSubmenu={handleSelectSubmenu}
        onSelectFeature={handleSelectFeature}
        onExploreAllModules={handleExploreAllModules}
      />

      <main>
        {/* Bölüm 1 (Ana Banner) + Bölüm 2 (Platform Tanıtımı) + Trust Strip */}
        <HeroSection onOpenDemo={handleOpenDemo} />
        {/* Bölüm 3 — Ana Ürünler */}
        <MainProductsSection onOpenMevzuat={handleOpenMevzuatFromPage} />
        {/* Bölüm 4 — Derin Analiz */}
        <DeepAnalysisSection />
        {/* Bölüm 5 — Güçlü Modüller */}
        <ModulesSection
          activeFilter={moduleFilter}
          onFilterChange={setModuleFilter}
        />
        {/* Bölüm 6 — Emsal Karar Arama */}
        <PrecedentSearchSection
          onOpenDemo={handleOpenDemo}
          presetQuery={precedentPreset.query}
          presetNonce={precedentPreset.nonce}
        />
        {/* Bölüm 7 (Dilekçe Şablonları) + Bölüm 8 (Yapay Zeka Sekreteri) */}
        <PetitionAndSecretarySection onOpenDemo={handleOpenDemo} />
        {/* Bölüm 9 (Büro Yönetimi) + Bölüm 10 (Kurumsal) + Bölüm 11 (Mobil Banner) */}
        <OfficeCorporateMobileSection onOpenDemo={handleOpenDemo} />
        {/* Bölüm 12 (Güvenlik) + Bölüm 13 (İstatistik) + Bölüm 14 (Yorumlar) + Bölüm 15 (Destek) */}
        <SecurityReviewsSupportSection onOpenDemo={handleOpenDemo} />
        {/* Bölüm 16 (Maliyet Karşılaştırma) + Bölüm 17 (Fiyatlandırma) */}
        <PricingSection onOpenDemo={handleOpenDemo} />
        {/* Bölüm 18 (SSS) + Bölüm 19 (Hızlı/Güvenilir/Kaynaklı) + Bölüm 20 (CTA) + Bölüm 21 (Footer) */}
        <FaqAndFooterSection
          onOpenDemo={handleOpenDemo}
          onOpenMevzuat={handleOpenMevzuatFromPage}
          onSelectRiskModule={() => setModuleFilter('Analiz')}
          onOpenLegalDoc={setLegalDoc}
        />
      </main>

      <SubmenuDetailModal
        selection={submenuSelection}
        onClose={() => setSubmenuSelection(null)}
        onSelectSibling={setSubmenuSelection}
        onOpenLogin={() => {
          if (user) {
            setAccountModalOpen(true);
          } else {
            setLoginModalOpen(true);
          }
        }}
        onOpenDemo={handleOpenDemo}
        onJumpToPrecedentSearch={handleJumpToPrecedentSearch}
      />

      <LegalInfoModal
        docKey={legalDoc}
        onClose={() => setLegalDoc(null)}
      />

      <DemoModal
        isOpen={demoModalOpen}
        initialTopic={demoTopic}
        onClose={() => setDemoModalOpen(false)}
      />

      <LoginModal
        isOpen={loginModalOpen}
        onClose={() => setLoginModalOpen(false)}
        onSwitchToDemo={() => handleOpenDemo('Yeni Hesap ve Demo Talebi')}
        onOpenAccount={() => setAccountModalOpen(true)}
      />

      <AccountModal
        isOpen={accountModalOpen}
        onClose={() => setAccountModalOpen(false)}
      />
    </div>
  );
}
