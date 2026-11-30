import mongoose from 'mongoose';

const SiteSettingSchema = new mongoose.Schema(
  {
    key: { type: String, unique: true, default: 'main' },
    agencyName: { type: String, default: 'Charmative Digital' },
    tagline: {
      type: String,
      default: 'Social Media, Reels, SEO & Custom Tech Studio',
    },
    heroTitle: {
      type: String,
      default: 'We turn attention into measurable brand growth.',
    },
    heroSubtitle: {
      type: String,
      default:
        'Charmative Digital helps ambitious businesses scale with scroll-stopping Reels, high-ranking SEO, conversion-focused websites, and custom software.',
    },
    stat1Value: { type: String, default: '12M+' },
    stat1Label: { type: String, default: 'Organic Reel Views' },
    stat2Value: { type: String, default: '90+' },
    stat2Label: { type: String, default: 'Brands & Products Shipped' },
    stat3Value: { type: String, default: '3.4x' },
    stat3Label: { type: String, default: 'Avg. Lead Growth' },
    stat4Value: { type: String, default: '98%' },
    stat4Label: { type: String, default: 'Client Retention' },
    email: { type: String, default: 'hello@charmativedigital.com' },
    phone: { type: String, default: '+91 98765 43210' },
    whatsapp: { type: String, default: '919876543210' },
    location: { type: String, default: 'Pune & Remote Worldwide' },
    instagramUrl: { type: String, default: 'https://instagram.com' },
    linkedinUrl: { type: String, default: 'https://linkedin.com' },
    youtubeUrl: { type: String, default: 'https://youtube.com' },
  },
  { timestamps: true }
);

export default mongoose.models.SiteSetting ||
  mongoose.model('SiteSetting', SiteSettingSchema);
