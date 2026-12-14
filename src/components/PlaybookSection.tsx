/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { ArrowRight, ArrowUpRight, BookOpen } from 'lucide-react';

interface PlaybookSectionProps {
  onOpenEbooksPage: () => void;
}

export const PlaybookSection: React.FC<PlaybookSectionProps> = ({
  onOpenEbooksPage,
}) => {
  return (
    <section id="playbook" className="px-4 py-10 sm:px-6 sm:py-14 scroll-mt-16">
      <div className="mx-auto max-w-5xl">
        <div className="ps2-panel rounded-2xl p-6 sm:p-10 flex flex-col gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-cyan-300 mb-2">
              Free Playbook &amp; Comment-to-DM Stack
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white text-balance">
              The free Ayntra starter playbook.
            </h2>
            <p className="mt-3 text-base sm:text-lg text-violet-100/90 leading-relaxed">
              The $0 stack to build your first AI agent — no code. Stop paying $200/month in software before landing your first client.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3">
            <a
              href="https://www.instagram.com/officialourenzo"
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[48px] inline-flex items-center justify-center gap-2 rounded-xl bg-cyan-400 px-5 py-3 text-sm sm:text-base font-bold text-[#090517] shadow-[0_0_24px_rgba(34,211,238,0.28)] hover:bg-cyan-300 transition-colors text-center shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-200"
            >
              <span>Comment CHECKLIST on @officialourenzo and I&apos;ll DM it to you</span>
              <ArrowUpRight className="w-4 h-4 shrink-0" />
            </a>

            <button
              type="button"
              onClick={onOpenEbooksPage}
              className="min-h-[48px] inline-flex items-center justify-center gap-2 rounded-xl border border-cyan-400/40 bg-[#130D1E] px-5 py-3 text-sm sm:text-base font-semibold text-cyan-200 hover:bg-cyan-400/15 hover:border-cyan-300 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              <BookOpen className="w-4 h-4 shrink-0" />
              <span>Grab BROKE AT 17 ($3)</span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
