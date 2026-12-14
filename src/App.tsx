/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { QuantumBackground } from './components/QuantumBackground';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { RecommendedModelsSection } from './components/RecommendedModelsSection';
import { DirectorySection } from './components/DirectorySection';
import { TemplatesSection } from './components/TemplatesSection';
import { PlaybookSection } from './components/PlaybookSection';
import { OfferSection } from './components/OfferSection';
import { MusicSection } from './components/MusicSection';
import { GtaSection } from './components/GtaSection';
import { BrandsSection } from './components/BrandsSection';
import { MyEbooksSection } from './components/MyEbooksSection';
import { EbooksPage } from './components/EbooksPage';
import { Footer } from './components/Footer';

export default function App() {
  const [currentPage, setCurrentPage] = useState<'hub' | 'ebooks'>('hub');

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleNavigateHub = (sectionId?: string) => {
    setCurrentPage('hub');
    if (sectionId) {
      setTimeout(() => scrollToSection(sectionId), 50);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleNavigateEbooks = () => {
    setCurrentPage('ebooks');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#090517] text-violet-50 font-sans selection:bg-cyan-400 selection:text-[#090517]">
      <QuantumBackground />

      <div className="relative z-10 flex min-h-screen flex-col">
        <Navbar
          currentPage={currentPage}
          onNavigateHub={handleNavigateHub}
          onNavigateEbooks={handleNavigateEbooks}
        />

        <main className="flex-1">
          {currentPage === 'ebooks' ? (
            <EbooksPage onBack={() => handleNavigateHub()} />
          ) : (
            <>
              {/* 1. HERO */}
              <Hero
                onGetFreeTools={() => scrollToSection('recommended')}
                onOpenEbooksPage={handleNavigateEbooks}
              />

              {/* 2. RECOMMENDED AI MODELS & $0 AUTOMATION STACK */}
              <RecommendedModelsSection onOpenEbooksPage={handleNavigateEbooks} />

              {/* 3. FREE AI TOOLS, AGENTS & OPEN MODELS DIRECTORY */}
              <DirectorySection />

              {/* 4. COPY-PASTE TEMPLATES */}
              <TemplatesSection />

              {/* 5. FREE PLAYBOOK / CHECKLIST */}
              <PlaybookSection onOpenEbooksPage={handleNavigateEbooks} />

              {/* 6. THE OFFER — MISSED-CALL AI AGENT */}
              <OfferSection />

              {/* 7. MY MUSIC */}
              <MusicSection />

              {/* 8. GTA 6 VIDEOS */}
              <GtaSection />

              {/* 9. MY BRANDS & WEBSITES */}
              <BrandsSection />

              {/* 10. MY EBOOKS */}
              <MyEbooksSection onOpenEbooksPage={handleNavigateEbooks} />
            </>
          )}
        </main>

        {/* 11. FOOTER */}
        <Footer onOpenEbooksPage={handleNavigateEbooks} />
      </div>
    </div>
  );
}
