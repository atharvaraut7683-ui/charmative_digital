import Package from '@/models/Package';
import { createCollectionHandlers, parseLineList } from '@/lib/crud';

export const dynamic = 'force-dynamic';

function transformPackage(body, isPatch = false) {
  const data = { ...body };
  if (!isPatch || body.features !== undefined) {
    data.features = parseLineList(body.features);
  }
  if (body.order !== undefined) data.order = Number(body.order) || 0;
  return data;
}

export const { GET, POST } = createCollectionHandlers({
  Model: Package,
  defaultSort: { order: 1, createdAt: 1 },
  activeFilter: true,
  transformBody: (body) => transformPackage(body, false),
});
