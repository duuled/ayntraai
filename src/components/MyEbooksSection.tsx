/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { ArrowRight, BookOpen } from 'lucide-react';

interface MyEbooksSectionProps {
  onOpenEbooksPage: () => void;
}

export const MyEbooksSection: React.FC<MyEbooksSectionProps> = ({
  onOpenEbooksPage,
}) => {
  return (
    <section id="ebooks" className="px-4 py-10 sm:px-6 sm:py-16 scroll-mt-16">
      <div className="mx-auto max-w-5xl">
        <div className="ps2-panel ps2-panel-hover rounded-2xl p-6 sm:p-10 transition-all">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex items-start gap-4 max-w-2xl">
              <div className="hidden sm:flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-cyan-400/35 bg-[#130D1E] text-cyan-300">
                <BookOpen className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs font-semibold text-cyan-300 mb-1.5">
                  6 Books · $3 Each · Instant Google Play Download
                </p>
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
                  My Ebooks &mdash; 6 books, $3 each
                </h2>
                <p className="mt-2.5 text-sm sm:text-base text-violet-100/90 leading-relaxed">
                  Everything in the directory is free. If these tools helped you out, grab <span className="font-semibold text-white">BROKE AT 17</span> (the teen money playbook), any of my 4 psychological thrillers, or my Halloween coloring book for just $3.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={onOpenEbooksPage}
              className="min-h-[52px] inline-flex items-center justify-center gap-2 rounded-xl bg-cyan-400 px-6 py-3 text-base font-bold text-[#090517] shadow-[0_0_28px_rgba(34,211,238,0.35)] hover:bg-cyan-300 active:scale-[0.99] transition-all whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-200"
            >
              <span>Open All 6 Ebooks ($3)</span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
