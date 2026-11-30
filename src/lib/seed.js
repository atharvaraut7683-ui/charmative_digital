import { connectDB } from '@/lib/mongodb';
import Service from '@/models/Service';
import Package from '@/models/Package';
import WorkItem from '@/models/WorkItem';
import Testimonial from '@/models/Testimonial';
import SiteSetting from '@/models/SiteSetting';

export const DEFAULT_SERVICES = [
  {
    title: 'Social Media Management',
    category: 'Social Media',
    shortDescription:
      'End-to-end Instagram, LinkedIn & Facebook management designed for consistent reach and brand authority.',
    description:
      'We plan, design, schedule, and optimize your brand presence across social platforms so you stay top-of-mind with your ideal audience every single week.',
    deliverables: [
      'Monthly content calendar & creative direction',
      'Carousel posts, stories & community engagement',
      'Hashtag & trend optimization',
      'Monthly analytics & growth reporting',
    ],
    startingPrice: '₹12,000/mo',
    icon: 'Share2',
    featured: true,
    active: true,
    order: 1,
  },
  {
    title: 'Reels & Short-Form Content',
    category: 'Reels & Content',
    shortDescription:
      'High-retention Reels, viral hooks, crisp motion edits, and storytelling crafted to convert viewers into followers.',
    description:
      'Short-form video is the fastest organic growth channel today. From script hooks to dynamic captions, sound design, and pacing, we produce Reels people actually finish watching.',
    deliverables: [
      'Scriptwriting & viral hook ideation',
      'Dynamic editing, motion captions & color grading',
      'Trending audio & retention-first pacing',
      'Repurposing for Instagram Reels & YouTube Shorts',
    ],
    startingPrice: '₹15,000/mo',
    icon: 'Film',
    featured: true,
    active: true,
    order: 2,
  },
  {
    title: 'SEO & Local Search Growth',
    category: 'SEO',
    shortDescription:
      'Technical SEO, on-page optimization, and Google Business growth that bring compounding high-intent traffic.',
    description:
      'Stop relying solely on paid ads. We fix technical bottlenecks, target buyer-intent keywords, and rank your brand on page one of Google.',
    deliverables: [
      'Full technical & speed audit',
      'Keyword research & competitor gap analysis',
      'On-page SEO, schema & blog strategy',
      'Google Business Profile & local citations',
    ],
    startingPrice: '₹14,000/mo',
    icon: 'Search',
    featured: true,
    active: true,
    order: 3,
  },
  {
    title: 'Custom Website Development',
    category: 'Website Dev',
    shortDescription:
      'Minimal, blazing-fast, mobile-first websites engineered to convert visitors into qualified inquiries.',
    description:
      'Your website is your 24/7 sales engine. We craft bespoke Next.js & modern responsive websites with crisp UI, clean SEO structure, and integrated lead capture.',
    deliverables: [
      'Custom responsive UI/UX design',
      'Next.js / React high-speed architecture',
      'SEO-ready metadata & Core Web Vitals optimization',
      'CMS / Admin panel & WhatsApp lead integration',
    ],
    startingPrice: '₹25,000',
    icon: 'Globe',
    featured: true,
    active: true,
    order: 4,
  },
  {
    title: 'Custom Software & Web Apps',
    category: 'Software Dev',
    shortDescription:
      'Tailored SaaS MVPs, internal dashboards, CRM workflows, and API integrations built for scale.',
    description:
      'Need more than a brochure site? Our engineering team builds full-stack web applications, custom admin portals, booking engines, and business automation tools.',
    deliverables: [
      'Full-stack architecture & MongoDB database design',
      'Role-based dashboards & customer portals',
      'Payment gateway, WhatsApp & third-party APIs',
      'Deployment, monitoring & ongoing support',
    ],
    startingPrice: '₹45,000',
    icon: 'Code2',
    featured: true,
    active: true,
    order: 5,
  },
];

