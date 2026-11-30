import { requireAdminPageData } from '@/lib/adminGuard';
import AdminShell from '@/components/admin/AdminShell';
import LeadsManager from '@/components/admin/LeadsManager';

export const dynamic = 'force-dynamic';

export default async function AdminLeadsPage() {
  const { dbConnected, dbError, leads } = await requireAdminPageData();

  return (
    <AdminShell
      title="Leads Inbox"
      subtitle="Track contact form inquiries and package requests saved to MongoDB."
      dbConnected={dbConnected}
      dbError={dbError}
    >
      <LeadsManager initialLeads={leads} />
    </AdminShell>
  );
}
