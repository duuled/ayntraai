/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Check, Copy, Download, LockOpen, Workflow } from 'lucide-react';
import type { BlueprintReport } from '../types/blueprint';

interface ReciprocationGateProps {
  report: BlueprintReport;
  isUnlocked: boolean;
  unlockedEmail: string;
  socialDmUrl: string;
  onUnlock: (email: string) => void;
  onDownloadMarkdown: () => void;
}

export const ReciprocationGate: React.FC<ReciprocationGateProps> = ({
  report,
  isUnlocked,
  unlockedEmail,
  socialDmUrl,
  onUnlock,
  onDownloadMarkdown,
}) => {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const el = document.createElement('textarea');
      el.value = text;
      el.style.position = 'fixed';
      el.style.opacity = '0';
      document.body.appendChild(el);
      el.select();
      document.execCommand('copy');
      document.body.removeChild(el);
    }
    setCopiedId(id);
    window.setTimeout(() => {
      setCopiedId((current) => (current === id ? null : current));
    }, 1800);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
    if (!isValidEmail) {
      setError('Please enter a valid email address to unlock your kit.');
      return;
    }
    setError('');
    onUnlock(trimmed);
  };

  return (
    <section className="px-4 py-6 sm:px-6 sm:py-10">
      <div className="mx-auto max-w-5xl">
        {!isUnlocked ? (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="rounded-2xl bg-[#0E0E13] border border-[#CCFF00]/40 p-6 sm:p-10 shadow-[0_0_50px_rgba(204,255,0,0.06)]"
          >
            <div className="max-w-3xl">
              <div className="text-xs font-mono font-bold text-[#CCFF00] mb-2">
                REMAINING 20% EXECUTION KIT
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white text-balance">
                Unlock the Remaining 20% + Full Execution Kit
              </h3>
              <p className="mt-3 text-base sm:text-lg text-zinc-300 leading-relaxed">
                You already have the core strategy above—for free. Want the exact automation workflow, follow-up scripts, and downloadable executive file so you can deploy this today?
              </p>

              <ul className="mt-6 space-y-2.5 text-sm sm:text-base text-zinc-200">
                <li className="flex items-center gap-2.5">
                  <span className="text-[#CCFF00] font-bold">✓</span>
                  <span>Plug-and-Play n8n / Make Automation Logic</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="text-[#CCFF00] font-bold">✓</span>
                  <span>5-Day High-Converting DM &amp; Email Follow-Up Sequence</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="text-[#CCFF00] font-bold">✓</span>
                  <span>Instant .MD Executive Blueprint File Download</span>
                </li>
              </ul>

              <form onSubmit={handleSubmit} className="mt-8 space-y-3">
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (error) setError('');
                    }}
                    placeholder="Enter your best email to unlock & download..."
                    aria-label="Email address to unlock full execution kit"
                    className="flex-1 min-h-[52px] rounded-xl bg-[#070709] border border-white/[0.14] px-4 py-3 text-base text-white placeholder:text-zinc-500 focus:border-[#CCFF00] focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="min-h-[52px] inline-flex items-center justify-center gap-2 rounded-xl bg-[#CCFF00] px-6 py-3 text-base font-bold text-[#070709] hover:brightness-95 active:scale-[0.99] transition-all whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  >
                    <span>Unlock &amp; Download Full Kit (Free)</span>
                    <ArrowRight className="w-4 h-4 shrink-0" />
                  </button>
                </div>

                {error && (
                  <p className="text-sm text-rose-400 font-medium">{error}</p>
                )}
              </form>

              <div className="mt-5">
                <a
                  href={socialDmUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm text-zinc-400 hover:text-[#CCFF00] underline underline-offset-4 transition-colors"
                >
                  <span>Prefer social? DM &lsquo;AYNTRA&rsquo; on Instagram for instant access</span>
                </a>
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="space-y-6"
          >
            {/* Confirmation Banner */}
            <div className="rounded-2xl bg-[#0E0E13] border border-[#CCFF00]/45 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-start gap-3">
                <LockOpen className="w-5 h-5 text-[#CCFF00] mt-0.5 shrink-0" />
                <div>
                  <div className="text-base font-bold text-white">
                    Full Execution Kit Unlocked for {unlockedEmail}
                  </div>
                  <p className="text-sm text-zinc-400 mt-0.5">
                    Your file <span className="font-mono text-zinc-200">Ayntra-Custom-AI-Blueprint.md</span> has been downloaded.
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={onDownloadMarkdown}
                className="min-h-[44px] inline-flex items-center justify-center gap-2 rounded-xl bg-[#CCFF00] px-4 py-2 text-sm font-bold text-[#070709] hover:brightness-95 transition-all whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Download className="w-4 h-4 shrink-0" />
                <span>Download .MD Again</span>
              </button>
            </div>

            {/* Bonus 1: Plug-and-Play n8n / Make Automation Workflow */}
            <article className="ayntra-card rounded-2xl p-6 sm:p-8 space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2 text-xs font-mono text-[#CCFF00] mb-1.5">
                    <Workflow className="w-4 h-4" />
                    <span>BONUS MODULE 01 · {report.automationWorkflow.platform}</span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                    Plug-and-Play Automation Workflow
                  </h3>
                </div>
              </div>

              <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
                {report.automationWorkflow.overview}
              </p>

              <div className="space-y-2.5">
                {report.automationWorkflow.steps.map((step, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl bg-[#070709] border border-white/[0.08] p-4 flex items-start gap-3"
                  >
                    <span className="font-mono text-xs font-bold text-[#CCFF00] mt-0.5 shrink-0">
                      NODE 0{idx + 1}
                    </span>
                    <span className="text-sm text-zinc-200 leading-relaxed">
                      {step}
                    </span>
                  </div>
                ))}
              </div>

              <div className="pt-2">
                <div className="flex items-center justify-between gap-3 mb-2">
                  <span className="text-xs font-mono text-zinc-400">
                    AUTOMATION NODE SYSTEM PROMPT
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      handleCopy('workflow-prompt', report.automationWorkflow.systemPromptSnippet)
                    }
                    className={`min-h-[38px] inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
                      copiedId === 'workflow-prompt'
                        ? 'bg-[#CCFF00] text-[#070709]'
                        : 'bg-[#070709] text-zinc-200 border border-white/[0.12] hover:border-[#CCFF00]'
                    }`}
                  >
                    {copiedId === 'workflow-prompt' ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        <span>Copied ✓</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy Prompt</span>
                      </>
                    )}
                  </button>
                </div>

                <pre className="rounded-xl bg-[#070709] border border-white/[0.08] p-4 text-xs sm:text-sm font-mono text-zinc-200 whitespace-pre-wrap break-words">
                  {report.automationWorkflow.systemPromptSnippet}
                </pre>
              </div>
            </article>

            {/* Bonus 2: 5-Day Follow-Up Sequence */}
            <article className="ayntra-card rounded-2xl p-6 sm:p-8 space-y-5">
              <div>
                <div className="text-xs font-mono text-[#CCFF00] mb-1.5">
                  BONUS MODULE 02 · CONVERSION CADENCE
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                  5-Day High-Converting DM &amp; Email Follow-Up Sequence
                </h3>
              </div>

              <div className="grid grid-cols-1 gap-4">
                {report.followUpSequence.map((item, idx) => {
                  const itemId = `followup-${idx}`;
                  const isCopied = copiedId === itemId;
                  return (
                    <div
                      key={item.day}
                      className="rounded-xl bg-[#070709] border border-white/[0.08] p-5 flex flex-col gap-3"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
                          <span className="font-bold text-[#CCFF00]">{item.day}</span>
                          <span aria-hidden="true" className="text-zinc-600">·</span>
                          <span className="text-zinc-300">{item.channel}</span>
                          <span aria-hidden="true" className="text-zinc-600">·</span>
                          <span className="text-zinc-400">{item.subjectOrTrigger}</span>
                        </div>

                        <button
                          type="button"
                          onClick={() => handleCopy(itemId, item.message)}
                          className={`min-h-[38px] inline-flex items-center justify-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                            isCopied
                              ? 'bg-[#CCFF00] text-[#070709]'
                              : 'bg-[#0E0E13] text-zinc-200 border border-white/[0.12] hover:border-[#CCFF00]'
                          }`}
                        >
                          {isCopied ? (
                            <>
                              <Check className="w-3.5 h-3.5" />
                              <span>Copied ✓</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5" />
                              <span>Copy Script</span>
                            </>
                          )}
                        </button>
                      </div>

                      <p className="text-sm text-zinc-200 leading-relaxed whitespace-pre-line break-words">
                        {item.message}
                      </p>
                    </div>
                  );
                })}
              </div>
            </article>
          </motion.div>
        )}
      </div>
    </section>
  );
};
