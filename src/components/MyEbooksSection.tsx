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
        <div className="ps2-panel ps2-panel-hover rounded-2xl p-6 sm:p-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6 transition-all">
          <div className="flex items-start gap-4">
            <div className="hidden sm:flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-cyan-400/35 bg-[#130D1E] text-cyan-300">
              <BookOpen className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
                My Ebooks &mdash; 6 books, $3 each
              </h2>
              <p className="mt-2 text-sm sm:text-base text-violet-200/85">
                Open the ebooks page to browse all 6 titles on Google Play.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onOpenEbooksPage}
            className="min-h-[48px] inline-flex items-center justify-center gap-2 rounded-xl bg-cyan-400 px-6 py-3 text-base font-bold text-[#090517] shadow-[0_0_24px_rgba(34,211,238,0.28)] hover:bg-cyan-300 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-200"
          >
            <span>See all 6 books</span>
            <ArrowRight className="w-4 h-4 shrink-0" />
          </button>
        </div>
      </div>
    </section>
  );
};
