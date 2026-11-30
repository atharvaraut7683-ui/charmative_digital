import { requireAdminPageData } from '@/lib/adminGuard';
import AdminShell from '@/components/admin/AdminShell';
import ResourceManager from '@/components/admin/ResourceManager';

export const dynamic = 'force-dynamic';

const TESTIMONIAL_FIELDS = [
  { name: 'clientName', label: 'Client Name', required: true, placeholder: 'e.g. Aarav Kulkarni' },
  { name: 'roleCompany', label: 'Role & Company', required: true, placeholder: 'e.g. Founder, Aura Skincare' },
  { name: 'quote', label: 'Client Testimonial Quote', type: 'textarea', required: true, rows: 3 },
  { name: 'rating', label: 'Rating (1 to 5)', type: 'number', min: 1, max: 5, defaultValue: 5 },
  { name: 'resultTag', label: 'Result Tag (Optional)', placeholder: 'e.g. 3.2x Revenue' },
  { name: 'serviceUsed', label: 'Service Used', placeholder: 'e.g. Reels & SEO' },
  { name: 'active', label: 'Visible on public website', type: 'boolean', defaultValue: true },
];

const TESTIMONIAL_COLUMNS = [
  { key: 'clientName', label: 'Client', kind: 'title', subKey: 'roleCompany' },
  { key: 'rating', label: 'Rating', kind: 'stars' },
  { key: 'resultTag', label: 'Result', kind: 'badge' },
  { key: 'active', label: 'Status', kind: 'status', trueLabel: 'Active', falseLabel: 'Hidden' },
];

export default async function AdminTestimonialsPage() {
  const { dbConnected, dbError, testimonials } = await requireAdminPageData();

  return (
    <AdminShell
      title="Manage Testimonials"
      subtitle="Add, edit, or hide verified client reviews shown on the website."
      dbConnected={dbConnected}
      dbError={dbError}
    >
      <ResourceManager
        endpoint="/api/testimonials"
        itemLabel="Testimonial"
        initialItems={testimonials}
        fields={TESTIMONIAL_FIELDS}
        columns={TESTIMONIAL_COLUMNS}
      />
    </AdminShell>
  );
}
