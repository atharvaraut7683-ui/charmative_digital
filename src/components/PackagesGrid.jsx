'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Check, Sparkles } from 'lucide-react';

const PACKAGE_CATS = [
  'All',
  'Social Media & Reels',
  'SEO',
  'Website & Software',
  'All-in-One Growth',
];

export default function PackagesGrid({ packages = [], showFilters = true }) {
  const [selected, setSelected] = useState('All');

  const filtered =
    selected === 'All'
      ? packages
      : packages.filter((p) => p.category === selected);

  return (
    <div>
      {showFilters && (
        <div className="mb-8 flex flex-wrap gap-2">
          {PACKAGE_CATS.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelected(cat)}
              className={`rounded-full px-4 py-2 text-xs font-semibold transition-all sm:text-sm ${
                selected === cat
                  ? 'bg-slate-900 text-white shadow-sm'
                  : 'border border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-slate-900'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      )}

      {filtered.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-10 text-center text-sm text-slate-500">
          No packages available in this category yet.
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((pkg) => {
          const popular = Boolean(pkg.isPopular);
          return (
            <div
              key={pkg._id}
              className={`relative flex flex-col justify-between rounded-3xl p-7 transition-all duration-200 ${
                popular
                  ? 'border-2 border-indigo-600 bg-slate-950 text-white shadow-xl shadow-indigo-950/15'
                  : 'border border-slate-200 bg-white text-slate-900 hover:border-slate-300 hover:shadow-lg hover:shadow-slate-900/5'
              }`}
            >
              {popular && (
                <span className="absolute -top-3.5 right-6 inline-flex items-center gap-1 rounded-full bg-indigo-600 px-3.5 py-1 text-xs font-semibold text-white shadow-sm">
                  <Sparkles className="h-3.5 w-3.5" /> Most Popular
                </span>
              )}

              <div>
                <span
                  className={`inline-block rounded-full px-3 py-1 text-xs font-semibold ${
                    popular
                      ? 'bg-white/10 text-indigo-300'
                      : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  {pkg.category}
                </span>

                <h3 className="mt-4 text-xl font-bold tracking-tight">
                  {pkg.name}
                </h3>
                <p
                  className={`mt-2 text-sm leading-relaxed ${
                    popular ? 'text-slate-300' : 'text-slate-600'
                  }`}
                >
                  {pkg.tagline}
                </p>

                <div className="mt-6 flex items-baseline gap-1.5 border-b border-current/10 pb-6">
                  <span className="text-3xl font-extrabold tracking-tight sm:text-4xl">
                    {pkg.price}
                  </span>
                  <span
                    className={`text-sm font-medium ${
                      popular ? 'text-slate-400' : 'text-slate-500'
                    }`}
                  >
                    {pkg.billingCycle}
                  </span>
                </div>

                <ul className="mt-6 space-y-3">
                  {(pkg.features || []).map((feat, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-sm">
                      <Check
                        className={`mt-0.5 h-4 w-4 shrink-0 ${
                          popular ? 'text-indigo-400' : 'text-indigo-600'
                        }`}
                      />
                      <span className={popular ? 'text-slate-200' : 'text-slate-700'}>
                        {feat}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <Link
                href={`/contact?package=${encodeURIComponent(pkg.name)}`}
                className={`mt-8 inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition-all ${
                  popular
                    ? 'bg-indigo-600 text-white hover:bg-indigo-500'
                    : 'bg-slate-900 text-white hover:bg-indigo-600'
                }`}
              >
                Choose {pkg.name} <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          );
        })}
        </div>
      )}
    </div>
  );
}
