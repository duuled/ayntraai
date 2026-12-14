/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const PILLARS = [
  {
    number: '01',
    title: 'Proof Before Pitch',
    body: 'Most consultants lock basic advice behind a 30-minute discovery call. We hand you 80% of your custom automation strategy upfront for free so the execution proves itself first.',
  },
  {
    number: '02',
    title: 'Built for Your Exact Niche',
    body: 'Generic checklists break because every funnel leaks in a different spot. Our system maps your exact handle, offer, or website bottlenecks before generating a single prompt.',
  },
  {
    number: '03',
    title: 'Zero Generic Fluff',
    body: 'No vague theory. You walk away with specific diagnostic leaks, a mapped 3-stage funnel, copy-paste scripts, and plug-and-play workflow logic you can deploy today.',
  },
];

const FAQS = [
  {
    question: 'How fast can I set up this AI funnel blueprint?',
    answer:
      'Most users implement the social hook, instant value delivery trigger, and 5-day follow-up cadence in 45 to 60 minutes using n8n, Make, or standard DM automation tools.',
  },
  {
    question: 'Do I need coding or technical experience?',
    answer:
      'No. Every node step, system prompt, and follow-up message in your report is written for copy-and-paste deployment without writing custom code.',
  },
  {
    question: 'How does Ayntra help if I want a custom system built for me?',
    answer:
      'The free blueprint and downloadable .MD kit give you everything to build in-house. When you want Ayntra to engineer, test, and maintain a done-for-you AI voice, SMS, or n8n pipeline, reply directly to your kit email or DM "AYNTRA" on Instagram.',
  },
];

export const TrustAndFaqSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleIndex = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <section className="px-4 py-14 sm:px-6 sm:py-20 border-t border-white/[0.08]">
      <div className="mx-auto max-w-5xl space-y-16">
        {/* 3-Column Why We Give This Away Free */}
        <div>
          <div className="max-w-2xl mb-8">
            <div className="text-xs font-mono text-[#CCFF00] mb-2">
              THE LAW OF RECIPROCATION
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
              Why We Give This Away Free
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {PILLARS.map((pillar) => (
              <article
                key={pillar.number}
                className="ayntra-card rounded-2xl p-6 flex flex-col gap-3"
              >
                <div className="font-mono text-xs font-bold text-[#CCFF00]">
                  {pillar.number}.
                </div>
                <h3 className="text-lg font-bold text-white tracking-tight">
                  {pillar.title}
                </h3>
                <p className="text-sm text-zinc-400 leading-relaxed">
                  {pillar.body}
                </p>
              </article>
            ))}
          </div>
        </div>

        {/* 3-Question Interactive Accordion FAQ */}
        <div className="max-w-3xl">
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white mb-6">
            Common Questions
          </h2>

          <div className="space-y-3">
            {FAQS.map((faq, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={faq.question}
                  className="ayntra-card rounded-2xl overflow-hidden"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => toggleIndex(idx)}
                    className="min-h-[56px] w-full px-5 sm:px-6 py-4 flex items-center justify-between gap-4 text-left cursor-pointer hover:bg-white/[0.02] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#CCFF00]"
                  >
                    <span className="text-base font-semibold text-white">
                      {faq.question}
                    </span>
                    <ChevronDown
                      aria-hidden="true"
                      className={`w-4 h-4 text-[#CCFF00] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="px-5 sm:px-6 pb-5 text-sm sm:text-base text-zinc-400 leading-relaxed border-t border-white/[0.06] pt-4">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
