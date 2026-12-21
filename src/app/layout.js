import { SpeedInsights } from '@vercel/speed-insights/next';
import { SITE_URL } from '@/lib/seo';
import './globals.css';

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Charmative Digital — Charming and Creative Marketing Solutions',
    template: '%s | Charmative Digital',
  },
  description:
    'Charmative Digital is a minimal, ROI-driven digital marketing & software studio specializing in Social Media Management, Reels & Content Creation, SEO, Website Development, and Custom Software.',
  keywords: [
    'Charmative Digital',
    'Digital Marketing Agency',
    'Social Media Marketing',
    'Reels Production',
    'Content Creation',
    'SEO Services',
    'Local SEO',
    'Website Development',
    'Custom Software Development',
    'Digital Marketing Packages',
  ],
  authors: [{ name: 'Charmative Digital', url: SITE_URL }],
  creator: 'Charmative Digital',
  publisher: 'Charmative Digital',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: SITE_URL,
    siteName: 'Charmative Digital',
    title: 'Charmative Digital — Charming and Creative Marketing Solutions',
    description:
      'Scale your brand with viral Reels, high-ranking SEO, minimal websites, and custom software built by Charmative Digital.',
    images: [
      {
        url: '/logo.png',
        width: 800,
        height: 800,
        alt: 'Charmative Digital Logo',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Charmative Digital — Charming and Creative Marketing Solutions',
    description:
      'Social Media, Reels & Content, SEO, Website Development & Custom Software Studio.',
    images: ['/logo.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: '/icon.png',
    shortcut: '/icon.png',
    apple: '/apple-icon.png',
  },
  verification: {
    google: 'aXo751nLyETEZ9J6oHV-C4xtxh3i7tonqc7i6ETU8Bw',
  },
};

const JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: 'Charmative Digital',
  url: SITE_URL,
  logo: `${SITE_URL}/logo.png`,
  image: `${SITE_URL}/logo.png`,
  description:
    'Charming and Creative Marketing Solutions — Social Media, Reels & Content, SEO, Website Development & Custom Software.',
  priceRange: '₹₹',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Pune',
    addressRegion: 'MH',
    addressCountry: 'IN',
  },
  areaServed: ['IN', 'Worldwide'],
  serviceType: [
    'Social Media Marketing',
    'Reels & Video Content Production',
    'Search Engine Optimization (SEO)',
    'Website Development',
    'Custom Software Development',
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[#FAFAFA] font-sans text-slate-900 selection:bg-indigo-600 selection:text-white">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }}
        />
        {children}
        <SpeedInsights />
      </body>
    </html>
  );
}
