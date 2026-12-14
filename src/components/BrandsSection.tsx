/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { ExternalLink } from 'lucide-react';

interface BrandItem {
  name: string;
  description: string;
  url: string;
  cta: string;
}

const BRANDS: BrandItem[] = [
  {
    name: 'This Health Is Wealth',
    description: 'health guides and daily rituals',
    url: 'https://thishealthiswealth.com',
    cta: 'Visit site',
  },
  {
    name: 'The Flavor Crave',
    description: 'food and recipes',
    url: 'https://theflavorcrave.com',
    cta: 'Visit site',
  },
  {
    name: 'AI Search Insider',
    description: 'my AI newsletter',
    url: 'https://aisearchbrief.blog',
    cta: 'Read newsletter',
  },
  {
    name: 'THE NEXT THING',
    description: 'my clothing brand',
    url: 'https://www.instagram.com/thenextthing.co',
    cta: 'View brand',
  },
  {
    name: 'All my links in one place',
    description: 'Direct hub for every project, drop, and channel.',
    url: 'https://linktr.ee/alobxy',
    cta: 'Open Linktree',
  },
];

export const BrandsSection: React.FC = () => {
  return (
    <section id="brands" className="px-4 py-10 sm:px-6 sm:py-14 scroll-mt-16">
      <div className="mx-auto max-w-5xl">
        <div className="mb-6">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
            My Brands &amp; Websites
          </h2>
          <p className="mt-1.5 text-sm sm:text-base text-violet-200/80">
            Everything else I build and run.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {BRANDS.map((brand) => (
            <a
              key={brand.name}
              href={brand.url}
              target="_blank"
              rel="noopener noreferrer"
              className="ps2-panel ps2-panel-hover rounded-2xl p-5 flex flex-col justify-between gap-4 transition-all min-w-0 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              <div>
                <h3 className="text-lg font-bold text-white group-hover:text-cyan-200 transition-colors">
                  {brand.name}
                </h3>
                <p className="mt-1.5 text-sm sm:text-base text-violet-100/85">
                  {brand.description}
                </p>
              </div>

              <div className="inline-flex items-center gap-1.5 text-sm font-semibold text-cyan-300">
                <span>{brand.cta}</span>
                <ExternalLink className="w-4 h-4 shrink-0" />
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};
