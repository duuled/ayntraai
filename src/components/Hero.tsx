/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { ArrowDown, ArrowRight, ArrowUpRight, BookOpen } from 'lucide-react';

interface HeroProps {
  onGetFreeTools: () => void;
  onOpenEbooksPage: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  onGetFreeTools,
  onOpenEbooksPage,
}) => {
  return (
    <section className="relative px-4 pt-10 pb-12 sm:px-6 sm:pt-16 sm:pb-16">
      <div className="mx-auto max-w-5xl">
        <div className="ps2-panel rounded-2xl p-6 sm:p-12 md:p-14 text-center">
          <h1 className="text-5xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-white drop-shadow-[0_0_24px_rgba(34,211,238,0.28)]">
            AYNTRA
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-cyan-300 text-balance">
            Start Your Own Business
          </p>

          <p className="mx-auto mt-3 max-w-2xl text-lg sm:text-2xl font-medium text-violet-100 leading-relaxed text-balance">
            150 free AI tools, open models &amp; agents + 110 copy-paste templates. Free forever, no signup.
          </p>

          <p className="mx-auto mt-4 max-w-2xl text-sm sm:text-base text-violet-200/85 leading-relaxed">
            Stop paying monthly AI subscriptions just to get started. Use the exact $0 LM Studio + n8n stack below — or grab any of my 6 books for $3 to back the mission and level up your mindset.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center justify-center gap-3 sm:gap-4">
            <button
              type="button"
              onClick={onOpenEbooksPage}
              className="min-h-[48px] inline-flex items-center justify-center gap-2 rounded-xl bg-cyan-400 px-6 py-3 text-base font-bold text-[#090517] shadow-[0_0_26px_rgba(34,211,238,0.38)] hover:bg-cyan-300 active:scale-[0.99] transition-all whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-200"
            >
              <BookOpen className="w-4 h-4 shrink-0" />
              <span>Browse My 6 Ebooks ($3)</span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </button>

            <button
              type="button"
              onClick={onGetFreeTools}
              className="min-h-[48px] inline-flex items-center justify-center gap-2 rounded-xl border border-cyan-400/45 bg-[#130D1E]/90 px-6 py-3 text-base font-semibold text-cyan-200 hover:border-cyan-300 hover:bg-cyan-400/15 active:scale-[0.99] transition-all whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              <span>Get the free tools &amp; models</span>
              <ArrowDown className="w-4 h-4 shrink-0" />
            </button>

            <a
              href="https://www.instagram.com/officialourenzo"
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[48px] inline-flex items-center justify-center gap-2 rounded-xl border border-violet-400/35 bg-[#130D1E]/75 px-6 py-3 text-base font-semibold text-violet-100 hover:border-cyan-300 hover:text-cyan-200 active:scale-[0.99] transition-all whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              <span>Comment CHECKLIST on Instagram</span>
              <ArrowUpRight className="w-4 h-4 shrink-0" />
            </a>
          </div>

          <p className="mt-7 text-sm sm:text-base text-violet-200/85 leading-relaxed">
            Follow{' '}
            <a
              href="https://www.instagram.com/officialourenzo"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-cyan-300 underline decoration-cyan-400/40 underline-offset-4 hover:text-cyan-200"
            >
              @officialourenzo
            </a>{' '}
            for content and{' '}
            <a
              href="https://www.instagram.com/alobxyy"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-cyan-300 underline decoration-cyan-400/40 underline-offset-4 hover:text-cyan-200"
            >
              @alobxyy
            </a>{' '}
            for music.
          </p>
        </div>
      </div>
    </section>
  );
};
