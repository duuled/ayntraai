/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { ArrowLeft, ExternalLink } from 'lucide-react';

interface EbookItem {
  title: string;
  hook: string;
  price: string;
  url: string;
}

const EBOOKS: EbookItem[] = [
  {
    title: 'BROKE AT 17',
    hook: 'the teen money playbook',
    price: '$3',
    url: 'https://play.google.com/store/books/details?id=JDcZEgAAQBAJ',
  },
  {
    title: 'Sunset Vendetta',
    hook: 'psychological thriller',
    price: '$3',
    url: 'https://play.google.com/store/books/details?id=th0OEgAAQBAJ',
  },
  {
    title: 'THE REPLACEMENT',
    hook: 'Ship-of-Theseus thriller',
    price: '$3',
    url: 'https://play.google.com/store/books/details?id=1UMZEgAAQBAJ',
  },
  {
    title: 'HER LAST LIE',
    hook: 'romantic psychological thriller',
    price: '$3',
    url: 'https://play.google.com/store/books/details?id=3DcZEgAAQBAJ',
  },
  {
    title: "I'VE BEEN HERE BEFORE",
    hook: 'psychological thriller',
    price: '$3',
    url: 'https://play.google.com/store/books/details?id=Vx0hEgAAQBAJ',
  },
  {
    title: 'Halloween Coloring Book',
    hook: 'bold and easy coloring',
    price: '$3',
    url: 'https://play.google.com/store/books/details?id=txohEgAAQBAJ',
  },
];

interface EbooksPageProps {
  onBack: () => void;
}

export const EbooksPage: React.FC<EbooksPageProps> = ({ onBack }) => {
  return (
    <section className="px-4 py-10 sm:px-6 sm:py-16">
      <div className="mx-auto max-w-5xl">
        <div className="mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <button
              type="button"
              onClick={onBack}
              className="min-h-[44px] inline-flex items-center gap-2 rounded-xl border border-cyan-400/35 bg-[#130D1E] px-4 py-2 text-sm font-semibold text-cyan-200 hover:bg-cyan-400/15 hover:border-cyan-300 transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              <ArrowLeft className="w-4 h-4 shrink-0" />
              <span>Back to Ayntra</span>
            </button>

            <h1 className="mt-5 text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
              My Ebooks
            </h1>
            <p className="mt-2 text-base sm:text-lg text-violet-200/85">
              6 books, $3 each on Google Play Books.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {EBOOKS.map((book) => (
            <article
              key={book.title}
              className="ps2-panel ps2-panel-hover rounded-2xl p-5 flex flex-col justify-between gap-5 transition-all min-w-0"
            >
              <div>
                <div className="text-sm font-mono font-bold text-cyan-300 mb-2">
                  {book.price}
                </div>
                <h2 className="text-xl font-bold text-white tracking-tight break-words">
                  {book.title}
                </h2>
                <p className="mt-2 text-sm sm:text-base text-violet-100/85 leading-relaxed">
                  {book.hook}
                </p>
              </div>

              <a
                href={book.url}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] inline-flex items-center justify-center gap-2 rounded-xl bg-cyan-400 px-4 py-2.5 text-sm font-bold text-[#090517] hover:bg-cyan-300 transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-200"
              >
                <span>Read it</span>
                <ExternalLink className="w-4 h-4 shrink-0" />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
