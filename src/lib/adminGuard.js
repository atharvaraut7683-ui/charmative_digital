import { redirect } from 'next/navigation';
import { getAdminSession } from '@/lib/auth';
import { getAdminData } from '@/lib/data';

export async function requireAdminPageData() {
  const session = await getAdminSession();
  if (!session) {
    redirect('/admin/login');
  }
  const data = await getAdminData();
  return { session, ...data };
}
