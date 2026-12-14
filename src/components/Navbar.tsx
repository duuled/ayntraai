/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { BookOpen, Menu, X } from 'lucide-react';

interface NavbarProps {
  currentPage: 'hub' | 'ebooks';
  onNavigateHub: (sectionId?: string) => void;
  onNavigateEbooks: () => void;
}

const NAV_LINKS = [
  { label: 'Models', sectionId: 'recommended' },
  { label: 'Directory', sectionId: 'directory' },
  { label: 'Templates', sectionId: 'templates' },
  { label: 'Playbook', sectionId: 'playbook' },
  { label: 'Missed-Call AI', sectionId: 'offer' },
];

export const Navbar: React.FC<NavbarProps> = ({
  currentPage,
  onNavigateHub,
  onNavigateEbooks,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (sectionId: string) => {
    setMobileOpen(false);
    onNavigateHub(sectionId);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-cyan-400/20 bg-[#090517]/88 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6">
        {/* Zone 1: Single text wordmark */}
        <button
          type="button"
          onClick={() => {
            setMobileOpen(false);
            onNavigateHub();
          }}
          className="text-lg font-extrabold tracking-tight text-white whitespace-nowrap shrink-0 hover:text-cyan-300 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded"
        >
          AYNTRA
        </button>

        {/* Zone 2: Single-line nav links (desktop) */}
        <nav aria-label="Primary" className="hidden md:flex items-center gap-6 text-sm font-medium text-violet-200/85">
          {NAV_LINKS.map((item) => (
            <button
              key={item.sectionId}
              type="button"
              onClick={() => handleLinkClick(item.sectionId)}
              className="whitespace-nowrap shrink-0 hover:text-cyan-300 hover:underline underline-offset-4 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded py-1"
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Zone 3: 1 primary action + mobile menu button */}
        <div className="flex items-center gap-2 shrink-0">
          {currentPage === 'ebooks' ? (
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onNavigateHub();
              }}
              className="min-h-[40px] px-4 py-2 text-xs sm:text-sm font-bold text-[#090517] bg-cyan-400 rounded-lg hover:bg-cyan-300 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-200"
            >
              Back to Ayntra
            </button>
          ) : (
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onNavigateEbooks();
              }}
              className="min-h-[40px] inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-bold text-[#090517] bg-cyan-400 rounded-lg shadow-[0_0_16px_rgba(34,211,238,0.3)] hover:bg-cyan-300 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-200"
            >
              <BookOpen className="w-3.5 h-3.5 shrink-0" />
              <span>My Ebooks ($3)</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="md:hidden min-h-[44px] min-w-[44px] flex items-center justify-center text-violet-100 hover:text-cyan-300 rounded-lg border border-cyan-400/20 bg-[#130D1E]/80 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-cyan-400/20 bg-[#090517]/95 backdrop-blur-md px-4 py-3">
          <nav aria-label="Mobile" className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <button
                key={item.sectionId}
                type="button"
                onClick={() => handleLinkClick(item.sectionId)}
                className="min-h-[44px] w-full text-left px-3 py-2 text-base font-medium text-violet-100 hover:text-cyan-300 hover:bg-cyan-400/10 rounded-lg transition-colors cursor-pointer"
              >
                {item.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                handleLinkClick('brands');
              }}
              className="min-h-[44px] w-full text-left px-3 py-2 text-base font-medium text-violet-100 hover:text-cyan-300 hover:bg-cyan-400/10 rounded-lg transition-colors cursor-pointer"
            >
              Brands &amp; Media
            </button>
          </nav>
        </div>
      )}
    </header>
  );
};
