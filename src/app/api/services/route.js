import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import { ensureSeeded, serializeDoc, serializeDocs } from '@/lib/seed';
import { requireAdmin } from '@/lib/auth';
import Service from '@/models/Service';

export const dynamic = 'force-dynamic';

export async function GET(request) {
  try {
    await ensureSeeded();
    const { searchParams } = new URL(request.url);
    const all = searchParams.get('all') === 'true';
    const filter = all ? {} : { active: true };
    const items = await Service.find(filter).sort({ order: 1, createdAt: 1 }).lean();
    return NextResponse.json({ items: serializeDocs(items) });
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

export async function POST(request) {
  const admin = await requireAdmin();
  if (!admin) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    await connectDB();
    const body = await request.json();
    const deliverables = Array.isArray(body.deliverables)
      ? body.deliverables
      : String(body.deliverables || '')
          .split('\n')
          .map((s) => s.trim())
          .filter(Boolean);

    const created = await Service.create({
      title: body.title,
      category: body.category || 'Social Media',
      shortDescription: body.shortDescription,
      description: body.description || '',
      deliverables,
      startingPrice: body.startingPrice || '',
      icon: body.icon || 'Sparkles',
      featured: body.featured !== undefined ? Boolean(body.featured) : true,
      active: body.active !== undefined ? Boolean(body.active) : true,
      order: Number(body.order) || 0,
    });

    return NextResponse.json({ item: serializeDoc(created) }, { status: 201 });
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 400 });
  }
}
