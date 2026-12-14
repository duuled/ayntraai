/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, Check, Loader2, Terminal } from 'lucide-react';

export interface NichePreset {
  label: string;
  sampleInput: string;
}

const NICHE_PRESETS: NichePreset[] = [
  {
    label: 'Creator & Content Funnel',
    sampleInput: '@officialourenzo — short-form AI & creator Reels funnel driving views into DM offers',
  },
  {
    label: 'Local Service Business',
    sampleInput: 'Luminary Med Spa (luminarymedspa.com) — missing 35% of inbound calls and slow SMS booking',
  },
  {
    label: 'E-Commerce / Digital Product',
    sampleInput: 'kinetixgear.shop — fitness accessories store struggling with 68% abandoned checkouts',
  },
  {
    label: 'B2B Agency / SaaS',
    sampleInput: 'verveops.io — B2B rev-ops agency relying on cold outreach with low reply rates',
  },
];

const EXECUTION_STEPS = [
  '[1/3] Auditing niche bottlenecks & traffic leaks...',
  '[2/3] Mapping 3-stage AI conversion funnel...',
  '[3/3] Compiling custom scripts & leverage report...',
];

interface HeroProps {
  inputValue: string;
  onInputChange: (val: string) => void;
  onSubmit: (overrideInput?: string) => void;
  isGenerating: boolean;
  terminalStep: number;
}

export const Hero: React.FC<HeroProps> = ({
  inputValue,
  onInputChange,
  onSubmit,
  isGenerating,
  terminalStep,
}) => {
  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim() || isGenerating) return;
    onSubmit();
  };

  return (
    <section id="top" className="relative px-4 pt-12 pb-12 sm:px-6 sm:pt-20 sm:pb-16">
      <div className="mx-auto max-w-4xl text-center">
        {/* Top Kicker */}
        <div className="inline-flex items-center gap-2 text-[11px] sm:text-xs font-mono tracking-wider text-[#CCFF00] mb-6">
          <span>FREE CUSTOM AI GROWTH BLUEPRINT • NO SIGNUP REQUIRED</span>
        </div>

        {/* Headline */}
        <h1 className="mx-auto max-w-4xl text-3xl sm:text-5xl md:text-[54px] font-extrabold tracking-tight text-white leading-[1.12] text-balance">
          Get a Custom AI Funnel &amp; Automation Blueprint Built for Your Exact Business in 15 Seconds—Free.
        </h1>

        {/* Subheadline */}
        <p className="mx-auto mt-5 max-w-2xl text-base sm:text-lg text-zinc-400 leading-relaxed text-balance">
          Drop your website URL, @handle, or niche below. Our system diagnoses where you’re leaking leads and builds a tailored, copy-pasteable execution plan upfront—before we ever ask for your email.
        </p>

        {/* 1-Input Command Bar */}
        <form onSubmit={handleFormSubmit} className="mx-auto mt-9 max-w-3xl">
          <div className="ayntra-card rounded-2xl p-2 sm:p-2.5 flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 focus-within:border-[#CCFF00]/60 transition-colors shadow-[0_24px_60px_rgba(0,0,0,0.65)]">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => onInputChange(e.target.value)}
              placeholder="Enter your website, @handle, or describe your business..."
              aria-label="Enter your website URL, social handle, or business description"
              disabled={isGenerating}
              className="flex-1 min-h-[52px] bg-transparent px-4 py-3 text-base text-white placeholder:text-zinc-500 focus:outline-none disabled:opacity-60"
            />
            <button
              type="submit"
              disabled={isGenerating || !inputValue.trim()}
              className="min-h-[52px] inline-flex items-center justify-center gap-2 rounded-xl bg-[#CCFF00] px-6 py-3 text-base font-bold text-[#070709] hover:brightness-95 active:scale-[0.99] transition-all whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              {isGenerating ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin shrink-0" />
                  <span>Building Blueprint...</span>
                </>
              ) : (
                <>
                  <span>Build My Free Blueprint</span>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </>
              )}
            </button>
          </div>
        </form>

        {/* 4 One-Click Niche Presets */}
        <div
          role="group"
          aria-label="One-click business presets"
          className="mx-auto mt-4 flex max-w-3xl flex-wrap items-center justify-center gap-2"
        >
          {NICHE_PRESETS.map((preset) => {
            const isSelected = inputValue === preset.sampleInput;
            return (
              <button
                key={preset.label}
                type="button"
                disabled={isGenerating}
                onClick={() => onInputChange(preset.sampleInput)}
                className={`min-h-[38px] px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-all whitespace-nowrap cursor-pointer border disabled:opacity-50 ${
                  isSelected
                    ? 'bg-[#CCFF00]/15 border-[#CCFF00] text-[#CCFF00]'
                    : 'bg-[#0E0E13] border-white/[0.08] text-zinc-300 hover:border-white/25 hover:text-white'
                }`}
              >
                {preset.label}
              </button>
            );
          })}
        </div>

        {/* 3-Stage Live Execution Terminal */}
        <AnimatePresence>
          {isGenerating && (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="mx-auto mt-8 max-w-2xl ayntra-card rounded-2xl p-5 sm:p-6 text-left"
            >
              <div className="flex items-center gap-2 text-xs font-mono text-zinc-400 pb-3 mb-3 border-b border-white/[0.08]">
                <Terminal className="w-4 h-4 text-[#CCFF00]" />
                <span>AYNTRA DIAGNOSTIC ENGINE</span>
              </div>

              <div className="space-y-3 font-mono text-xs sm:text-sm">
                {EXECUTION_STEPS.map((label, idx) => {
                  const stepNumber = idx + 1;
                  const isDone = terminalStep > stepNumber;
                  const isActive = terminalStep === stepNumber;
                  return (
                    <div
                      key={label}
                      className={`flex items-center gap-3 transition-opacity duration-200 ${
                        isDone
                          ? 'text-zinc-300'
                          : isActive
                          ? 'text-[#CCFF00]'
                          : 'text-zinc-600'
                      }`}
                    >
                      <span className="w-4 h-4 flex items-center justify-center shrink-0">
                        {isDone ? (
                          <Check className="w-4 h-4 text-[#CCFF00]" />
                        ) : isActive ? (
                          <Loader2 className="w-3.5 h-3.5 animate-spin text-[#CCFF00]" />
                        ) : (
                          <span className="h-1.5 w-1.5 rounded-full bg-zinc-700" />
                        )}
                      </span>
                      <span>{label}</span>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};
