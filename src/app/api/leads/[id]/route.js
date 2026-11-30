import Lead from '@/models/Lead';
import { createItemHandlers } from '@/lib/crud';

export const dynamic = 'force-dynamic';

export const { PATCH, DELETE } = createItemHandlers({
  Model: Lead,
  notFoundLabel: 'Lead',
});
