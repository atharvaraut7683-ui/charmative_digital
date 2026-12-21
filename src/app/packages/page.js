import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { getPublicData } from '@/lib/data';
import { buildPageMetadata } from '@/lib/seo';
import PublicShell from '@/components/PublicShell';
import PackagesGrid from '@/components/PackagesGrid';
import TestimonialsSection from '@/components/TestimonialsSection';

export const dynamic = 'force-dynamic';

export const metadata = buildPageMetadata({
  title: 'Packages & Pricing — Social Media, SEO & Web Plans',
  description:
    'Transparent monthly and project packages for Social Media & Reels, SEO, Website Launches, Custom Software, and All-in-One Growth.',
  path: '/packages',
});

export default async function PackagesPage() {
  const { packages, testimonials, settings } = await getPublicData();

  return (
    <PublicShell settings={settings}>
      <section className="border-b border-slate-200 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-bold uppercase tracking-widest text-indigo-600">
            Packages & Pricing
          </span>
          <h1 className="mt-2 max-w-3xl text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
            Clear packages with zero hidden fees
          </h1>
          <p className="mt-4 max-w-2xl text-base text-slate-600">
            Choose a dedicated Social Media & Reels plan, SEO retainer,
            Website/Software launch package, or an All-in-One bundle.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <PackagesGrid packages={packages} showFilters={true} />

        <div className="mt-16 rounded-3xl bg-slate-950 p-8 text-white sm:p-10">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-2xl font-bold">
                Looking for an Enterprise or Custom Scope?
              </h2>
              <p className="mt-1.5 text-sm text-slate-300">
                We build custom retainers for multi-location brands, SaaS
                startups, and high-volume content teams.
              </p>
            </div>
            <Link
              href="/contact?package=Custom%20Quote"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-indigo-600 px-6 py-3 text-sm font-semibold text-white hover:bg-indigo-500"
            >
              Get Custom Quote <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {testimonials.length > 0 && (
        <section className="border-t border-slate-200 bg-white py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="mb-8 text-2xl font-bold text-slate-900">
              What clients say after choosing our plans
            </h2>
            <TestimonialsSection testimonials={testimonials} />
          </div>
        </section>
      )}
    </PublicShell>
  );
}
