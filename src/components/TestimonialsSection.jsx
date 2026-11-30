import { Quote, Star } from 'lucide-react';

export default function TestimonialsSection({ testimonials = [] }) {
  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {testimonials.map((t) => (
        <div
          key={t._id}
          className="flex flex-col justify-between rounded-3xl border border-slate-200 bg-white p-7 shadow-xs transition-all hover:border-slate-300 hover:shadow-md"
        >
          <div>
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-1 text-amber-400">
                {Array.from({ length: t.rating || 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-amber-400" />
                ))}
              </div>
              {t.resultTag && (
                <span className="rounded-full bg-emerald-50 px-3 py-1 text-[11px] font-bold text-emerald-700">
                  {t.resultTag}
                </span>
              )}
            </div>

            <Quote className="mt-5 h-6 w-6 text-indigo-200" />
            <p className="mt-3 text-sm leading-relaxed text-slate-700">
              “{t.quote}”
            </p>
          </div>

          <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4">
            <div>
              <p className="text-sm font-bold text-slate-900">{t.clientName}</p>
              <p className="text-xs text-slate-500">{t.roleCompany}</p>
            </div>
            {t.serviceUsed && (
              <span className="text-[11px] font-medium text-indigo-600">
                {t.serviceUsed}
              </span>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
