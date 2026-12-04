import mongoose from 'mongoose';

const schemaItemSchema = new mongoose.Schema({
  title: { type: String, required: true },
  schemaType: {
    type: String,
    enum: ['Organization', 'Product', 'FAQPage', 'Article', 'BreadcrumbList', 'WebSite', 'Custom'],
    default: 'Custom',
  },
  targetPage: {
    type: String,
    enum: ['all', 'home', 'products', 'single-product', 'blogs', 'single-blog', 'about', 'contact'],
    default: 'all',
  },
  rawJsonLd: { type: String, required: true },
  isActive: { type: Boolean, default: true },
  description: { type: String, default: '' },
});

const schemaSettingSchema = new mongoose.Schema(
  {
    organizationSchema: {
      name: { type: String, default: 'Freelax International' },
      legalName: { type: String, default: 'Freelax International Exim LLP' },
      url: { type: String, default: 'https://freelaxinternational.com' },
      logo: { type: String, default: 'https://freelaxinternational.com/logo.png' },
      email: { type: String, default: 'export@freelaxinternational.com' },
      telephone: { type: String, default: '+91 98765 43210' },
      address: {
        streetAddress: { type: String, default: 'APMC Market Yard, Highway Road' },
        addressLocality: { type: String, default: 'Unjha / Ahmedabad' },
        addressRegion: { type: String, default: 'Gujarat' },
        postalCode: { type: String, default: '384170' },
        addressCountry: { type: String, default: 'IN' },
      },
      sameAs: [{ type: String }],
      isActive: { type: Boolean, default: true },
    },
    websiteSchema: {
      name: { type: String, default: 'Freelax International' },
      alternateName: { type: String, default: 'Freelax Agro Exim' },
      url: { type: String, default: 'https://freelaxinternational.com' },
      searchUrlTemplate: { type: String, default: 'https://freelaxinternational.com/products?search={search_term_string}' },
      isActive: { type: Boolean, default: true },
    },
    customSchemas: [schemaItemSchema],
  },
  { timestamps: true }
);

export default mongoose.models.SchemaSetting || mongoose.model('SchemaSetting', schemaSettingSchema);
