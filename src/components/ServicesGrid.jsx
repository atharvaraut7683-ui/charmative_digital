'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Check } from 'lucide-react';
import IconBadge from '@/components/IconBadge';

const CATEGORIES = [
  'All',
  'Social Media',
  'Reels & Content',
  'SEO',
  'Website Dev',
  'Software Dev',
];

export default function ServicesGrid({ services = [], showFilters = true }) {
  const [selected, setSelected] = useState('All');

  const filtered =
    selected === 'All'
      ? services
      : services.filter((s) => s.category === selected);

  return (
    <div>
      {showFilters && (
        <div className="mb-8 flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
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
          No services available in this category yet.
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((srv) => (
          <div
            key={srv._id}
            className="group flex flex-col justify-between rounded-3xl border border-slate-200/90 bg-white p-7 transition-all duration-200 hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-lg hover:shadow-slate-900/5"
          >
            <div>
              <div className="flex items-start justify-between gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600 transition-colors group-hover:bg-indigo-600 group-hover:text-white">
                  <IconBadge name={srv.icon} className="h-5 w-5" />
                </div>
                <span className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-semibold text-slate-600">
                  {srv.category}
                </span>
              </div>

              <h3 className="mt-5 text-xl font-bold tracking-tight text-slate-900">
                {srv.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                {srv.shortDescription}
              </p>

              {srv.deliverables?.length > 0 && (
                <ul className="mt-5 space-y-2 border-t border-slate-100 pt-4">
                  {srv.deliverables.map((item, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2.5 text-xs leading-relaxed text-slate-600 sm:text-sm"
                    >
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-indigo-600" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-5">
              <div>
                <span className="block text-[11px] font-medium uppercase tracking-wider text-slate-400">
                  Starting at
                </span>
                <span className="text-base font-bold text-slate-900">
                  {srv.startingPrice || 'Custom'}
                </span>
              </div>
              <Link
                href={`/contact?service=${encodeURIComponent(srv.title)}`}
                className="inline-flex items-center gap-1.5 rounded-full bg-slate-900 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-indigo-600"
              >
                Enquire <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
