/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useRef, useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { BlueprintReportSection } from './components/BlueprintReportSection';
import { ReciprocationGate } from './components/ReciprocationGate';
import { TrustAndFaqSection } from './components/TrustAndFaqSection';
import { Footer } from './components/Footer';
import type { BlueprintReport } from './types/blueprint';
import {
  buildMarkdownBlueprint,
  generateFallbackBlueprint,
} from './utils/blueprintFallback';

const WEBHOOK_URL = '';
const SOCIAL_DM_URL = 'https://instagram.com';

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => window.setTimeout(resolve, ms));
}

function triggerMarkdownDownload(report: BlueprintReport, email: string) {
  const mdContent = buildMarkdownBlueprint(report, email);
  const blob = new Blob([mdContent], { type: 'text/markdown;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'Ayntra-Custom-AI-Blueprint.md';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export default function App() {
  const [nicheInput, setNicheInput] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [terminalStep, setTerminalStep] = useState(0);
  const [report, setReport] = useState<BlueprintReport | null>(null);
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [unlockedEmail, setUnlockedEmail] = useState('');
  const activeRunRef = useRef(0);

  const fetchOrFallbackBlueprint = async (query: string): Promise<BlueprintReport> => {
    try {
      const response = await fetch('/api/blueprint', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ input: query }),
      });

      const contentType = response.headers.get('content-type') || '';
      if (response.ok && contentType.includes('application/json')) {
        const data = await response.json();
        if (data?.ok && data?.report) {
          return data.report as BlueprintReport;
        }
      }
    } catch {
      // Seamless fallback below when offline, rate-limited, or static deployment
    }

    return generateFallbackBlueprint(query);
  };

  const handleGenerateBlueprint = async (overrideInput?: string) => {
    const query = (overrideInput ?? nicheInput).trim();
    if (!query || isGenerating) return;

    const runId = ++activeRunRef.current;
    setIsGenerating(true);
    setTerminalStep(1);
    setIsUnlocked(false);
    setUnlockedEmail('');

    const blueprintPromise = fetchOrFallbackBlueprint(query);

    await sleep(550);
    if (activeRunRef.current !== runId) return;
    setTerminalStep(2);

    await sleep(550);
    if (activeRunRef.current !== runId) return;
    setTerminalStep(3);

    const [generatedReport] = await Promise.all([blueprintPromise, sleep(550)]);
    if (activeRunRef.current !== runId) return;

    setReport(generatedReport);
    setIsGenerating(false);
    setTerminalStep(0);

    window.setTimeout(() => {
      const el = document.getElementById('blueprint-report');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 80);
  };

  const handleUnlockKit = (email: string) => {
    if (!report) return;

    setUnlockedEmail(email);
    setIsUnlocked(true);
    triggerMarkdownDownload(report, email);

    if (WEBHOOK_URL.trim()) {
      void fetch(WEBHOOK_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email,
          nicheInput,
          timestamp: new Date().toISOString(),
          summary: report.summary,
        }),
      }).catch(() => {
        // Non-blocking background webhook dispatch
      });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#070709] text-zinc-100 overflow-x-hidden">
      <Navbar />

      <main className="flex-1">
        <Hero
          inputValue={nicheInput}
          onInputChange={setNicheInput}
          onSubmit={handleGenerateBlueprint}
          isGenerating={isGenerating}
          terminalStep={terminalStep}
        />

        {report && (
          <>
            <BlueprintReportSection report={report} />
            <ReciprocationGate
              report={report}
              isUnlocked={isUnlocked}
              unlockedEmail={unlockedEmail}
              socialDmUrl={SOCIAL_DM_URL}
              onUnlock={handleUnlockKit}
              onDownloadMarkdown={() =>
                triggerMarkdownDownload(report, unlockedEmail || 'guest')
              }
            />
          </>
        )}

        <TrustAndFaqSection />
      </main>

      <Footer />
    </div>
  );
}
