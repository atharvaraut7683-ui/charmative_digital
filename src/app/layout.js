import './globals.css';

export const metadata = {
  title: 'Charmative Digital — Social Media, Reels, SEO & Custom Tech Studio',
  description:
    'Minimal, ROI-driven digital marketing & software studio handling Social Media, viral Reels, SEO, custom Websites, and full-stack Software Development.',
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
