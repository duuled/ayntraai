/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useMemo, useState } from 'react';
import { Check, Copy, Search, X } from 'lucide-react';
import {
  COPY_TEMPLATES,
  TEMPLATE_CATEGORIES,
  TemplateCategory,
} from '../data/templates';

export const TemplatesSection: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'All' | TemplateCategory>('All');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [showAll, setShowAll] = useState(false);

  const filteredTemplates = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return COPY_TEMPLATES.filter((item) => {
      const matchesCategory =
        selectedCategory === 'All' || item.category === selectedCategory;
      if (!matchesCategory) return false;
      if (!q) return true;
      return (
        item.text.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
      );
    });
  }, [searchQuery, selectedCategory]);

  const isFiltered = searchQuery.trim().length > 0 || selectedCategory !== 'All';
  const visibleTemplates =
    isFiltered || showAll ? filteredTemplates : filteredTemplates.slice(0, 12);

  const handleCopy = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopiedId(id);
    window.setTimeout(() => {
      setCopiedId((current) => (current === id ? null : current));
    }, 1800);
  };

  return (
    <section id="templates" className="px-4 py-12 sm:px-6 sm:py-16 scroll-mt-16">
      <div className="mx-auto max-w-6xl">
        {/* Section Header + Live Count */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
              Copy-Paste Templates
            </h2>
            <p className="mt-1.5 text-sm sm:text-base text-violet-200/80">
              110 ready-to-send texts, DMs, hooks, scripts, and agent prompts.
            </p>
          </div>
          <div className="text-sm sm:text-base font-mono tabular-nums font-semibold text-cyan-300 shrink-0">
            {filteredTemplates.length}{' '}
            {filteredTemplates.length === 1 ? 'template' : 'templates'}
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
              placeholder="Search templates by keyword or category (e.g. med spa, follow-up, hook)..."
              aria-label="Search copy-paste templates"
              className="w-full min-h-[48px] rounded-xl border border-cyan-400/25 bg-[#090517]/85 pl-11 pr-11 py-2.5 text-base text-white placeholder:text-violet-300/50 focus:border-cyan-300 focus:outline-none focus:ring-2 focus:ring-cyan-400/40"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear template search"
                className="absolute right-2 top-1/2 -translate-y-1/2 min-h-[40px] min-w-[40px] flex items-center justify-center text-violet-300 hover:text-white rounded-lg cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <div
            role="group"
            aria-label="Filter templates by category"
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
              All (110)
            </button>
            {TEMPLATE_CATEGORIES.map((category) => (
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

        {/* Templates Grid */}
        {filteredTemplates.length === 0 ? (
          <div className="ps2-panel rounded-2xl p-8 text-center">
            <p className="text-base text-violet-200">
              No templates matched "{searchQuery}".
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
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {visibleTemplates.map((template) => {
                const isCopied = copiedId === template.id;
                return (
                  <article
                    key={template.id}
                    className="ps2-panel ps2-panel-hover rounded-2xl p-5 flex flex-col justify-between gap-4 transition-all min-w-0"
                  >
                    <div className="min-w-0">
                      <div className="text-xs font-semibold text-cyan-300 mb-2">
                        {template.category}
                      </div>
                      <p className="text-sm sm:text-[15px] text-violet-50 leading-relaxed whitespace-pre-line break-words">
                        {template.text}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleCopy(template.id, template.text)}
                      className={`min-h-[44px] inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                        isCopied
                          ? 'bg-cyan-400 text-[#090517] border border-cyan-300'
                          : 'border border-cyan-400/35 bg-[#130D1E] text-cyan-200 hover:bg-cyan-400/15 hover:border-cyan-300'
                      }`}
                    >
                      {isCopied ? (
                        <>
                          <Check className="w-4 h-4 shrink-0" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4 shrink-0" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </article>
                );
              })}
            </div>

            {!isFiltered && filteredTemplates.length > 12 && (
              <div className="mt-6 flex justify-center">
                <button
                  type="button"
                  onClick={() => setShowAll((prev) => !prev)}
                  className="min-h-[48px] px-6 py-3 rounded-xl border border-cyan-400/40 bg-[#130D1E]/90 text-sm sm:text-base font-semibold text-cyan-200 hover:bg-cyan-400/15 hover:border-cyan-300 transition-colors whitespace-nowrap cursor-pointer"
                >
                  {showAll
                    ? 'Show fewer templates'
                    : `Show all ${filteredTemplates.length} templates`}
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
};
