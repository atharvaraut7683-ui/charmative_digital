import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import { requireAdmin } from '@/lib/auth';
import { serializeDoc, serializeDocs } from '@/lib/seed';
import Lead from '@/models/Lead';

export const dynamic = 'force-dynamic';

export async function GET() {
  const admin = await requireAdmin();
  if (!admin) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  try {
    await connectDB();
    const items = await Lead.find().sort({ createdAt: -1 }).lean();
    return NextResponse.json({ items: serializeDocs(items) });
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    await connectDB();
    const body = await request.json();
    if (!body.name || !body.email || !body.phone) {
      return NextResponse.json(
        { error: 'Name, email, and phone are required.' },
        { status: 400 }
      );
    }

    const created = await Lead.create({
      name: String(body.name).trim(),
      businessName: String(body.businessName || '').trim(),
      email: String(body.email).trim(),
      phone: String(body.phone).trim(),
      serviceInterest: String(body.serviceInterest || '').trim(),
      packageSelected: String(body.packageSelected || '').trim(),
      budget: String(body.budget || '').trim(),
      message: String(body.message || '').trim(),
      status: 'New',
    });

    return NextResponse.json(
      { ok: true, item: serializeDoc(created) },
      { status: 201 }
    );
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
