import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { getPublicData } from '@/lib/data';
import { buildPageMetadata } from '@/lib/seo';
import PublicShell from '@/components/PublicShell';
import ContactForm from '@/components/ContactForm';

export const dynamic = 'force-dynamic';

export const metadata = buildPageMetadata({
  title: 'Contact — Book a Free Strategy Call',
  description:
    'Get in touch with Charmative Digital for Social Media, Reels, SEO, Website Development, or Custom Software quotes.',
  path: '/contact',
});

export default async function ContactPage({ searchParams }) {
  const params = await searchParams;
  const { services, packages, settings } = await getPublicData();
  const whatsappNumber = String(settings.whatsapp || '919876543210').replace(
    /\D/g,
    ''
  );

  return (
    <PublicShell settings={settings}>
      <section className="border-b border-slate-200 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-bold uppercase tracking-widest text-indigo-600">
            Contact Us
          </span>
          <h1 className="mt-2 max-w-3xl text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
            Let’s plan your growth strategy
          </h1>
          <p className="mt-4 max-w-2xl text-base text-slate-600">
            Tell us whether you need Social Media & Reels, SEO, a custom
            website, or full-stack software. We respond within 24 hours.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-3xl border border-slate-200 bg-white p-7">
              <h2 className="text-lg font-bold text-slate-900">
                Direct Channels
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                Prefer a quick chat? Reach out directly via phone, email, or
                WhatsApp.
              </p>

              <div className="mt-6 space-y-4 text-sm">
                <a
                  href={`mailto:${settings.email}`}
                  className="flex items-center gap-3 rounded-2xl border border-slate-100 bg-slate-50/70 p-3.5 text-slate-800 hover:border-indigo-200"
                >
                  <Mail className="h-5 w-5 text-indigo-600" />
                  <div>
                    <div className="text-[11px] font-semibold uppercase text-slate-400">
                      Email
                    </div>
                    <div className="font-semibold">{settings.email}</div>
                  </div>
                </a>

                <a
                  href={`tel:${settings.phone}`}
                  className="flex items-center gap-3 rounded-2xl border border-slate-100 bg-slate-50/70 p-3.5 text-slate-800 hover:border-indigo-200"
                >
                  <Phone className="h-5 w-5 text-indigo-600" />
                  <div>
                    <div className="text-[11px] font-semibold uppercase text-slate-400">
                      Phone
                    </div>
                    <div className="font-semibold">{settings.phone}</div>
                  </div>
                </a>

                <div className="flex items-center gap-3 rounded-2xl border border-slate-100 bg-slate-50/70 p-3.5 text-slate-800">
                  <MapPin className="h-5 w-5 text-indigo-600" />
                  <div>
                    <div className="text-[11px] font-semibold uppercase text-slate-400">
                      Location
                    </div>
                    <div className="font-semibold">{settings.location}</div>
                  </div>
                </div>
              </div>

              <a
                href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
                  'Hi Charmative Digital! I want to discuss a project.'
                )}`}
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-emerald-600 px-5 py-3 text-sm font-semibold text-white hover:bg-emerald-700"
              >
                <MessageCircle className="h-4 w-4" /> Message on WhatsApp
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ContactForm
              services={services}
              packages={packages}
              initialService={params?.service || ''}
              initialPackage={params?.package || ''}
            />
          </div>
        </div>
      </section>
    </PublicShell>
  );
}
