import Link from 'next/link';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import { getPublicData } from '@/lib/data';
import { buildPageMetadata } from '@/lib/seo';
import PublicShell from '@/components/PublicShell';
import ServicesGrid from '@/components/ServicesGrid';
import PackagesGrid from '@/components/PackagesGrid';
import WorkShowcase from '@/components/WorkShowcase';
import TestimonialsSection from '@/components/TestimonialsSection';

export const dynamic = 'force-dynamic';

export const metadata = buildPageMetadata({
  title: 'Charmative Digital — Charming and Creative Marketing Solutions',
  description:
    'Grow your brand with scroll-stopping Reels, Social Media Management, Google SEO, custom Websites, and scalable Software Development.',
  path: '/',
});

export default async function HomePage() {
  const { services, packages, workItems, testimonials, settings } =
    await getPublicData();

  const featuredServices = services.slice(0, 6);
  const featuredWork = workItems.slice(0, 3);
  const featuredPackages = packages.slice(0, 3);
  const featuredTestimonials = testimonials.slice(0, 3);

  const stats = [
    { value: settings.stat1Value, label: settings.stat1Label },
    { value: settings.stat2Value, label: settings.stat2Label },
    { value: settings.stat3Value, label: settings.stat3Label },
    { value: settings.stat4Value, label: settings.stat4Label },
  ];

  return (
    <PublicShell settings={settings}>
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-slate-200/80 bg-white subtle-grid">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50/80 px-4 py-1.5 text-xs font-semibold text-indigo-700">
              <Sparkles className="h-3.5 w-3.5" />
              {settings.tagline}
            </span>

            <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
              {settings.heroTitle}
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
              {settings.heroSubtitle}
            </p>

            <div className="mt-9 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
              <Link
                href="/packages"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-slate-900 px-7 py-3.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-indigo-600 sm:w-auto"
              >
                Explore Packages <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-slate-300 bg-white px-7 py-3.5 text-sm font-semibold text-slate-800 transition-colors hover:border-slate-400 hover:bg-slate-50 sm:w-auto"
              >
                Book Free Strategy Call <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-medium text-slate-500">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-600" /> Reels &
                Social Media
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-600" /> Google
                SEO Ranking
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-600" /> Websites &
                Custom Software
              </span>
            </div>
          </div>

          {/* Stats Strip */}
          <div className="mt-16 grid grid-cols-2 gap-4 rounded-3xl border border-slate-200 bg-slate-950 p-6 text-white shadow-xl shadow-slate-900/10 sm:grid-cols-4 sm:p-8">
            {stats.map((st, idx) => (
              <div
                key={idx}
                className="border-slate-800 px-2 py-1 text-center sm:border-r sm:last:border-r-0"
              >
                <div className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                  {st.value}
                </div>
                <div className="mt-1 text-xs font-medium text-slate-400">
                  {st.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-indigo-600">
              What We Do
            </span>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Marketing + Tech under one roof
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-600 sm:text-base">
              Everything your brand needs to get discovered, build trust, and
              convert traffic into customers.
            </p>
          </div>
          <Link
            href="/services"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-600 hover:text-indigo-700"
          >
            View all services <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-10">
          <ServicesGrid services={featuredServices} showFilters={false} />
        </div>
      </section>

      {/* Reels & Case Studies Showcase */}
      <section className="border-y border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-indigo-600">
                Proof of Work
              </span>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                Reels, SEO & Product Results
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-slate-600 sm:text-base">
                Real campaigns engineered for retention, search rankings, and
                conversions.
              </p>
            </div>
            <Link
              href="/work"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-600 hover:text-indigo-700"
            >
              Explore all work <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10">
            <WorkShowcase items={featuredWork} showFilters={false} />
          </div>
        </div>
      </section>

      {/* Packages Preview */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-indigo-600">
              Transparent Pricing
            </span>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Packages built for every stage
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-600 sm:text-base">
              Pick a focused growth plan or bundle Social Media, Reels, SEO, and
              Custom Tech.
            </p>
          </div>
          <Link
            href="/packages"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-600 hover:text-indigo-700"
          >
            Compare all packages <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-10">
          <PackagesGrid packages={featuredPackages} showFilters={false} />
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="border-t border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-bold uppercase tracking-widest text-indigo-600">
              Client Stories
            </span>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Trusted by ambitious founders
            </h2>
            <p className="mt-2 text-sm text-slate-600 sm:text-base">
              Hear how brands scaled their organic reach, Google traffic, and
              digital products with us.
            </p>
          </div>

          <div className="mt-12">
            <TestimonialsSection testimonials={featuredTestimonials} />
          </div>
        </div>
      </section>

      {/* Final CTA Banner */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-slate-950 px-6 py-14 text-center text-white shadow-2xl sm:px-12 sm:py-16">
          <div className="mx-auto max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-500/20 px-3.5 py-1 text-xs font-semibold text-indigo-300 ring-1 ring-indigo-500/30">
              <TrendingUp className="h-3.5 w-3.5" /> Ready to Scale?
            </span>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
              Let’s build your next growth engine.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
              Book a free 20-minute strategy call. We will audit your social
              media, SEO, or website and share a clear action roadmap.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-indigo-600 px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-indigo-500"
              >
                Book Strategy Call <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/packages"
                className="inline-flex items-center gap-2 rounded-full border border-slate-700 px-7 py-3.5 text-sm font-semibold text-slate-200 transition-colors hover:border-slate-500 hover:text-white"
              >
                View Packages
              </Link>
            </div>
          </div>
        </div>
      </section>
    </PublicShell>
  );
}
