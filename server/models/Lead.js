import mongoose from 'mongoose';

const leadSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String, default: '' },
    company: { type: String, default: '' },
    country: { type: String, default: 'India' },
    productInquired: { type: String, default: 'General Inquiry' },
    quantityNeeded: { type: String, default: '' },
    targetPort: { type: String, default: '' },
    message: { type: String, required: true },
    status: {
      type: String,
      enum: ['New', 'In Progress', 'Quotation Sent', 'Closed', 'Archived'],
      default: 'New',
    },
    notes: { type: String, default: '' },
  },
  { timestamps: true }
);

export default mongoose.models.Lead || mongoose.model('Lead', leadSchema);
