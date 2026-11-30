import { SpeedInsights } from '@vercel/speed-insights/next';
import './globals.css';

export const metadata = {
  title: 'Charmative Digital — Charming and Creative Marketing Solutions',
  description:
    'Minimal, ROI-driven digital marketing & software studio handling Social Media, viral Reels, SEO, custom Websites, and full-stack Software Development.',
  icons: {
    icon: '/icon.png',
    shortcut: '/icon.png',
    apple: '/apple-icon.png',
  },
  verification: {
    google: 'aXo751nLyETEZ9J6oHV-C4xtxh3i7tonqc7i6ETU8Bw',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[#FAFAFA] font-sans text-slate-900 selection:bg-indigo-600 selection:text-white">
        {children}
        <SpeedInsights />
      </body>
    </html>
  );
}
