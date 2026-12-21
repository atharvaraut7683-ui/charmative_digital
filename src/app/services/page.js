import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { getPublicData } from '@/lib/data';
import { buildPageMetadata } from '@/lib/seo';
import PublicShell from '@/components/PublicShell';
import ServicesGrid from '@/components/ServicesGrid';

export const dynamic = 'force-dynamic';

export const metadata = buildPageMetadata({
  title: 'Services — Social Media, Reels, SEO, Web & Software Dev',
  description:
    'Explore full-stack digital marketing, Instagram Reels production, Technical & Local SEO, Website Development, and Custom Software services.',
  path: '/services',
});

export default async function ServicesPage() {
  const { services, settings } = await getPublicData();

  return (
    <PublicShell settings={settings}>
      <section className="border-b border-slate-200 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-bold uppercase tracking-widest text-indigo-600">
            Our Capabilities
          </span>
          <h1 className="mt-2 max-w-3xl text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
            Full-stack services for growth & digital products
          </h1>
          <p className="mt-4 max-w-2xl text-base text-slate-600">
            From scroll-stopping Instagram Reels and search engine dominance to
            custom Next.js websites and scalable business software.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <ServicesGrid services={services} showFilters={true} />

        <div className="mt-16 flex flex-col items-start justify-between gap-6 rounded-3xl border border-slate-200 bg-white p-8 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-xl font-bold text-slate-900">
              Need a custom combination of Marketing + Tech?
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Tell us your business goals and we will craft a tailored scope.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white hover:bg-indigo-600"
          >
            Request Custom Proposal <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </PublicShell>
  );
}
