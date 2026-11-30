import Testimonial from '@/models/Testimonial';
import { createCollectionHandlers } from '@/lib/crud';

export const dynamic = 'force-dynamic';

export const { GET, POST } = createCollectionHandlers({
  Model: Testimonial,
  defaultSort: { createdAt: -1 },
  activeFilter: true,
  transformBody: (body) => ({
    ...body,
    rating: Math.min(5, Math.max(1, Number(body.rating) || 5)),
  }),
});
