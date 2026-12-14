/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useMemo, useState } from 'react';
import { ExternalLink, Search, X } from 'lucide-react';
import { AI_TOOLS, TOOL_CATEGORIES, ToolCategory } from '../data/tools';

export const DirectorySection: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'All' | 'Recommended' | ToolCategory>('All');
  const [showAll, setShowAll] = useState(false);

  const filteredTools = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return AI_TOOLS.filter((tool) => {
      const matchesCategory =
        selectedCategory === 'All' ||
        (selectedCategory === 'Recommended' ? Boolean(tool.recommended) : tool.category === selectedCategory);
      if (!matchesCategory) return false;
      if (!q) return true;
      return (
        tool.name.toLowerCase().includes(q) ||
        tool.description.toLowerCase().includes(q) ||
        tool.category.toLowerCase().includes(q) ||
        (tool.bestFor ? tool.bestFor.toLowerCase().includes(q) : false)
      );
    });
  }, [searchQuery, selectedCategory]);

  const isFiltered = searchQuery.trim().length > 0 || selectedCategory !== 'All';
  const visibleTools = isFiltered || showAll ? filteredTools : filteredTools.slice(0, 12);

  return (
    <section id="directory" className="px-4 py-12 sm:px-6 sm:py-16 scroll-mt-16">
      <div className="mx-auto max-w-6xl">
        {/* Section Header + Live Count */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
              Free AI Tools, Agents &amp; Open Models Directory
            </h2>
            <p className="mt-1.5 text-sm sm:text-base text-violet-200/80">
              {AI_TOOLS.length} free AI agents, n8n workflows, LM Studio custom models, and open-source tools.
            </p>
          </div>
          <div className="text-sm sm:text-base font-mono tabular-nums font-semibold text-cyan-300 shrink-0">
            {filteredTools.length} {filteredTools.length === 1 ? 'tool' : 'tools'}
          </div>
        </div>

        {/* Search + Category Filters */}
        <div className="ps2-panel rounded-2xl p-4 sm:p-5 mb-6 space-y-4">
          <div className="relative">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-cyan-300/70"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search agents, LM Studio models, n8n, Dolphin, Hermes, OpenClaw..."
              aria-label="Search free AI tools, models, and agents"
              className="w-full min-h-[48px] rounded-xl border border-cyan-400/25 bg-[#090517]/85 pl-11 pr-11 py-2.5 text-base text-white placeholder:text-violet-300/50 focus:border-cyan-300 focus:outline-none focus:ring-2 focus:ring-cyan-400/40"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear tool search"
                className="absolute right-2 top-1/2 -translate-y-1/2 min-h-[40px] min-w-[40px] flex items-center justify-center text-violet-300 hover:text-white rounded-lg cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <div
            role="group"
            aria-label="Filter tools by category"
            className="flex items-center gap-2 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible"
          >
            <button
              type="button"
              onClick={() => setSelectedCategory('All')}
              className={`min-h-[40px] px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                selectedCategory === 'All'
                  ? 'bg-cyan-400 text-[#090517] shadow-[0_0_16px_rgba(34,211,238,0.3)]'
                  : 'bg-[#130D1E] text-violet-200 border border-cyan-400/20 hover:border-cyan-300/50 hover:text-white'
              }`}
            >
              All ({AI_TOOLS.length})
            </button>
            <button
              type="button"
              onClick={() => setSelectedCategory('Recommended')}
              className={`min-h-[40px] px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                selectedCategory === 'Recommended'
                  ? 'bg-cyan-400 text-[#090517] shadow-[0_0_16px_rgba(34,211,238,0.3)]'
                  : 'bg-[#130D1E] text-cyan-200 border border-cyan-400/40 hover:border-cyan-300 hover:text-white'
              }`}
            >
              Recommended Picks
            </button>
            {TOOL_CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`min-h-[40px] px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  selectedCategory === category
                    ? 'bg-cyan-400 text-[#090517] shadow-[0_0_16px_rgba(34,211,238,0.3)]'
                    : 'bg-[#130D1E] text-violet-200 border border-cyan-400/20 hover:border-cyan-300/50 hover:text-white'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Tools Grid */}
        {filteredTools.length === 0 ? (
          <div className="ps2-panel rounded-2xl p-8 text-center">
            <p className="text-base text-violet-200">
              No tools matched "{searchQuery}".
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('All');
              }}
              className="mt-4 min-h-[44px] px-5 py-2 rounded-xl bg-cyan-400/15 border border-cyan-400/40 text-sm font-semibold text-cyan-200 hover:bg-cyan-400/25 cursor-pointer"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {visibleTools.map((tool) => (
                <article
                  key={tool.id}
                  className="ps2-panel ps2-panel-hover rounded-2xl p-5 flex flex-col justify-between gap-4 transition-all min-w-0"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 text-xs font-medium text-violet-300/80 mb-2">
                      <span className="truncate">{tool.category}</span>
                      <span aria-hidden="true">·</span>
                      <span
                        className={
                          tool.tag === 'Open source'
                            ? 'font-semibold text-cyan-300 shrink-0'
                            : 'font-semibold text-violet-200 shrink-0'
                        }
                      >
                        {tool.tag}
                      </span>
                      {tool.recommended && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="font-semibold text-cyan-200 shrink-0">Recommended</span>
                        </>
                      )}
                    </div>

                    <h3 className="text-lg font-bold text-white tracking-tight break-words">
                      {tool.name}
                    </h3>

                    <p className="mt-2 text-sm sm:text-[15px] text-violet-100/85 leading-relaxed break-words">
                      {tool.description}
                    </p>

                    {tool.bestFor && (
                      <p className="mt-2 text-xs font-medium text-cyan-300">
                        {tool.bestFor}
                      </p>
                    )}
                  </div>

                  <a
                    href={tool.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[44px] inline-flex items-center justify-center gap-2 rounded-xl border border-cyan-400/35 bg-[#130D1E] px-4 py-2 text-sm font-semibold text-cyan-200 hover:bg-cyan-400 hover:text-[#090517] hover:border-cyan-300 transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                  >
                    <span>Open tool</span>
                    <ExternalLink className="w-4 h-4 shrink-0" />
                  </a>
                </article>
              ))}
            </div>

            {!isFiltered && filteredTools.length > 12 && (
              <div className="mt-6 flex justify-center">
                <button
                  type="button"
                  onClick={() => setShowAll((prev) => !prev)}
                  className="min-h-[48px] px-6 py-3 rounded-xl border border-cyan-400/40 bg-[#130D1E]/90 text-sm sm:text-base font-semibold text-cyan-200 hover:bg-cyan-400/15 hover:border-cyan-300 transition-colors whitespace-nowrap cursor-pointer"
                >
                  {showAll
                    ? 'Show fewer tools'
                    : `Show all ${filteredTools.length} tools`}
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
};
