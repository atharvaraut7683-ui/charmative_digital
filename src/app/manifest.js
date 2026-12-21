export default function manifest() {
  return {
    name: 'Charmative Digital',
    short_name: 'Charmative',
    description:
      'Charming and Creative Marketing Solutions — Social Media, Reels, SEO, Websites & Custom Software.',
    start_url: '/',
    display: 'standalone',
    background_color: '#FAFAFA',
    theme_color: '#0F172A',
    icons: [
      {
        src: '/icon.png',
        sizes: '512x512',
        type: 'image/png',
      },
    ],
  };
}
