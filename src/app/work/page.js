import { getPublicData } from '@/lib/data';
import { buildPageMetadata } from '@/lib/seo';
import PublicShell from '@/components/PublicShell';
import WorkShowcase from '@/components/WorkShowcase';

export const dynamic = 'force-dynamic';

export const metadata = buildPageMetadata({
  title: 'Reels & Work — Case Studies & Portfolio',
  description:
    'View real results from our viral Reels campaigns, Google SEO ranking wins, responsive websites, and custom software builds.',
  path: '/work',
});

export default async function WorkPage() {
  const { workItems, settings } = await getPublicData();

  return (
    <PublicShell settings={settings}>
      <section className="border-b border-slate-200 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-bold uppercase tracking-widest text-indigo-600">
            Reels & Case Studies
          </span>
          <h1 className="mt-2 max-w-3xl text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
            Content that hooks. Systems that scale.
          </h1>
          <p className="mt-4 max-w-2xl text-base text-slate-600">
            Explore our latest viral Reels campaigns, SEO ranking turnarounds,
            website launches, and custom software builds.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <WorkShowcase items={workItems} showFilters={true} />
      </section>
    </PublicShell>
  );
}
