import { requireAdminPageData } from '@/lib/adminGuard';
import AdminShell from '@/components/admin/AdminShell';
import ResourceManager from '@/components/admin/ResourceManager';

export const dynamic = 'force-dynamic';

const PACKAGE_FIELDS = [
  { name: 'name', label: 'Package Name', required: true, placeholder: 'e.g. Full-Stack Growth Studio' },
  {
    name: 'category',
    label: 'Category',
    type: 'select',
    required: true,
    defaultValue: 'Social Media & Reels',
    options: [
      'Social Media & Reels',
      'SEO',
      'Website & Software',
      'All-in-One Growth',
    ],
  },
  { name: 'price', label: 'Price', required: true, placeholder: 'e.g. ₹25,000' },
  { name: 'billingCycle', label: 'Billing Cycle', defaultValue: '/month', placeholder: '/month or one-time' },
  { name: 'tagline', label: 'Short Tagline', type: 'textarea', rows: 2, placeholder: 'Who this plan is best for' },
  {
    name: 'features',
    label: 'Included Features (one per line)',
    type: 'lines',
    rows: 5,
    placeholder: '15 High-retention Reels\nOn-page & Local SEO\nMonthly analytics report',
  },
  { name: 'order', label: 'Display Order', type: 'number', defaultValue: 0 },
  { name: 'isPopular', label: 'Highlight as "Most Popular"', type: 'boolean', defaultValue: false },
  { name: 'active', label: 'Visible on public website', type: 'boolean', defaultValue: true },
];

const PACKAGE_COLUMNS = [
  { key: 'name', label: 'Package', kind: 'title', subKey: 'tagline' },
  { key: 'category', label: 'Category', kind: 'badge' },
  { key: 'price', label: 'Price', kind: 'price', subKey: 'billingCycle' },
  { key: 'isPopular', label: 'Featured', kind: 'status', trueLabel: 'Popular', falseLabel: 'Standard' },
  { key: 'active', label: 'Status', kind: 'status', trueLabel: 'Active', falseLabel: 'Hidden' },
];

export default async function AdminPackagesPage() {
  const { dbConnected, dbError, packages } = await requireAdminPageData();

  return (
    <AdminShell
      title="Manage Packages"
      subtitle="Customize pricing tiers, included deliverables, and featured plans."
      dbConnected={dbConnected}
      dbError={dbError}
    >
      <ResourceManager
        endpoint="/api/packages"
        itemLabel="Package"
        initialItems={packages}
        fields={PACKAGE_FIELDS}
        columns={PACKAGE_COLUMNS}
      />
    </AdminShell>
  );
}
