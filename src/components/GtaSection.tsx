/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { ArrowUpRight, Play } from 'lucide-react';

export const GtaSection: React.FC = () => {
  return (
    <section id="gta6" className="px-4 py-10 sm:px-6 sm:py-14 scroll-mt-16">
      <div className="mx-auto max-w-5xl">
        <div className="ps2-panel rounded-2xl p-6 sm:p-10">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 text-xs font-semibold text-cyan-300 mb-2">
              <Play className="w-4 h-4" />
              <span>GTA 6 Videos &amp; Content</span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white text-balance">
              104 GTA 6 videos and counting.
            </h2>

            <p className="mt-3 text-base sm:text-lg text-violet-100/90 leading-relaxed">
              gameplay, escapes, funny NPC moments — new clips every week.
            </p>
          </div>

          <div className="mt-6 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3">
            <a
              href="https://www.youtube.com/@mostliveunderground"
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[48px] inline-flex items-center justify-center gap-2 rounded-xl bg-cyan-400 px-6 py-3 text-base font-bold text-[#090517] shadow-[0_0_24px_rgba(34,211,238,0.28)] hover:bg-cyan-300 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-200"
            >
              <span>Watch on YouTube @mostliveunderground</span>
              <ArrowUpRight className="w-4 h-4 shrink-0" />
            </a>

            <a
              href="https://www.instagram.com/officialourenzo"
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[48px] inline-flex items-center justify-center gap-2 rounded-xl border border-cyan-400/40 bg-[#130D1E] px-6 py-3 text-base font-semibold text-cyan-200 hover:bg-cyan-400/15 hover:border-cyan-300 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              <span>Follow @officialourenzo</span>
              <ArrowUpRight className="w-4 h-4 shrink-0" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
