export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || 'https://charmativedigital.com'
).replace(/\/$/, '');

export function buildPageMetadata({ title, description, path = '/' }) {
  const fullTitle =
    path === '/' ? title : `${title} | Charmative Digital`;

  return {
    title,
    description,
    alternates: {
      canonical: path,
    },
    openGraph: {
      type: 'website',
      locale: 'en_IN',
      url: `${SITE_URL}${path === '/' ? '' : path}`,
      siteName: 'Charmative Digital',
      title: fullTitle,
      description,
      images: [
        {
          url: '/logo.png',
          width: 800,
          height: 800,
          alt: 'Charmative Digital — Charming and Creative Marketing Solutions',
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
      images: ['/logo.png'],
    },
  };
}
