import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import { requireAdmin } from '@/lib/auth';
import { ensureSeeded, serializeDoc } from '@/lib/seed';
import SiteSetting from '@/models/SiteSetting';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    await ensureSeeded();
    const settings = await SiteSetting.findOne({ key: 'main' }).lean();
    return NextResponse.json({ item: serializeDoc(settings) });
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

export async function PATCH(request) {
  const admin = await requireAdmin();
  if (!admin) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    await connectDB();
    const body = await request.json();
    delete body._id;
    delete body.key;

    const updated = await SiteSetting.findOneAndUpdate(
      { key: 'main' },
      { $set: body },
      { new: true, upsert: true, runValidators: true }
    ).lean();

    return NextResponse.json({ item: serializeDoc(updated) });
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 400 });
  }
}
