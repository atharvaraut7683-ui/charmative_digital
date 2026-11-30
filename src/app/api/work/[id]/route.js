import WorkItem from '@/models/WorkItem';
import { createItemHandlers } from '@/lib/crud';

export const dynamic = 'force-dynamic';

export const { PATCH, DELETE } = createItemHandlers({
  Model: WorkItem,
  notFoundLabel: 'Work item',
  transformBody: (body) => {
    const data = { ...body };
    if (body.tags !== undefined && !Array.isArray(body.tags)) {
      data.tags = String(body.tags || '')
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);
    }
    if (body.order !== undefined) data.order = Number(body.order) || 0;
    return data;
  },
});