export const DEFAULT_PACKAGES = [
  {
    name: 'Social & Reels Starter',
    category: 'Social Media & Reels',
    price: '₹15,000',
    billingCycle: '/month',
    tagline: 'Ideal for local brands & creators building consistent organic momentum.',
    features: [
      '10 High-retention Reels (editing + hooks)',
      '6 Branded Carousels / Static Posts',
      'Instagram & Facebook account handling',
      'Monthly content calendar & analytics',
      'Bio & highlight optimization',
    ],
    isPopular: false,
    active: true,
    order: 1,
  },
  {
    name: 'Full-Stack Growth Studio',
    category: 'All-in-One Growth',
    price: '₹32,000',
    billingCycle: '/month',
    tagline: 'Our signature bundle combining Reels, Social Media & SEO for compounding leads.',
    features: [
      '16 Viral-style Reels + Story strategy',
      '10 Designed Posts / Carousels',
      'Complete On-Page & Local SEO setup',
      '4 SEO-optimized blog articles/month',
      'Google Business Profile management',
      'Bi-weekly strategy calls & ROI dashboard',
    ],
    isPopular: true,
    active: true,
    order: 2,
  },
  {
    name: 'SEO Authority Plan',
    category: 'SEO',
    price: '₹18,000',
    billingCycle: '/month',
    tagline: 'Rank higher on Google and capture ready-to-buy organic search traffic.',
    features: [
      'Deep technical SEO & Core Web Vitals fixes',
      '15+ High-intent target keywords',
      'On-page optimization & schema markup',
      'Quality backlink outreach & local citations',
      'Monthly keyword ranking & traffic report',
    ],
    isPopular: false,
    active: true,
    order: 3,
  },
  {
    name: 'Business Website Launch',
    category: 'Website & Software',
    price: '₹28,000',
    billingCycle: 'one-time',
    tagline: 'Custom-designed responsive website with Admin CMS and SEO foundation.',
    features: [
      'Up to 7 custom responsive pages',
      'Modern minimal UI + mobile optimization',
      'Admin panel to update content & packages',
      'Lead form + WhatsApp instant connect',
      'On-page SEO & speed optimization',
    ],
    isPopular: false,
    active: true,
    order: 4,
  },
  {
    name: 'Custom Software / SaaS MVP',
    category: 'Website & Software',
    price: '₹55,000',
    billingCycle: 'starting',
    tagline: 'Bespoke full-stack web apps, CRMs, booking systems & dashboards.',
    features: [
      'Full-stack Next.js + MongoDB architecture',
      'Authentication & role-based admin panels',
      'Custom workflows, billing & API integrations',
      'Scalable cloud deployment & documentation',
      '30 days post-launch technical support',
    ],
    isPopular: false,
    active: true,
    order: 5,
  },
];

export const DEFAULT_WORK_ITEMS = [
  {
    title: 'Viral Product Launch Reels Campaign',
    clientName: 'Aura Skincare Co.',
    category: 'Reels & Content',
    metricBadge: '1.8M+ Views',
    summary:
      'Scripted and edited 18 hook-driven Reels over 6 weeks, taking the brand from 4k to 38k organic followers and 4x DMs.',
    mediaUrl: 'https://instagram.com',
    thumbnailUrl: '',
    tags: ['Reels', 'Hook Scripting', 'Organic Growth'],
    featured: true,
    order: 1,
  },
  {
    title: 'Local & National SEO Turnaround',
    clientName: 'Vertex Dental Studio',
    category: 'SEO Growth',
    metricBadge: '+310% Organic Leads',
    summary:
      'Rebuilt site architecture, optimized 25 treatment pages, and ranked top 3 on Google Maps for 14 high-intent keywords.',
    mediaUrl: '',
    thumbnailUrl: '',
    tags: ['Technical SEO', 'Local SEO', 'Google Maps'],
    featured: true,
    order: 2,
  },
  {
    title: 'Minimal D2C Storefront & CMS',
    clientName: 'Kala Craft Studio',
    category: 'Website Dev',
    metricBadge: '0.8s Load Time',
    summary:
      'Designed and built a minimal custom storefront with dynamic catalog management, WhatsApp checkout, and 4.2% conversion rate.',
    mediaUrl: '',
    thumbnailUrl: '',
    tags: ['Next.js', 'UI/UX', 'MongoDB'],
    featured: true,
    order: 3,
  },
  {
    title: 'Real-Time Agency & Client CRM Portal',
    clientName: 'ScaleFlow Consulting',
    category: 'Software Dev',
    metricBadge: '12 hrs/wk Saved',
    summary:
      'Custom full-stack web portal automating client onboarding, deliverable tracking, and monthly reporting.',
    mediaUrl: '',
    thumbnailUrl: '',
    tags: ['Full-Stack', 'Dashboard', 'Automation'],
    featured: true,
    order: 4,
  },
  {
    title: 'Founder Personal Branding Reels Series',
    clientName: 'Rohan Mehta (FinTech)',
    category: 'Reels & Content',
    metricBadge: '950K Reach / 30d',
    summary:
      'High-contrast talking-head Reels with kinetic typography that generated 140+ inbound B2B consultation requests.',
    mediaUrl: 'https://instagram.com',
    thumbnailUrl: '',
    tags: ['Personal Brand', 'Motion Captions', 'LinkedIn'],
    featured: true,
    order: 5,
  },
];

