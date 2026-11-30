import mongoose from 'mongoose';

const ServiceSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    category: {
      type: String,
      required: true,
      enum: [
        'Social Media',
        'Reels & Content',
        'SEO',
        'Website Dev',
        'Software Dev',
      ],
      default: 'Social Media',
    },
    shortDescription: { type: String, required: true, trim: true },
    description: { type: String, default: '' },
    deliverables: { type: [String], default: [] },
    startingPrice: { type: String, default: '' },
    icon: { type: String, default: 'Sparkles' },
    featured: { type: Boolean, default: true },
    active: { type: Boolean, default: true },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export default mongoose.models.Service ||
  mongoose.model('Service', ServiceSchema);
