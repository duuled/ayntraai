/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { BookOpen, ExternalLink } from 'lucide-react';

interface FooterProps {
  onOpenEbooksPage: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenEbooksPage }) => {
  return (
    <footer className="border-t border-cyan-400/20 bg-[#070312]/90 px-4 py-10 sm:px-6">
      <div className="mx-auto max-w-5xl flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1.5">
          <div className="text-base font-extrabold tracking-tight text-white">
            AYNTRA
          </div>
          <p className="text-sm text-violet-200/85 leading-relaxed">
            @officialourenzo for content and AI tools. @alobxyy for music.
          </p>
        </div>

        <nav
          aria-label="Social and ebooks links"
          className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-medium"
        >
          <button
            type="button"
            onClick={onOpenEbooksPage}
            className="min-h-[44px] inline-flex items-center gap-1.5 text-cyan-200 font-semibold hover:text-cyan-300 whitespace-nowrap cursor-pointer"
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>My Ebooks ($3)</span>
          </button>
          <a
            href="https://www.instagram.com/officialourenzo"
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[44px] inline-flex items-center gap-1 text-cyan-300 hover:text-cyan-200 whitespace-nowrap"
          >
            <span>@officialourenzo</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
          <a
            href="https://www.instagram.com/alobxyy"
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[44px] inline-flex items-center gap-1 text-cyan-300 hover:text-cyan-200 whitespace-nowrap"
          >
            <span>@alobxyy</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
          <a
            href="https://www.youtube.com/@mostliveunderground"
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[44px] inline-flex items-center gap-1 text-cyan-300 hover:text-cyan-200 whitespace-nowrap"
          >
            <span>YouTube</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
          <a
            href="https://linktr.ee/alobxy"
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[44px] inline-flex items-center gap-1 text-cyan-300 hover:text-cyan-200 whitespace-nowrap"
          >
            <span>Linktree</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </nav>
      </div>
    </footer>
  );
};
