/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Check, Copy } from 'lucide-react';
import type { BlueprintReport } from '../types/blueprint';

interface BlueprintReportSectionProps {
  report: BlueprintReport;
}

export const BlueprintReportSection: React.FC<BlueprintReportSectionProps> = ({
  report,
}) => {
  const [copiedScript, setCopiedScript] = useState(false);

  const handleCopyScript = async () => {
    try {
      await navigator.clipboard.writeText(report.hookOrPromptScript);
    } catch {
      const el = document.createElement('textarea');
      el.value = report.hookOrPromptScript;
      el.style.position = 'fixed';
      el.style.opacity = '0';
      document.body.appendChild(el);
      el.select();
      document.execCommand('copy');
      document.body.removeChild(el);
    }
    setCopiedScript(true);
    window.setTimeout(() => setCopiedScript(false), 2000);
  };

  return (
    <motion.section
      id="blueprint-report"
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      className="px-4 py-8 sm:px-6 sm:py-10 scroll-mt-16"
    >
      <div className="mx-auto max-w-5xl space-y-6">
        {/* Executive Report Header */}
        <div className="ayntra-card rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-2 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-zinc-400">
              <span className="text-[#CCFF00] font-semibold">EXECUTIVE BLUEPRINT READY</span>
              <span aria-hidden="true">·</span>
              <span>{report.nicheCategory}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
              {report.businessLabel}
            </h2>
            <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
              {report.summary}
            </p>
          </div>
          <div className="font-mono text-xs text-zinc-400 shrink-0 md:text-right">
            <div>80% Core Strategy</div>
            <div className="text-[#CCFF00] font-semibold">Unlocked Free</div>
          </div>
        </div>

        {/* Card 1 & Card 4 Row on Desktop */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {/* Card 1: Critical Bottleneck Diagnosis */}
          <article className="lg:col-span-2 ayntra-card rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="text-xs font-mono text-zinc-400 mb-2">
                01. DIAGNOSTIC AUDIT
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                Critical Bottleneck Diagnosis
              </h3>

              <ul className="mt-5 space-y-4">
                {report.bottlenecks.slice(0, 3).map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3.5">
                    <span className="mt-0.5 font-mono text-xs font-bold text-[#CCFF00] shrink-0">
                      0{idx + 1}
                    </span>
                    <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
                      {item}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </article>

          {/* Card 4: Projected Monthly Leverage */}
          <article className="ayntra-card rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="text-xs font-mono text-zinc-400 mb-2">
                04. IMPACT MODEL
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                Projected Monthly Leverage
              </h3>

              <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-3">
                <div className="rounded-xl bg-[#070709] border border-white/[0.08] p-4">
                  <div className="text-xs font-mono text-zinc-400">
                    Est. Hours Saved / Mo
                  </div>
                  <div className="mt-1 text-2xl sm:text-3xl font-extrabold font-mono tabular-nums text-[#CCFF00]">
                    {report.metrics.hoursSavedPerMonth}
                  </div>
                </div>

                <div className="rounded-xl bg-[#070709] border border-white/[0.08] p-4">
                  <div className="text-xs font-mono text-zinc-400">
                    Lead Capture Lift
                  </div>
                  <div className="mt-1 text-2xl sm:text-3xl font-extrabold font-mono tabular-nums text-white">
                    {report.metrics.leadCaptureLift}
                  </div>
                </div>

                <div className="rounded-xl bg-[#070709] border border-white/[0.08] p-4">
                  <div className="text-xs font-mono text-zinc-400">
                    Setup Time
                  </div>
                  <div className="mt-1 text-2xl sm:text-3xl font-extrabold font-mono tabular-nums text-white">
                    {report.metrics.setupTime}
                  </div>
                </div>
              </div>
            </div>
          </article>
        </div>

        {/* Card 2: Custom 3-Stage Reciprocation Funnel */}
        <article className="ayntra-card rounded-2xl p-6 sm:p-8">
          <div className="text-xs font-mono text-zinc-400 mb-2">
            02. ARCHITECTURE
          </div>
          <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
            Custom 3-Stage Reciprocation Funnel
          </h3>

          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4 items-stretch">
            {report.funnelStages.slice(0, 3).map((stage, idx) => (
              <div
                key={stage.step}
                className="relative rounded-xl bg-[#070709] border border-white/[0.08] p-5 flex flex-col justify-between gap-4"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-xs font-mono font-bold text-[#CCFF00]">
                      {stage.step}
                    </span>
                    {idx < 2 && (
                      <ArrowRight
                        aria-hidden="true"
                        className="hidden md:block w-4 h-4 text-zinc-600"
                      />
                    )}
                  </div>
                  <h4 className="text-base sm:text-lg font-bold text-white">
                    {stage.title}
                  </h4>
                  <p className="mt-2 text-sm text-zinc-400 leading-relaxed">
                    {stage.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-white/[0.06] text-xs font-mono tabular-nums text-zinc-300">
                  Target: <span className="text-[#CCFF00] font-semibold">{stage.metric}</span>
                </div>
              </div>
            ))}
          </div>
        </article>

        {/* Card 3: Ready-to-Deploy Hook & System Prompt */}
        <article className="ayntra-card rounded-2xl p-6 sm:p-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5">
            <div>
              <div className="text-xs font-mono text-zinc-400 mb-1.5">
                03. READY-TO-DEPLOY ASSET
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                {report.hookTitle || 'Ready-to-Deploy Hook & System Prompt'}
              </h3>
            </div>

            <button
              type="button"
              onClick={handleCopyScript}
              className={`min-h-[44px] inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2 text-sm font-bold transition-all whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#CCFF00] ${
                copiedScript
                  ? 'bg-[#CCFF00] text-[#070709]'
                  : 'bg-[#070709] text-white border border-white/[0.14] hover:border-[#CCFF00] hover:text-[#CCFF00]'
              }`}
            >
              {copiedScript ? (
                <>
                  <Check className="w-4 h-4 shrink-0" />
                  <span>Copied ✓</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 shrink-0" />
                  <span>Copy Script</span>
                </>
              )}
            </button>
          </div>

          <pre className="rounded-xl bg-[#070709] border border-white/[0.08] p-4 sm:p-5 text-xs sm:text-sm font-mono text-zinc-200 leading-relaxed whitespace-pre-wrap break-words overflow-x-auto">
            {report.hookOrPromptScript}
          </pre>
        </article>
      </div>
    </motion.section>
  );
};
