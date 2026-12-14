/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { ArrowRight, BookOpen, Cpu, ExternalLink } from 'lucide-react';

interface RecommendedModel {
  pickLabel: string;
  name: string;
  hardware: string;
  why: string;
  bestUse: string;
  url: string;
}

const RECOMMENDED_MODELS: RecommendedModel[] = [
  {
    pickLabel: '#1 Overall Local Model',
    name: 'Hermes 3 Llama 3.1 8B (GGUF)',
    hardware: '8GB+ RAM · LM Studio',
    why: 'Built by Nous Research specifically for tool calling, structured JSON, and following agent instructions without breaking.',
    bestUse: 'Connecting to n8n AI Agent nodes, Hermes Agent, and local business workflows.',
    url: 'https://huggingface.co/NousResearch/Hermes-3-Llama-3.1-8B-GGUF',
  },
  {
    pickLabel: 'Best For Coding & Scripts',
    name: 'Qwen 2.5 Coder 7B (GGUF)',
    hardware: '8GB+ RAM · LM Studio',
    why: 'Punches way above its weight on JavaScript, Python, HTML, and debugging n8n code nodes with a huge 128K context window.',
    bestUse: 'Building landing pages, webhook scripts, and debugging agent tools offline.',
    url: 'https://huggingface.co/Qwen/Qwen2.5-Coder-7B-Instruct-GGUF',
  },
  {
    pickLabel: 'Best Deep Reasoning Model',
    name: 'DeepSeek-R1 (Unsloth GGUF)',
    hardware: '8GB–32GB RAM · LM Studio / Free Web',
    why: 'Shows step-by-step chain-of-thought reasoning before answering so it catches edge cases other small models miss.',
    bestUse: 'Planning client automation architectures, pricing offers, and complex logic.',
    url: 'https://huggingface.co/collections/unsloth/deepseek-r1-6782d6b38c3de7bb38853b0a',
  },
  {
    pickLabel: 'Best Uncensored Custom Fine-Tune',
    name: 'Dolphin 3.0 Llama 3.1 8B',
    hardware: '8GB+ RAM · LM Studio',
    why: 'Zero-refusal community model from Cognitive Computations that listens strictly to your system prompt.',
    bestUse: 'Unfiltered brainstorming, custom brand voices, and edge-case script testing.',
    url: 'https://huggingface.co/dphn/Dolphin3.0-Llama3.1-8B',
  },
  {
    pickLabel: 'Best Fast Laptop / Low-RAM Pick',
    name: 'Gemma 3 4B',
    hardware: '4GB–8GB RAM · Standard Laptop',
    why: 'Small enough to fly on everyday laptops and MacBooks while still supporting text and image understanding.',
    bestUse: 'Fast DM replies, SMS lead summaries, captions, and quick daily tasks.',
    url: 'https://huggingface.co/google/gemma-3-4b-it',
  },
  {
    pickLabel: 'Best $0 Cloud + Agent Runner',
    name: 'Google Gemini + n8n + OpenClaw',
    hardware: '$0 Cloud · No GPU Needed',
    why: 'If your computer cannot run local GGUF models fast, pair free Gemini or AI Studio keys with n8n and OpenClaw.',
    bestUse: '24/7 missed-call SMS booking, CRM follow-ups, and automated content pipelines.',
    url: 'https://n8n.io/workflows',
  },
];

interface RecommendedModelsSectionProps {
  onOpenEbooksPage: () => void;
}

export const RecommendedModelsSection: React.FC<RecommendedModelsSectionProps> = ({
  onOpenEbooksPage,
}) => {
  return (
    <section id="recommended" className="px-4 py-10 sm:px-6 sm:py-14 scroll-mt-16">
      <div className="mx-auto max-w-6xl space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-cyan-300 mb-2">
              <Cpu className="w-4 h-4" />
              <span>Recommended AI Models &amp; Stack</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
              Which AI Models Should You Actually Use?
            </h2>
            <p className="mt-1.5 text-sm sm:text-base text-violet-200/85 max-w-2xl">
              Skip the hype. Pick the exact model below for your computer and use-case, run it free in LM Studio, and wire it into n8n.
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenEbooksPage}
            className="min-h-[44px] inline-flex items-center justify-center gap-2 rounded-xl border border-cyan-400/45 bg-cyan-400/10 px-4 py-2 text-sm font-semibold text-cyan-200 hover:bg-cyan-400 hover:text-[#090517] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <BookOpen className="w-4 h-4 shrink-0" />
            <span>Read My $3 Ebooks</span>
            <ArrowRight className="w-4 h-4 shrink-0" />
          </button>
        </div>

        {/* 6 Practical Model Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {RECOMMENDED_MODELS.map((model) => (
            <article
              key={model.name}
              className="ps2-panel ps2-panel-hover rounded-2xl p-5 flex flex-col justify-between gap-4 transition-all min-w-0"
            >
              <div className="min-w-0">
                <div className="flex items-center gap-2 text-xs font-medium text-violet-300/85 mb-2">
                  <span className="font-semibold text-cyan-300 truncate">{model.pickLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span className="truncate">{model.hardware}</span>
                </div>

                <h3 className="text-lg font-bold text-white tracking-tight break-words">
                  {model.name}
                </h3>

                <p className="mt-2 text-sm text-violet-100/90 leading-relaxed">
                  {model.why}
                </p>

                <p className="mt-3 text-xs sm:text-sm text-cyan-200/90 leading-relaxed">
                  <span className="font-semibold text-white">Use it for:</span> {model.bestUse}
                </p>
              </div>

              <a
                href={model.url}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] inline-flex items-center justify-center gap-2 rounded-xl border border-cyan-400/35 bg-[#130D1E] px-4 py-2 text-sm font-semibold text-cyan-200 hover:bg-cyan-400 hover:text-[#090517] hover:border-cyan-300 transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                <span>Get this model</span>
                <ExternalLink className="w-4 h-4 shrink-0" />
              </a>
            </article>
          ))}
        </div>

        {/* 3-Step $0 Automation Stack Guide */}
        <div className="ps2-panel rounded-2xl p-6 sm:p-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-4 max-w-3xl">
              <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                How to Run Your First AI Business Automation for $0 Today
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm text-violet-100/90 leading-relaxed">
                <div>
                  <div className="font-mono font-bold text-cyan-300 mb-1">01. Download a Model</div>
                  <p>Install LM Studio and load Hermes 3 8B or Qwen 2.5 Coder 7B. Turn on the local server tab.</p>
                </div>
                <div>
                  <div className="font-mono font-bold text-cyan-300 mb-1">02. Connect to n8n</div>
                  <p>Grab a free template from the n8n Workflow Library and point the AI Agent node to your local server.</p>
                </div>
                <div>
                  <div className="font-mono font-bold text-cyan-300 mb-1">03. Copy the Scripts</div>
                  <p>Paste the templates below for missed-call SMS, DMs, and booking — zero monthly API bill.</p>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={onOpenEbooksPage}
              className="min-h-[48px] inline-flex items-center justify-center gap-2 rounded-xl bg-cyan-400 px-5 py-3 text-sm sm:text-base font-bold text-[#090517] shadow-[0_0_24px_rgba(34,211,238,0.28)] hover:bg-cyan-300 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Want the $3 Money Playbook?</span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
