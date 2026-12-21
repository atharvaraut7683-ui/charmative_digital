import Link from 'next/link';
import { ArrowRight, CheckCircle2, Compass, Cpu, Rocket, Target } from 'lucide-react';
import { getPublicData } from '@/lib/data';
import { buildPageMetadata } from '@/lib/seo';
import PublicShell from '@/components/PublicShell';

export const dynamic = 'force-dynamic';

export const metadata = buildPageMetadata({
  title: 'About Us — Charming and Creative Marketing Solutions',
  description:
    'Learn how Charmative Digital combines creative Reels storytelling, search optimization, and modern software engineering for measurable ROI.',
  path: '/about',
});

const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Deep Audit & Positioning',
    desc: 'We analyze your current social presence, search rankings, competitors, and funnel leaks before touching a single pixel.',
    Icon: Compass,
  },
  {
    step: '02',
    title: 'Creative & Tech Roadmap',
    desc: 'You get a clear monthly Reels calendar, SEO keyword target list, or website/software architecture blueprint.',
    Icon: Target,
  },
  {
    step: '03',
    title: 'Rapid Execution & Shipping',
    desc: 'Our creators script & edit high-retention Reels while engineers ship fast, minimal web & software products.',
    Icon: Cpu,
  },
  {
    step: '04',
    title: 'Measure, Optimize & Scale',
    desc: 'Weekly performance tracking on views, rankings, and qualified leads so every rupee compounds.',
    Icon: Rocket,
  },
];

export default async function AboutPage() {
  const { settings } = await getPublicData();

  return (
    <PublicShell settings={settings}>
      <section className="border-b border-slate-200 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-bold uppercase tracking-widest text-indigo-600">
            About {settings.agencyName}
          </span>
          <h1 className="mt-2 max-w-3xl text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
            Where creative storytelling meets modern engineering.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600">
            Most agencies only post generic graphics or only write code. We
            bridge both — crafting viral Reels and SEO strategies that bring
            traffic, paired with minimal websites and software that convert it.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div className="space-y-5">
            <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              Why brands choose a minimal, ROI-first studio
            </h2>
            <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
              Attention is expensive if your brand looks outdated or your
              website is slow. At Charmative Digital, we keep things sharp,
              transparent, and measurable.
            </p>
            <ul className="space-y-3 pt-2">
              {[
                'Dedicated Social Media & Reels specialists who study retention',
                'White-hat Technical & Local SEO built for long-term Google traffic',
                'Full-stack JavaScript, Next.js & MongoDB engineering in-house',
                'Direct founder-level communication without agency bloat',
              ].map((point, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2.5 text-sm font-medium text-slate-700"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-indigo-600" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {PROCESS_STEPS.map((item) => (
              <div
                key={item.step}
                className="rounded-3xl border border-slate-200 bg-white p-6"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-indigo-600">
                    STEP {item.step}
                  </span>
                  <item.Icon className="h-5 w-5 text-slate-400" />
                </div>
                <h3 className="mt-4 text-base font-bold text-slate-900">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 rounded-3xl bg-slate-950 p-8 text-center text-white sm:p-12">
          <h2 className="text-2xl font-bold sm:text-3xl">
            Want to work with our team?
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-sm text-slate-300">
            Share your goals and we will reply within 24 hours with a custom
            plan.
          </p>
          <Link
            href="/contact"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-indigo-600 px-6 py-3 text-sm font-semibold text-white hover:bg-indigo-500"
          >
            Start a Conversation <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </PublicShell>
  );
}
