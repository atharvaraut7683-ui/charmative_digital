import mongoose from 'mongoose';

const TestimonialSchema = new mongoose.Schema(
  {
    clientName: { type: String, required: true, trim: true },
    roleCompany: { type: String, required: true, trim: true },
    quote: { type: String, required: true, trim: true },
    rating: { type: Number, default: 5, min: 1, max: 5 },
    resultTag: { type: String, default: '' },
    serviceUsed: { type: String, default: '' },
    featured: { type: Boolean, default: true },
    active: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export default mongoose.models.Testimonial ||
  mongoose.model('Testimonial', TestimonialSchema);
