'use client';

import { useState } from 'react';
import { ArrowUpRight, Film, Globe, Search, Code2, X } from 'lucide-react';

const WORK_CATS = [
  'All',
  'Reels & Content',
  'SEO Growth',
  'Website Dev',
  'Software Dev',
];

const CARD_VISUALS = {
  'Reels & Content': {
    gradient: 'from-indigo-600 via-violet-600 to-fuchsia-600',
    Icon: Film,
  },
  'SEO Growth': {
    gradient: 'from-emerald-600 via-teal-600 to-cyan-600',
    Icon: Search,
  },
  'Website Dev': {
    gradient: 'from-slate-800 via-slate-900 to-indigo-950',
    Icon: Globe,
  },
  'Software Dev': {
    gradient: 'from-blue-700 via-indigo-800 to-slate-900',
    Icon: Code2,
  },
};

export default function WorkShowcase({ items = [], showFilters = true }) {
  const [selected, setSelected] = useState('All');
  const [activeItem, setActiveItem] = useState(null);

  const filtered =
    selected === 'All'
      ? items
      : items.filter((item) => item.category === selected);

  return (
    <div>
      {showFilters && (
        <div className="mb-8 flex flex-wrap gap-2">
          {WORK_CATS.map((cat) => (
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
          No work items available in this category yet.
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item) => {
          const visual = CARD_VISUALS[item.category] || CARD_VISUALS['Reels & Content'];
          const VisualIcon = visual.Icon;
          return (
            <article
              key={item._id}
              onClick={() => setActiveItem(item)}
              className="group cursor-pointer overflow-hidden rounded-3xl border border-slate-200 bg-white transition-all duration-200 hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-lg hover:shadow-slate-900/5"
            >
              <div
                className={`relative flex h-48 flex-col justify-between bg-gradient-to-br ${visual.gradient} p-6 text-white`}
              >
                {item.thumbnailUrl && (
                  <img
                    src={item.thumbnailUrl}
                    alt={item.title}
                    className="absolute inset-0 h-full w-full object-cover opacity-35 transition-transform duration-300 group-hover:scale-105"
                  />
                )}
                <div className="relative flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold backdrop-blur-md">
                    <VisualIcon className="h-3.5 w-3.5" />
                    {item.category}
                  </span>
                  {item.metricBadge && (
                    <span className="rounded-full bg-white px-3 py-1 text-xs font-bold text-slate-900 shadow-sm">
                      {item.metricBadge}
                    </span>
                  )}
                </div>

                <div className="relative">
                  <p className="text-xs font-medium text-white/80">
                    {item.clientName || 'Featured Client'}
                  </p>
                  <h3 className="mt-1 text-lg font-bold leading-snug text-white">
                    {item.title}
                  </h3>
                </div>
              </div>

              <div className="p-6">
                <p className="line-clamp-3 text-sm leading-relaxed text-slate-600">
                  {item.summary}
                </p>

                {item.tags?.length > 0 && (
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {item.tags.map((tag, idx) => (
                      <span
                        key={idx}
                        className="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-medium text-slate-600"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}

                <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4 text-xs font-semibold text-indigo-600">
                  <span>View Case Study</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </div>
            </article>
          );
        })}
        </div>
      )}

      {activeItem && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center overflow-y-auto bg-slate-950/60 p-4 backdrop-blur-sm"
          onClick={() => setActiveItem(null)}
        >
          <div
            className="my-auto max-h-[88vh] w-full max-w-lg overflow-y-auto overscroll-contain rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="inline-block rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">
                  {activeItem.category}
                </span>
                <h3 className="mt-3 text-2xl font-bold text-slate-900">
                  {activeItem.title}
                </h3>
                <p className="mt-1 text-sm font-medium text-slate-500">
                  Client: {activeItem.clientName || 'Charmative Client'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveItem(null)}
                className="rounded-full border border-slate-200 p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-900"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {activeItem.thumbnailUrl && (
              <div className="mt-5 overflow-hidden rounded-2xl border border-slate-200">
                <img
                  src={activeItem.thumbnailUrl}
                  alt={activeItem.title}
                  className="max-h-56 w-full object-cover"
                />
              </div>
            )}

            {activeItem.metricBadge && (
              <div className="mt-5 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-bold text-emerald-800">
                Result Highlight: {activeItem.metricBadge}
              </div>
            )}

            <p className="mt-4 text-sm leading-relaxed text-slate-600">
              {activeItem.summary}
            </p>

            {activeItem.tags?.length > 0 && (
              <div className="mt-5 flex flex-wrap gap-2">
                {activeItem.tags.map((tag, i) => (
                  <span
                    key={i}
                    className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            )}

            <div className="mt-6 flex flex-wrap items-center justify-end gap-3 border-t border-slate-100 pt-5">
              {activeItem.mediaUrl && (
                <a
                  href={activeItem.mediaUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
                >
                  Open Live Reel / Link <ArrowUpRight className="h-4 w-4" />
                </a>
              )}
              <button
                type="button"
                onClick={() => setActiveItem(null)}
                className="rounded-full border border-slate-200 px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-100"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
