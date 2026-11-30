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
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[#FAFAFA] font-sans text-slate-900 selection:bg-indigo-600 selection:text-white">
        {children}
      </body>
    </html>
  );
}
