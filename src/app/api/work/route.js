import WorkItem from '@/models/WorkItem';
import { createCollectionHandlers, parseLineList } from '@/lib/crud';

export const dynamic = 'force-dynamic';

export const { GET, POST } = createCollectionHandlers({
  Model: WorkItem,
  defaultSort: { order: 1, createdAt: -1 },
  activeFilter: false,
  transformBody: (body) => ({
    ...body,
    tags: Array.isArray(body.tags)
      ? body.tags
      : String(body.tags || '')
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean),
    order: Number(body.order) || 0,
  }),
});
