import mongoose from 'mongoose';

const homeSectionSchema = new mongoose.Schema(
  {
    // SEO Settings
    seo: {
      metaTitle: { type: String, default: 'Freelax International | Premium Grain & Agro Commodity Exporter' },
      metaDescription: { type: String, default: 'Leading exporter of premium Basmati Rice, Wheat, Millets, Pulses, and Agro commodities from India to global destinations.' },
      metaKeywords: { type: String, default: 'grain export, agro commodities, basmati rice export, wheat exporter india, millets exporter, freelax international' },
    },

    // Hero Section
    hero: {
      badge: { type: String, default: '  Trusted Global Agro Export Partner' },
      title: { type: String, default: 'Premium Quality Grains & Agro Commodities Exported Worldwide' },
      subtitle: { type: String, default: 'Connecting international markets with the finest agricultural produce from certified farms with rigorous quality inspection and fast ocean freight.' },
      primaryCtaText: { type: String, default: 'Explore Commodities' },
      primaryCtaLink: { type: String, default: '/products' },
      secondaryCtaText: { type: String, default: 'Request Quick Quote' },
      secondaryCtaLink: { type: String, default: '/contact' },
      stats: [
        { value: { type: String, default: '25+' }, label: { type: String, default: 'Countries Served' } },
        { value: { type: String, default: '50K+' }, label: { type: String, default: 'Metric Tons Exported' } },
        { value: { type: String, default: '99.8%' }, label: { type: String, default: 'Purity Standard' } },
        { value: { type: String, default: '100%' }, label: { type: String, default: 'FSSAI & APEDA Certified' } },
      ],
    },

    // Why Choose Us / Features Grid
    featuresGrid: {
      title: { type: String, default: 'Why Global Importers Choose Freelax International' },
      subtitle: { type: String, default: 'Uncompromising agricultural quality, transparent logistics, and direct farm sourcing.' },
      items: [
        {
          title: { type: String, default: 'Certified Farm Sourcing' },
          description: { type: String, default: 'Direct procurement from certified contract farming networks ensuring maximum freshness and traceability.' },
          icon: { type: String, default: 'Wheat' },
        },
        {
          title: { type: String, default: 'Advanced Cleaning & Sorting' },
          description: { type: String, default: 'Optical sortex grading and laboratory moisture testing ensuring international export-grade standards.' },
          icon: { type: String, default: 'ShieldCheck' },
        },
        {
          title: { type: String, default: 'Custom Export Packaging' },
          description: { type: String, default: 'Available in 10kg, 25kg, 50kg PP, BOPP, Jute, and customized private labelling for overseas brands.' },
          icon: { type: String, default: 'Package' },
        },
        {
          title: { type: String, default: 'Smooth Port Logistics' },
          description: { type: String, default: 'Seamless FOB, CIF, CFR shipments from Mundra, Kandla, and Nhava Sheva ports with complete documentation.' },
          icon: { type: String, default: 'Ship' },
        },
      ],
    },

    // Process / Steps
    exportProcess: {
      title: { type: String, default: 'Our Streamlined 4-Step Export Process' },
      subtitle: { type: String, default: 'From farm to container loading, every step is audited for global compliance.' },
      steps: [
        { step: { type: String, default: '01' }, title: { type: String, default: 'Inquiry & Specifications' }, description: { type: String, default: 'Share your grade, packing, and port requirement for competitive CIF/FOB pricing.' } },
        { step: { type: String, default: '02' }, title: { type: String, default: 'Sample Approval & Lab Testing' }, description: { type: String, default: 'We dispatch physical samples along with certified lab analysis report.' } },
        { step: { type: String, default: '03' }, title: { type: String, default: 'Processing & Packaging' }, description: { type: String, default: 'Commodities sorted, cleaned, fumigated, and packed with buyer branding.' } },
        { step: { type: String, default: '04' }, title: { type: String, default: 'Customs & Port Dispatch' }, description: { type: String, default: 'Phytosanitary inspection, BL release, and prompt ocean vessel tracking.' } },
      ],
    },

    // FAQs Accordion
    faqs: [
      {
        question: { type: String, default: 'What is the Minimum Order Quantity (MOQ) for grain export?' },
        answer: { type: String, default: 'Our standard MOQ is 1 Full Container Load (1x20ft FCL), which carries approximately 20 to 25 Metric Tons depending on the grain type.' },
      },
      {
        question: { type: String, default: 'What payment terms does Freelax International accept?' },
        answer: { type: String, default: 'We accept 100% Irrevocable Confirmed Letter of Credit (L/C at Sight) and Advance T/T (Telegraphic Transfer) against Copy B/L.' },
      },
      {
        question: { type: String, default: 'Do you provide third-party inspection (SGS / Bureau Veritas)?' },
        answer: { type: String, default: 'Yes, we provide pre-shipment quality, quantity, and weight inspection certificates from SGS, Bureau Veritas, or Geo-Chem as requested by the buyer.' },
      },
      {
        question: { type: String, default: 'Can we get private label packaging with our company logo?' },
        answer: { type: String, default: 'Absolutely. We offer customized BOPP, Non-Woven, and PP woven bags with your brand name, barcode, and language requirements.' },
      },
    ],
  },
  { timestamps: true }
);

export default mongoose.models.HomeSection || mongoose.model('HomeSection', homeSectionSchema);
