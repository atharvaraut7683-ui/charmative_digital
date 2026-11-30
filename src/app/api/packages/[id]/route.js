import Package from '@/models/Package';
import { createItemHandlers, parseLineList } from '@/lib/crud';

export const dynamic = 'force-dynamic';

export const { PATCH, DELETE } = createItemHandlers({
  Model: Package,
  notFoundLabel: 'Package',
  transformBody: (body) => {
    const data = { ...body };
    if (body.features !== undefined) {
      data.features = parseLineList(body.features);
    }
    if (body.order !== undefined) data.order = Number(body.order) || 0;
    return data;
  },
});
