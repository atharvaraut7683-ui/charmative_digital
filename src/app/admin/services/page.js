import { requireAdminPageData } from '@/lib/adminGuard';
import AdminShell from '@/components/admin/AdminShell';
import ResourceManager from '@/components/admin/ResourceManager';

export const dynamic = 'force-dynamic';

const SERVICE_FIELDS = [
  { name: 'title', label: 'Service Title', required: true, placeholder: 'e.g. Reels & Short-Form Content' },
  {
    name: 'category',
    label: 'Category',
    type: 'select',
    required: true,
    defaultValue: 'Social Media',
    options: [
      'Social Media',
      'Reels & Content',
      'SEO',
      'Website Dev',
      'Software Dev',
    ],
  },
  {
    name: 'shortDescription',
    label: 'Short Description',
    type: 'textarea',
    required: true,
    rows: 2,
    placeholder: 'Concise 1-2 line overview shown on service cards',
  },
  {
    name: 'deliverables',
    label: 'Deliverables (one per line)',
    type: 'lines',
    rows: 4,
    placeholder: 'Scriptwriting & hook ideation\n12 Reels editing per month\nMonthly analytics',
  },
  { name: 'startingPrice', label: 'Starting Price', placeholder: 'e.g. ₹15,000/mo' },
  {
    name: 'icon',
    label: 'Icon',
    type: 'select',
    defaultValue: 'Sparkles',
    options: ['Share2', 'Film', 'Search', 'Globe', 'Code2', 'TrendingUp', 'Sparkles', 'Layers'],
  },
  { name: 'order', label: 'Display Order', type: 'number', defaultValue: 0 },
  { name: 'active', label: 'Visible on public website', type: 'boolean', defaultValue: true },
];

const SERVICE_COLUMNS = [
  { key: 'title', label: 'Service', kind: 'title', subKey: 'shortDescription' },
  { key: 'category', label: 'Category', kind: 'badge' },
  { key: 'startingPrice', label: 'Starting Price', kind: 'price' },
  { key: 'active', label: 'Status', kind: 'status', trueLabel: 'Active', falseLabel: 'Hidden' },
];

export default async function AdminServicesPage() {
  const { dbConnected, dbError, services } = await requireAdminPageData();

  return (
    <AdminShell
      title="Manage Services"
      subtitle="Add, edit, or hide digital marketing, SEO, website, and software services."
      dbConnected={dbConnected}
      dbError={dbError}
    >
      <ResourceManager
        endpoint="/api/services"
        itemLabel="Service"
        initialItems={services}
        fields={SERVICE_FIELDS}
        columns={SERVICE_COLUMNS}
      />
    </AdminShell>
  );
}
