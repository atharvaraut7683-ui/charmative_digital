import { requireAdminPageData } from '@/lib/adminGuard';
import AdminShell from '@/components/admin/AdminShell';
import SettingsManager from '@/components/admin/SettingsManager';

export const dynamic = 'force-dynamic';

export default async function AdminSettingsPage() {
  const { dbConnected, dbError, settings } = await requireAdminPageData();

  return (
    <AdminShell
      title="Site Settings"
      subtitle="Customize your hero copy, agency stats, contact channels, and social links."
      dbConnected={dbConnected}
      dbError={dbError}
    >
      <SettingsManager initialSettings={settings} />
    </AdminShell>
  );
}
