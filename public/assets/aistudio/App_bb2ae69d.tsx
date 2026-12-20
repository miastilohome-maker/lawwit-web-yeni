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
import type { Resource } from './components/ResourceDialog';

export default function App() {
  const [demoModalOpen, setDemoModalOpen] = useState(false);
  const [demoTopic, setDemoTopic] = useState('');
  const [loginModalOpen, setLoginModalOpen] = useState(false);
  const [resource, setResource] = useState<Resource | null>(null);

  const handleOpenDemo = (topic?: string) => {
    setDemoTopic(topic ?? 'Genel Ürün Demosu');
    setDemoModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Navbar
        onOpenDemo={handleOpenDemo}
        onOpenLogin={() => setLoginModalOpen(true)}
        activeResource={resource}
        onOpenResource={setResource}
      />

      <main>
        {/* Bölüm 1 (Ana Banner) + Bölüm 2 (Platform Tanıtımı) + Trust Strip */}
        <HeroSection onOpenDemo={handleOpenDemo} />
        {/* Bölüm 3 — Ana Ürünler */}
        <MainProductsSection onOpenMevzuat={() => setResource("mevzuat")} />
        {/* Bölüm 4 — Derin Analiz */}
        <DeepAnalysisSection />
        {/* Bölüm 5 — Güçlü Modüller */}
        <ModulesSection />
        {/* Bölüm 6 — Emsal Karar Arama */}
        <PrecedentSearchSection onOpenDemo={handleOpenDemo} />
        {/* Bölüm 7 (Dilekçe Şablonları) + Bölüm 8 (Yapay Zeka Sekreteri) */}
        <PetitionAndSecretarySection onOpenDemo={handleOpenDemo} />
        {/* Bölüm 9 (Büro Yönetimi) + Bölüm 10 (Kurumsal) + Bölüm 11 (Mobil Banner) */}
        <OfficeCorporateMobileSection onOpenDemo={handleOpenDemo} />
        {/* Bölüm 12 (Güvenlik) + Bölüm 13 (İstatistik) + Bölüm 14 (Yorumlar) + Bölüm 15 (Destek) */}
        <SecurityReviewsSupportSection onOpenDemo={handleOpenDemo} />
        {/* Bölüm 16 (Maliyet Karşılaştırma) + Bölüm 17 (Fiyatlandırma) */}
        <PricingSection onOpenDemo={handleOpenDemo} />
        {/* Bölüm 18 (SSS) + Bölüm 19 (Hızlı/Güvenilir/Kaynaklı) + Bölüm 20 (CTA) + Bölüm 21 (Footer) */}
        <FaqAndFooterSection onOpenDemo={handleOpenDemo} />
      </main>

      <DemoModal
        isOpen={demoModalOpen}
        initialTopic={demoTopic}
        onClose={() => setDemoModalOpen(false)}
      />

      <LoginModal
        isOpen={loginModalOpen}
        onClose={() => setLoginModalOpen(false)}
        onSwitchToDemo={() => handleOpenDemo('Yeni Hesap ve Demo Talebi')}
      />
    </div>
  );
}
