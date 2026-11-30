import mongoose from 'mongoose';

const PackageSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    category: {
      type: String,
      required: true,
      enum: [
        'Social Media & Reels',
        'SEO',
        'Website & Software',
        'All-in-One Growth',
      ],
      default: 'Social Media & Reels',
    },
    price: { type: String, required: true, trim: true },
    billingCycle: { type: String, default: '/month' },
    tagline: { type: String, default: '' },
    features: { type: [String], default: [] },
    isPopular: { type: Boolean, default: false },
    active: { type: Boolean, default: true },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export default mongoose.models.Package ||
  mongoose.model('Package', PackageSchema);
