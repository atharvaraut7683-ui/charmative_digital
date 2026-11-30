import Link from 'next/link';
import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';

export default function Footer({ settings }) {
  const s = settings || {};
  const agencyName = s.agencyName || 'Charmative Digital';
  const whatsappNumber = String(s.whatsapp || '919876543210').replace(/\D/g, '');

  return (
    <footer className="border-t border-slate-200 bg-slate-950 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <img
                src="/logo.png"
                alt={`${agencyName} Logo`}
                className="h-10 w-auto rounded-lg bg-white/95 p-1 object-contain"
              />
              <span className="text-lg font-bold tracking-tight text-white">
                {agencyName}
              </span>
            </div>
            <p className="text-sm leading-relaxed text-slate-400">
              {s.tagline ||
                'Minimal, ROI-focused studio for Social Media, Viral Reels, SEO, Websites & Custom Software.'}
            </p>
            <div className="flex flex-wrap gap-3 pt-1 text-xs font-medium">
              {s.instagramUrl && (
                <a
                  href={s.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 rounded-full border border-slate-800 px-3 py-1.5 text-slate-300 hover:border-slate-600 hover:text-white"
                >
                  Instagram <ArrowUpRight className="h-3 w-3" />
                </a>
              )}
              {s.linkedinUrl && (
                <a
                  href={s.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 rounded-full border border-slate-800 px-3 py-1.5 text-slate-300 hover:border-slate-600 hover:text-white"
                >
                  LinkedIn <ArrowUpRight className="h-3 w-3" />
                </a>
              )}
              {s.youtubeUrl && (
                <a
                  href={s.youtubeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 rounded-full border border-slate-800 px-3 py-1.5 text-slate-300 hover:border-slate-600 hover:text-white"
                >
                  YouTube <ArrowUpRight className="h-3 w-3" />
                </a>
              )}
            </div>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Pages
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  className="hover:text-white transition-colors"
                >
                  Services
                </Link>
              </li>
              <li>
                <Link
                  href="/work"
                  className="hover:text-white transition-colors"
                >
                  Reels & Work
                </Link>
              </li>
              <li>
                <Link
                  href="/packages"
                  className="hover:text-white transition-colors"
                >
                  Packages & Pricing
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="hover:text-white transition-colors"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="hover:text-white transition-colors"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Capabilities
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-400">
              <li>Social Media Handling</li>
              <li>Reels & Content Production</li>
              <li>Technical & Local SEO</li>
              <li>Custom Website Development</li>
              <li>Software & SaaS Development</li>
            </ul>
          </div>

          <div className="space-y-3 text-sm">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Get in Touch
            </h3>
            <div className="mt-4 space-y-2.5">
              <a
                href={`mailto:${s.email || 'hello@charmativedigital.com'}`}
                className="flex items-center gap-2 text-slate-300 hover:text-white"
              >
                <Mail className="h-4 w-4 text-indigo-400" />
                {s.email || 'hello@charmativedigital.com'}
              </a>
              <a
                href={`tel:${s.phone || '+919876543210'}`}
                className="flex items-center gap-2 text-slate-300 hover:text-white"
              >
                <Phone className="h-4 w-4 text-indigo-400" />
                {s.phone || '+91 98765 43210'}
              </a>
              <div className="flex items-center gap-2 text-slate-400">
                <MapPin className="h-4 w-4 text-indigo-400" />
                {s.location || 'Pune & Remote Worldwide'}
              </div>
            </div>
            <a
              href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
                'Hi Charmative Digital! I would like to discuss digital marketing / development services.'
              )}`}
              target="_blank"
              rel="noreferrer"
              className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-4 py-2 text-xs font-semibold text-emerald-300 ring-1 ring-emerald-500/30 hover:bg-emerald-500/25"
            >
              Chat on WhatsApp <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-slate-800/80 pt-6 text-xs text-slate-500 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {agencyName}. All rights reserved.
          </p>
          <Link
            href="/admin"
            className="text-slate-400 hover:text-white transition-colors"
          >
            Admin CMS Portal →
          </Link>
        </div>
      </div>
    </footer>
  );
}
