import { requireAdminPageData } from '@/lib/adminGuard';
import AdminShell from '@/components/admin/AdminShell';
import ResourceManager from '@/components/admin/ResourceManager';

export const dynamic = 'force-dynamic';

const WORK_FIELDS = [
  { name: 'title', label: 'Campaign / Project Title', required: true, placeholder: 'e.g. Viral Product Launch Reels' },
  { name: 'clientName', label: 'Client / Brand Name', placeholder: 'e.g. Aura Skincare' },
  {
    name: 'category',
    label: 'Category',
    type: 'select',
    required: true,
    defaultValue: 'Reels & Content',
    options: ['Reels & Content', 'SEO Growth', 'Website Dev', 'Software Dev'],
  },
  { name: 'metricBadge', label: 'Result Metric Badge', placeholder: 'e.g. 1.8M+ Views or #1 on Google' },
  { name: 'summary', label: 'Case Study Summary', type: 'textarea', rows: 3 },
  { name: 'mediaUrl', label: 'Reel / Live Website URL (Optional)', placeholder: 'https://instagram.com/reel/...' },
  { name: 'thumbnailUrl', label: 'Thumbnail Photo (Optional)', type: 'image' },
  { name: 'tags', label: 'Tags (comma separated)', type: 'tags', placeholder: 'Reels, Organic Growth, SEO' },
  { name: 'order', label: 'Display Order', type: 'number', defaultValue: 0 },
];

const WORK_COLUMNS = [
  { key: 'thumbnailUrl', label: 'Photo', kind: 'thumbnail' },
  { key: 'title', label: 'Project / Reel', kind: 'title', subKey: 'clientName' },
  { key: 'category', label: 'Category', kind: 'badge' },
  { key: 'metricBadge', label: 'Result Highlight', kind: 'badge' },
];

export default async function AdminWorkPage() {
  const { dbConnected, dbError, workItems } = await requireAdminPageData();

  return (
    <AdminShell
      title="Manage Reels & Portfolio"
      subtitle="Showcase viral social media reels, SEO wins, websites, and custom software."
      dbConnected={dbConnected}
      dbError={dbError}
    >
      <ResourceManager
        endpoint="/api/work"
        itemLabel="Work Item"
        initialItems={workItems}
        fields={WORK_FIELDS}
        columns={WORK_COLUMNS}
      />
    </AdminShell>
  );
}
