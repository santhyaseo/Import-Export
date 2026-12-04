import mongoose from 'mongoose';

const productSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    category: { type: String, required: true },
    categorySlug: { type: String, required: true },
    shortDescription: { type: String, default: '' },
    fullDescription: { type: String, default: '' },
    images: [{ type: String }],
    primaryImage: { type: String, default: '' },
    
    // Agro Export Specifics
    originCountry: { type: String, default: 'India' },
    hsCode: { type: String, default: '' },
    minOrderQuantity: { type: String, default: '1x20ft Container (approx 20-25 MT)' },
    packagingOptions: [{ type: String }],
    
    // Technical Grain Specs
    specifications: [
      {
        label: { type: String },
        value: { type: String },
      },
    ],
    
    // Featured in Hero sub slider
    featuredInSlider: { type: Boolean, default: true },
    isFeatured: { type: Boolean, default: true },
    
    // SEO fields
    metaTitle: { type: String, default: '' },
    metaDescription: { type: String, default: '' },
    
    status: { type: String, enum: ['active', 'draft'], default: 'active' },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export default mongoose.models.Product || mongoose.model('Product', productSchema);
