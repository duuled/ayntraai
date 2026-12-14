/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-white/[0.08] bg-[#070709] px-4 py-8 sm:px-6">
      <div className="mx-auto max-w-6xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div className="text-sm font-extrabold tracking-tight text-white">
          Ayntra
        </div>
        <p className="text-xs font-mono text-zinc-500">
          Free Custom AI Funnel &amp; Automation Blueprints • Zero Signup Required
        </p>
      </div>
    </footer>
  );
};
