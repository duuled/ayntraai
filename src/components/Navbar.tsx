/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';

export const Navbar: React.FC = () => {
  return (
    <header className="sticky top-0 z-40 border-b border-white/[0.08] bg-[#070709]/90 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <a
          href="#top"
          className="text-lg sm:text-xl font-extrabold tracking-tight text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#CCFF00] rounded"
        >
          Ayntra
        </a>

        <div className="inline-flex items-center gap-2 text-[11px] sm:text-xs font-mono tracking-wider text-zinc-300 whitespace-nowrap shrink-0">
          <span
            aria-hidden="true"
            className="h-2 w-2 rounded-full bg-[#CCFF00] shadow-[0_0_8px_#CCFF00]"
          />
          <span>SYSTEM ONLINE • FREE CUSTOM BLUEPRINT</span>
        </div>
      </div>
    </header>
  );
};
