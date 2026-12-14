/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { ArrowUpRight } from 'lucide-react';

export const OfferSection: React.FC = () => {
  return (
    <section id="offer" className="px-4 py-10 sm:px-6 sm:py-14 scroll-mt-16">
      <div className="mx-auto max-w-5xl">
        <div className="ps2-panel rounded-2xl p-6 sm:p-10">
          <p className="text-xs font-semibold text-cyan-300 mb-2">
            Missed-Call AI Agent
          </p>

          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white text-balance">
            Your business misses calls. This answers them.
          </h2>

          <div className="mt-5 space-y-3 text-base sm:text-lg text-violet-100/90 leading-relaxed max-w-3xl">
            <p>
              Every unanswered ring at a med spa or local business is a customer calling the next spot on Google. Our AI agent answers missed calls, handles questions, and books the appointment straight to the calendar like a real front desk.
            </p>
            <p className="text-cyan-200 font-medium">
              Comment DEMO on @officialourenzo and test it live on a real phone number before paying a dime.
            </p>
            <p className="font-mono text-sm sm:text-base text-violet-200/90 pt-1">
              $250 one-time setup, then about $10/month in call minutes paid directly by the business.
            </p>
          </div>

          <div className="mt-7">
            <a
              href="https://www.instagram.com/officialourenzo"
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[48px] inline-flex items-center justify-center gap-2 rounded-xl bg-cyan-400 px-6 py-3 text-base font-bold text-[#090517] shadow-[0_0_24px_rgba(34,211,238,0.28)] hover:bg-cyan-300 transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-200"
            >
              <span>Comment DEMO on @officialourenzo</span>
              <ArrowUpRight className="w-4 h-4 shrink-0" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
