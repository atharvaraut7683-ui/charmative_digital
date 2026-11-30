import {
  DEFAULT_PACKAGES,
  DEFAULT_SERVICES,
  DEFAULT_SITE_SETTINGS,
  DEFAULT_TESTIMONIALS,
  DEFAULT_WORK_ITEMS,
  ensureSeeded,
  serializeDoc,
  serializeDocs,
} from '@/lib/seed';
import Service from '@/models/Service';
import Package from '@/models/Package';
import WorkItem from '@/models/WorkItem';
import Testimonial from '@/models/Testimonial';
import Lead from '@/models/Lead';
import SiteSetting from '@/models/SiteSetting';

function withFallbackIds(items, prefix) {
  return items.map((item, idx) => ({
    ...item,
    _id: `${prefix}-${idx + 1}`,
  }));
}

export async function getPublicData() {
  try {
    await ensureSeeded();
    const [services, packages, workItems, testimonials, settingsDoc] =
      await Promise.all([
        Service.find({ active: true }).sort({ order: 1, createdAt: 1 }).lean(),
        Package.find({ active: true }).sort({ order: 1, createdAt: 1 }).lean(),
        WorkItem.find().sort({ order: 1, createdAt: -1 }).lean(),
        Testimonial.find({ active: true }).sort({ createdAt: -1 }).lean(),
        SiteSetting.findOne({ key: 'main' }).lean(),
      ]);

    return {
      dbConnected: true,
      services: serializeDocs(services),
      packages: serializeDocs(packages),
      workItems: serializeDocs(workItems),
      testimonials: serializeDocs(testimonials),
      settings: serializeDoc(settingsDoc) || DEFAULT_SITE_SETTINGS,
    };
  } catch (err) {
    console.warn('[MongoDB fallback in getPublicData]:', err?.message || err);
    return {
      dbConnected: false,
      dbError: err?.message || 'MongoDB not connected',
      services: withFallbackIds(DEFAULT_SERVICES, 'srv'),
      packages: withFallbackIds(DEFAULT_PACKAGES, 'pkg'),
      workItems: withFallbackIds(DEFAULT_WORK_ITEMS, 'wrk'),
      testimonials: withFallbackIds(DEFAULT_TESTIMONIALS, 'tst'),
      settings: DEFAULT_SITE_SETTINGS,
    };
  }
}

export async function getAdminData() {
  try {
    await ensureSeeded();
    const [services, packages, workItems, testimonials, leads, settingsDoc] =
      await Promise.all([
        Service.find().sort({ order: 1, createdAt: 1 }).lean(),
        Package.find().sort({ order: 1, createdAt: 1 }).lean(),
        WorkItem.find().sort({ order: 1, createdAt: -1 }).lean(),
        Testimonial.find().sort({ createdAt: -1 }).lean(),
        Lead.find().sort({ createdAt: -1 }).lean(),
        SiteSetting.findOne({ key: 'main' }).lean(),
      ]);

    return {
      dbConnected: true,
      services: serializeDocs(services),
      packages: serializeDocs(packages),
      workItems: serializeDocs(workItems),
      testimonials: serializeDocs(testimonials),
      leads: serializeDocs(leads),
      settings: serializeDoc(settingsDoc) || DEFAULT_SITE_SETTINGS,
    };
  } catch (err) {
    return {
      dbConnected: false,
      dbError: err?.message || 'Unable to connect to MongoDB',
      services: [],
      packages: [],
      workItems: [],
      testimonials: [],
      leads: [],
      settings: DEFAULT_SITE_SETTINGS,
    };
  }
}