export const DEFAULT_TESTIMONIALS = [
  {
    clientName: 'Aarav Kulkarni',
    roleCompany: 'Founder, Aura Skincare Co.',
    quote:
      'Charmative Digital completely transformed our Instagram Reels strategy. Within 45 days our organic views crossed 1.8M and inbound orders tripled without increasing ad spend.',
    rating: 5,
    resultTag: '3.2x Monthly Revenue',
    serviceUsed: 'Reels & Social Media',
    featured: true,
    active: true,
  },
  {
    clientName: 'Dr. Sneha Deshmukh',
    roleCompany: 'Director, Vertex Dental Studio',
    quote:
      'Clean communication, zero fluff, and real SEO numbers. We now rank #1 for our main treatments in Pune and get consistent appointments directly from Google.',
    rating: 5,
    resultTag: '#1 Google Rankings',
    serviceUsed: 'SEO & Website Dev',
    featured: true,
    active: true,
  },
  {
    clientName: 'Kabir Malhotra',
    roleCompany: 'CEO, ScaleFlow Consulting',
    quote:
      'Finding a team that handles both sharp marketing and custom software development is rare. They built our internal client dashboard ahead of schedule and it looks phenomenal.',
    rating: 5,
    resultTag: 'Custom SaaS Delivered',
    serviceUsed: 'Software Development',
    featured: true,
    active: true,
  },
];

export const DEFAULT_SITE_SETTINGS = {
  key: 'main',
  agencyName: 'Charmative Digital',
  tagline: 'Social Media, Reels, SEO & Custom Tech Studio',
  heroTitle: 'We turn attention into measurable brand growth.',
  heroSubtitle:
    'Charmative Digital helps ambitious businesses scale with scroll-stopping Reels, high-ranking SEO, conversion-focused websites, and custom software.',
  stat1Value: '12M+',
  stat1Label: 'Organic Reel Views',
  stat2Value: '90+',
  stat2Label: 'Brands & Products Shipped',
  stat3Value: '3.4x',
  stat3Label: 'Avg. Lead Growth',
  stat4Value: '98%',
  stat4Label: 'Client Retention',
  email: 'hello@charmativedigital.com',
  phone: '+91 98765 43210',
  whatsapp: '919876543210',
  location: 'Pune & Remote Worldwide',
  instagramUrl: 'https://instagram.com',
  linkedinUrl: 'https://linkedin.com',
  youtubeUrl: 'https://youtube.com',
};

let seededOnce = false;

export async function ensureSeeded() {
  await connectDB();
  if (seededOnce) return;

  const [serviceCount, packageCount, workCount, testimonialCount, settingsDoc] =
    await Promise.all([
      Service.countDocuments(),
      Package.countDocuments(),
      WorkItem.countDocuments(),
      Testimonial.countDocuments(),
      SiteSetting.findOne({ key: 'main' }),
    ]);

  if (serviceCount === 0) {
    await Service.insertMany(DEFAULT_SERVICES);
  }
  if (packageCount === 0) {
    await Package.insertMany(DEFAULT_PACKAGES);
  }
  if (workCount === 0) {
    await WorkItem.insertMany(DEFAULT_WORK_ITEMS);
  }
  if (testimonialCount === 0) {
    await Testimonial.insertMany(DEFAULT_TESTIMONIALS);
  }
  if (!settingsDoc) {
    await SiteSetting.create(DEFAULT_SITE_SETTINGS);
  }

  seededOnce = true;
}

export function serializeDoc(doc) {
  if (!doc) return null;
  const plain = typeof doc.toObject === 'function' ? doc.toObject() : doc;
  return JSON.parse(
    JSON.stringify({
      ...plain,
      _id: plain._id ? String(plain._id) : undefined,
    })
  );
}

export function serializeDocs(docs) {
  return (docs || []).map(serializeDoc);
}
