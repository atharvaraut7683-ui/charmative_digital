import mongoose from 'mongoose';

const LeadSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    businessName: { type: String, default: '' },
    email: { type: String, required: true, trim: true },
    phone: { type: String, required: true, trim: true },
    serviceInterest: { type: String, default: '' },
    packageSelected: { type: String, default: '' },
    budget: { type: String, default: '' },
    message: { type: String, default: '' },
    status: {
      type: String,
      enum: ['New', 'Contacted', 'Closed'],
      default: 'New',
    },
  },
  { timestamps: true }
);

export default mongoose.models.Lead || mongoose.model('Lead', LeadSchema);
