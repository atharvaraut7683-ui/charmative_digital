import Testimonial from '@/models/Testimonial';
import { createItemHandlers } from '@/lib/crud';

export const dynamic = 'force-dynamic';

export const { PATCH, DELETE } = createItemHandlers({
  Model: Testimonial,
  notFoundLabel: 'Testimonial',
  transformBody: (body) => {
    const data = { ...body };
    if (body.rating !== undefined) {
      data.rating = Math.min(5, Math.max(1, Number(body.rating) || 5));
    }
    return data;
  },
});
