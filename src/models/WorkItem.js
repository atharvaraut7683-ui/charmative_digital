import mongoose from 'mongoose';

const WorkItemSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    clientName: { type: String, default: '' },
    category: {
      type: String,
      required: true,
      enum: ['Reels & Content', 'SEO Growth', 'Website Dev', 'Software Dev'],
      default: 'Reels & Content',
    },
    metricBadge: { type: String, default: '' },
    summary: { type: String, default: '' },
    mediaUrl: { type: String, default: '' },
    thumbnailUrl: { type: String, default: '' },
    tags: { type: [String], default: [] },
    featured: { type: Boolean, default: true },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export default mongoose.models.WorkItem ||
  mongoose.model('WorkItem', WorkItemSchema);
