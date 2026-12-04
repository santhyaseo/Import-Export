import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DATA_FILE = path.join(__dirname, 'freelax_data.json');

// Default Rich Agro Data for Freelax International
const initialData = {
  users: [
    {
      _id: 'usr_admin_1',
      name: 'Freelax Admin',
      email: 'admin@freelax.com',
      password: '$2a$10$wEeVg0a/FpC1hPshF4P61O8QcO8q4d0fGg3K3w9Uo9i3o1l7y9U4i', // Admin@123456
      role: 'admin',
      createdAt: new Date().toISOString(),
    },
  ],
  categories: [
    {
      _id: 'cat_rice',
      name: 'Basmati & Non-Basmati Rice',
      slug: 'rice',
      description: 'Export-grade long grain Basmati, 1121, 1509, Pusa, Sugandha, and Sona Masoori with Sortex cleaning and high elongation ratio.',
      image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=800&q=80',
      featured: true,
      order: 1,
    },
    {
      _id: 'cat_wheat_grains',
      name: 'Wheat & Coarse Grains',
      slug: 'grains-wheat',
      description: 'Premium Sharbati, Lokwan, Milling Wheat, Yellow Maize, and Barley sourced from rich agricultural belts of Madhya Pradesh & Gujarat.',
      image: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&w=800&q=80',
      featured: true,
      order: 2,
    },
    {
      _id: 'cat_millets',
      name: 'Millets & Ancient Supergrains',
      slug: 'millets',
      description: 'Gluten-free nutrient-dense Pearl Millet (Bajra), Sorghum (Jowar), Finger Millet (Ragi), and Foxtail Millet for global health markets.',
      image: 'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&w=800&q=80',
      featured: true,
      order: 3,
    },
    {
      _id: 'cat_pulses',
      name: 'Pulses & Lentils',
      slug: 'pulses-lentils',
      description: 'High-protein Chickpeas (Kabuli Chana), Red Lentils, Green Moong, Black Matpe, and Pigeon Peas machine graded and polished.',
      image: 'https://images.unsplash.com/photo-1515543237350-b3eea1ec8082?auto=format&fit=crop&w=800&q=80',
      featured: true,
      order: 4,
    },
    {
      _id: 'cat_seeds_spices',
      name: 'Oil Seeds & Spices',
      slug: 'oil-seeds-spices',
      description: 'Natural & Hulled White Sesame Seeds, Cumin Seeds (Jeera), Coriander, Mustard, and Groundnuts with high oil content and purity.',
      image: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=800&q=80',
      featured: true,
      order: 5,
    },
  ],
  products: [
    {
      _id: 'prod_1121_steam_rice',
      title: '1121 Steam Basmati Rice (XXL Long Grain)',
      slug: '1121-steam-basmati-rice',
      category: 'Basmati & Non-Basmati Rice',
      categorySlug: 'rice',
      shortDescription: 'World-renowned extra long grain Indian Basmati rice with exquisite aroma, 8.35mm raw length, and non-sticky cooking perfection.',
      fullDescription: 'Freelax International proudly exports authentic 1121 Steam Basmati Rice. Sourced directly from certified paddy growers in Haryana and Punjab, this grain undergoes gentle steam processing to preserve the delicate aroma and nutrients while ensuring minimal breakage. Highly demanded across the Middle East, Europe, North America, and Gulf regions for royal biryanis and gourmet hospitality.',
      images: [
        'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=1000&q=80',
        'https://images.unsplash.com/photo-1536304929831-ee1ca9d44906?auto=format&fit=crop&w=1000&q=80',
      ],
      primaryImage: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=1000&q=80',
      originCountry: 'India (Punjab & Haryana Belt)',
      hsCode: '10063020',
      minOrderQuantity: '1x20ft Container (approx. 25 Metric Tons)',
      packagingOptions: ['5kg, 10kg, 20kg Non-Woven Bags', '25kg & 50kg PP Woven Bags', 'BOPP Bags with Buyer Custom Logo', 'Jute / Gunny Bags'],
      specifications: [
        { label: 'Grain Length (Average)', value: '8.35 mm - 8.40 mm' },
        { label: 'Moisture Content', value: 'Under 12.5% Max' },
        { label: 'Purity', value: '95% Min' },
        { label: 'Broken Grains', value: 'Under 1.0% Max' },
        { label: 'Damaged / Discolored', value: 'Under 0.5% Max' },
        { label: 'Sortex Cleaning', value: '100% Double Sortex Cleaned' },
        { label: 'Aroma', value: 'Natural Fragrant Basmati' },
        { label: 'Crop Year', value: 'Current Year Produce' },
      ],
      supplyAvailabilityNote: '1121 Steam Basmati Rice ships year-round from aged & current crop stock. Fresh paddy harvest runs from October to December, the best time to lock in annual export contracts.',
      supplyCalendar: [
        { month: 'Jan', level: 'Transition', label: 'Milling' },
        { month: 'Feb', level: 'Off-peak', label: 'Stock' },
        { month: 'Mar', level: 'Off-peak', label: 'Stock' },
        { month: 'Apr', level: 'Off-peak', label: 'Stock' },
        { month: 'May', level: 'Off-peak', label: 'Stock' },
        { month: 'Jun', level: 'Off-peak', label: 'Stock' },
        { month: 'Jul', level: 'Off-peak', label: 'Stock' },
        { month: 'Aug', level: 'Off-peak', label: 'Stock' },
        { month: 'Sep', level: 'Transition', label: 'Booking' },
        { month: 'Oct', level: 'Peak', label: 'New Crop' },
        { month: 'Nov', level: 'Peak', label: 'New Crop' },
        { month: 'Dec', level: 'Peak', label: 'New Crop' },
      ],
      featuredInSlider: true,
      isFeatured: true,
      metaTitle: '1121 Steam Basmati Rice Exporter India | Freelax International',
      metaDescription: 'Buy export quality 1121 Steam Basmati Rice from India. 8.35mm average grain length, 100% sortex clean, custom private labeling available.',
      status: 'active',
      order: 1,
    },
    {
      _id: 'prod_sharbati_wheat',
      title: 'Premium Sharbati Golden Wheat (MP Origin)',
      slug: 'premium-sharbati-golden-wheat',
      category: 'Wheat & Coarse Grains',
      categorySlug: 'grains-wheat',
      shortDescription: 'Regarded as the Queen of Wheat, Sharbati features heavy amber lustrous kernels with high gluten index and natural sweetness.',
      fullDescription: 'Cultivated in the drought-resistant, potash-rich black soils of Sehore and Vidisha in Madhya Pradesh, Sharbati wheat produces the softest and sweetest flatbreads. It is naturally golden, free from synthetic polish, and thoroughly checked by magnetic destoners and gravity separators to ensure zero foreign matter.',
      images: [
        'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&w=1000&q=80',
        'https://images.unsplash.com/photo-1543257580-7269da773bf5?auto=format&fit=crop&w=1000&q=80',
      ],
      primaryImage: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&w=1000&q=80',
      originCountry: 'India (Madhya Pradesh)',
      hsCode: '10019910',
      minOrderQuantity: '1x20ft Container (approx. 24 MT)',
      packagingOptions: ['25kg & 50kg Heavy-Duty PP Bags', 'Jute / Hessian Bags', 'Customized Multi-wall Paper Bags'],
      specifications: [
        { label: 'Protein Content', value: '12.5% - 13.5% Min' },
        { label: 'Moisture', value: '11.0% Max' },
        { label: 'Foreign Matter', value: '0.5% Max' },
        { label: 'Gluten (Wet)', value: '28% - 30% Min' },
        { label: 'Falling Number', value: '400+ Seconds' },
        { label: 'Purity', value: '99% Cleaned' },
      ],
      featuredInSlider: true,
      isFeatured: true,
      metaTitle: 'Premium Sharbati Wheat Exporter India | Freelax International',
      metaDescription: 'Source Grade-A Sharbati Wheat direct from Madhya Pradesh, India. High protein, golden grains, tested for export compliance.',
      status: 'active',
      order: 2,
    },
    {
      _id: 'prod_green_pearl_millet',
      title: 'Green Pearl Millet / Bajra (Export Grade)',
      slug: 'green-pearl-millet-bajra',
      category: 'Millets & Ancient Supergrains',
      categorySlug: 'millets',
      shortDescription: 'Rich in iron, dietary fiber, and essential amino acids, our pearl millet is machine sorted and ready for food processing & flour milling.',
      fullDescription: 'Pearl Millet (Bajra) is one of India’s most resilient and nutritional supergrains. Sourced from the sunny fields of Gujarat and Rajasthan, our Green Bajra is cleaned using modern vibration aspirators, removing all dust, chaff, and immature seeds. Perfect for traditional breads, health cereals, and animal feed manufacturing.',
      images: [
        'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&w=1000&q=80',
      ],
      primaryImage: 'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&w=1000&q=80',
      originCountry: 'India (Gujarat / Rajasthan)',
      hsCode: '10082100',
      minOrderQuantity: '1x20ft Container (approx. 25 MT)',
      packagingOptions: ['25kg & 50kg PP Bags', 'Bulk Liner Containers'],
      specifications: [
        { label: 'Moisture', value: '12% Max' },
        { label: 'Foreign Matter', value: '1% Max' },
        { label: 'Discolored / Damaged', value: '1.5% Max' },
        { label: 'Purity', value: '99% Min' },
        { label: 'Live Infestation', value: 'Nil (Phytosanitary Certified)' },
      ],
      featuredInSlider: true,
      isFeatured: true,
      metaTitle: 'Green Pearl Millet Bajra Exporter | Freelax International',
      metaDescription: 'Direct farm supplier and exporter of Indian Pearl Millet (Green Bajra). Sortex cleaned with SGS inspection.',
      status: 'active',
      order: 3,
    },
    {
      _id: 'prod_yellow_corn_maize',
      title: 'Yellow Maize / Corn (Human & Feed Grade)',
      slug: 'yellow-maize-corn',
      category: 'Wheat & Coarse Grains',
      categorySlug: 'grains-wheat',
      shortDescription: 'Uniform golden yellow dried maize grains with high starch and energy content for starch mills and poultry feed.',
      fullDescription: 'Our export quality Indian Yellow Corn is harvested, sun-dried, and screened to maintain stringent limits on aflatoxin and moisture. We cater to major importers across Southeast Asia, the Gulf, and Africa with prompt containerized and bulk vessel shipments.',
      images: [
        'https://images.unsplash.com/photo-1551754655-cd27e38d2076?auto=format&fit=crop&w=1000&q=80',
      ],
      primaryImage: 'https://images.unsplash.com/photo-1551754655-cd27e38d2076?auto=format&fit=crop&w=1000&q=80',
      originCountry: 'India (Gujarat / Karnataka)',
      hsCode: '10059000',
      minOrderQuantity: '1x20ft Container (approx. 24 MT)',
      packagingOptions: ['50kg PP Bags', 'Jumbo Bulk Bags (1000kg)'],
      specifications: [
        { label: 'Moisture', value: '13.5% - 14% Max' },
        { label: 'Aflatoxin', value: 'Under 20 PPB' },
        { label: 'Admixture', value: '1.5% Max' },
        { label: 'Broken Grains', value: '3% Max' },
        { label: 'Protein', value: '8.5% Min' },
      ],
      featuredInSlider: true,
      isFeatured: true,
      metaTitle: 'Indian Yellow Maize Corn Exporter | Freelax International',
      metaDescription: 'High quality Indian Yellow Maize with low moisture and aflatoxin control. Ideal for human consumption and feed mills.',
      status: 'active',
      order: 4,
    },
    {
      _id: 'prod_kabuli_chickpeas',
      title: 'Kabuli Chickpeas / Garbanzo Beans (Bold 42-44 Count)',
      slug: 'kabuli-chickpeas-garbanzo',
      category: 'Pulses & Lentils',
      categorySlug: 'pulses-lentils',
      shortDescription: 'Large caliber, creamy white Indian Kabuli Chickpeas with thin skin, soft cooking texture, and high nutritional density.',
      fullDescription: 'Indian Kabuli Chickpeas are celebrated worldwide for their bold grain size, uniform caliber count, and immaculate white appearance. Graded through high-precision optical sorters to eliminate split or stained seeds.',
      images: [
        'https://images.unsplash.com/photo-1515543237350-b3eea1ec8082?auto=format&fit=crop&w=1000&q=80',
      ],
      primaryImage: 'https://images.unsplash.com/photo-1515543237350-b3eea1ec8082?auto=format&fit=crop&w=1000&q=80',
      originCountry: 'India (Madhya Pradesh & Maharashtra)',
      hsCode: '07132000',
      minOrderQuantity: '1x20ft Container (approx. 24 MT)',
      packagingOptions: ['25kg & 50kg PP Bags', 'Buyer Branded Bags'],
      specifications: [
        { label: 'Count (Caliber)', value: '42-44 / 44-46 per ounce' },
        { label: 'Moisture', value: '10% - 11% Max' },
        { label: 'Purity', value: '99.5% Min' },
        { label: 'Damaged / Weeviled', value: 'Under 1% Max' },
      ],
      featuredInSlider: true,
      isFeatured: true,
      metaTitle: 'Kabuli Chickpeas Exporter India | Freelax International',
      metaDescription: 'Exporting 42-44 & 44-46 count bold Indian Kabuli Chickpeas. 100% sortex clean, certified lab tested.',
      status: 'active',
      order: 5,
    },
    {
      _id: 'prod_white_sesame_seeds',
      title: 'Natural & Hulled White Sesame Seeds (99.95% Purity)',
      slug: 'white-sesame-seeds',
      category: 'Oil Seeds & Spices',
      categorySlug: 'oil-seeds-spices',
      shortDescription: 'Export quality Gujarat Sesame Seeds with rich nutty oil flavor, mechanically hulled and auto sortex cleaned for bakery & tahini.',
      fullDescription: 'Gujarat is known as the Sesame capital of India. Freelax International supplies premium Grade Auto-Sortex Hulled Sesame Seeds (99.95% purity) and Natural White Sesame Seeds, widely utilized in confectionery, bakery, tahini paste, and gourmet seasoning.',
      images: [
        'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=1000&q=80',
      ],
      primaryImage: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=1000&q=80',
      originCountry: 'India (Gujarat)',
      hsCode: '12074090',
      minOrderQuantity: '1x20ft Container (approx. 19 MT)',
      packagingOptions: ['25kg & 50kg 4-Ply Paper Bags', 'PP Bags with inner Poly-liner'],
      specifications: [
        { label: 'Purity', value: '99.95% Auto Sortex' },
        { label: 'Oil Content', value: '48% - 50% Min' },
        { label: 'Moisture', value: '5% Max' },
        { label: 'FFA (Free Fatty Acids)', value: '1.5% Max' },
      ],
      featuredInSlider: true,
      isFeatured: true,
      metaTitle: 'White Sesame Seeds Exporter | Freelax International',
      metaDescription: 'Exporting 99.95% Hulled and Natural White Sesame Seeds from Gujarat, India. Certified microbiology and food safety.',
      status: 'active',
      order: 6,
    },
  ],
  blogs: [
    {
      _id: 'blog_1',
      title: 'Essential Guide to Sourcing Basmati Rice from India: Quality Standards & Moisture Guidelines',
      slug: 'guide-sourcing-basmati-rice-india',
      excerpt: 'Learn key parameters international grain buyers evaluate when purchasing Basmati rice: elongation ratio, moisture limits, and Sortex grading.',
      content: `### Sourcing Indian Basmati Rice: The Importer's Handbook\n\nIndia accounts for over 70% of global Basmati rice production, making it the primary hub for culinary distributors, supermarket chains, and food service companies worldwide. However, purchasing containerized agro-commodities requires thorough knowledge of grain grading.\n\n#### 1. Grain Elongation & Average Length\nGrade 1121 is celebrated for achieving an uncooked length of 8.35mm to 8.40mm, which extends up to 20mm upon cooking. Ensure your contract specifies raw length vs cooked length.\n\n#### 2. Moisture Control (Crucial for Ocean Freight)\nFor long ocean voyages across maritime corridors like the Red Sea or Cape of Good Hope, moisture content must not exceed 12.5%. High moisture levels trigger mold or weevil infestations inside sea containers.\n\n#### 3. Sortex Cleaning & Purity Certification\nAlways mandate 100% Sortex cleaned rice to eliminate discolored, black, or chalky grains. At Freelax International, pre-shipment inspections by SGS or Geo-Chem guarantee quality conformity.`,
      coverImage: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=1200&q=80',
      category: 'Agro Export Insights',
      author: 'Freelax International Market Desk',
      readTime: '5 min read',
      tags: ['Basmati Rice', 'Export Quality', 'Moisture Standards', 'Grain Logistics'],
      metaTitle: 'Basmati Rice Sourcing Guide | Freelax International',
      metaDescription: 'Everything you need to know before buying Indian Basmati Rice in bulk: grain specifications, packing, and quality checks.',
      isPublished: true,
      createdAt: new Date().toISOString(),
    },
    {
      _id: 'blog_2',
      title: 'The Global Surge in Indian Millets: Superfood Demand in the Gulf, Europe & Americas',
      slug: 'global-surge-indian-millets-superfood',
      excerpt: 'Why Pearl Millet (Bajra), Sorghum (Jowar), and Ragi are experiencing skyrocketing demand in global gluten-free and clean-label markets.',
      content: `### The International Resurgence of Millets\n\nWith global consumer preferences gravitating towards gluten-free, low-glycemic, and fiber-rich grains, Indian millets have captured the spotlight.\n\n#### Key Varieties in High Demand:\n* **Pearl Millet (Bajra):** High iron and zinc, widely utilized in bakery mixes and extruded snacks.\n* **Sorghum (Jowar):** Neutral taste, ideal for whole grain flour blends and beer brewing.\n* **Finger Millet (Ragi):** Exceptional calcium content for infant nutrition and functional sports food.\n\nAt Freelax International, we provide customized bulk packaging and strict aflatoxin controls to meet stringent EU and GCC food standards.`,
      coverImage: 'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&w=1200&q=80',
      category: 'Market Trends',
      author: 'Freelax Research Team',
      readTime: '4 min read',
      tags: ['Millets', 'Bajra', 'Gluten Free', 'Agro Trade'],
      metaTitle: 'Indian Millets Export Trends | Freelax International',
      metaDescription: 'Exploring the international surge in Bajra, Jowar, and Indian supergrains for export markets.',
      isPublished: true,
      createdAt: new Date().toISOString(),
    },
    {
      _id: 'blog_3',
      title: 'Demystifying Incoterms: FOB vs CIF for Grain & Agro Commodity Ocean Shipments',
      slug: 'demystifying-incoterms-fob-vs-cif-grain-export',
      excerpt: 'A clear breakdown of Free on Board (FOB) vs Cost, Insurance & Freight (CIF) to calculate accurate landed costs for grain imports.',
      content: `### Selecting the Right Incoterm for Your Agro Shipments\n\nNavigating international trade contracts requires complete clarity on risk transfer and freight liability.\n\n#### FOB (Free On Board - Indian Ports)\nUnder FOB Mundra or Kandla, Freelax International handles customs clearance, phytosanitary certificates, and container loading onto the vessel. The buyer manages ocean freight and destination clearance.\n\n#### CIF (Cost, Insurance & Freight)\nUnder CIF (e.g. CIF Jebel Ali, CIF Rotterdam, CIF Singapore), we handle freight bookings and marine transit insurance up to your destination port, giving buyers price certainty.`,
      coverImage: 'https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=1200&q=80',
      category: 'Export Logistics',
      author: 'Freelax Logistics Team',
      readTime: '6 min read',
      tags: ['Incoterms', 'FOB', 'CIF', 'Freight Logistics'],
      metaTitle: 'FOB vs CIF in Grain Export | Freelax International',
      metaDescription: 'Master agro commodity import costs: comprehensive comparison of FOB and CIF terms for global buyers.',
      isPublished: true,
      createdAt: new Date().toISOString(),
    },
  ],
  leads: [
    {
      _id: 'lead_1',
      name: 'Ahmed Al Mansoor',
      email: 'a.mansoor@gulfgrains.ae',
      phone: '+971 50 123 4567',
      company: 'Gulf Grains Trading LLC',
      country: 'United Arab Emirates',
      productInquired: '1121 Steam Basmati Rice (XXL Long Grain)',
      quantityNeeded: '4x20ft Containers (100 MT)',
      targetPort: 'Jebel Ali Port, Dubai',
      message: 'Looking for 1121 Steam Basmati Rice 8.35mm in 25kg BOPP bags with our private brand. Please quote CIF Jebel Ali with payment terms 100% LC.',
      status: 'New',
      notes: 'High priority lead from Dubai distributor. Followed up on WhatsApp.',
      createdAt: new Date().toISOString(),
    },
    {
      _id: 'lead_2',
      name: 'David Robertson',
      email: 'drobertson@agriimportsuk.co.uk',
      phone: '+44 7700 900123',
      company: 'Robertson Agri Trading Ltd',
      country: 'United Kingdom',
      productInquired: 'Natural & Hulled White Sesame Seeds',
      quantityNeeded: '1x20ft Container (19 MT)',
      targetPort: 'Felixstowe Port, UK',
      message: 'Need 99.95% Hulled Sesame Seeds with EU pesticide compliance certificate. Please email COA and FOB Mundra price.',
      status: 'In Progress',
      notes: 'Lab certificate sent via email.',
      createdAt: new Date(Date.now() - 86400000).toISOString(),
    },
  ],
  homeSection: {
    seo: {
      metaTitle: 'Freelax International | Premium Grain & Agro Commodity Exporter',
      metaDescription: 'Leading exporter of Basmati Rice, Sharbati Wheat, Bajra, Millets, Pulses, and Sesame Seeds from India to global destinations.',
      metaKeywords: 'grain export, agro commodities, basmati rice export, wheat exporter india, millets exporter, freelax international',
    },
    hero: {
      badge: '  Trusted Global Agro Export Partner',
      title: 'Premium Quality Grains & Agro Commodities Exported Worldwide',
      subtitle: 'Connecting international markets with certified Indian agricultural produce. Double Sortex cleaned, moisture-controlled, and shipped on fast ocean routes.',
      primaryCtaText: 'Explore Commodities',
      primaryCtaLink: '/products',
      secondaryCtaText: 'Request Quick Quote',
      secondaryCtaLink: '/contact',
      stats: [
        { value: '25+', label: 'Countries Served' },
        { value: '50K+', label: 'Metric Tons Exported' },
        { value: '99.8%', label: 'Purity Standard' },
        { value: '100%', label: 'FSSAI & APEDA Certified' },
      ],
    },
    featuresGrid: {
      title: 'Why Global Importers Choose Freelax International',
      subtitle: 'Direct farm sourcing, optical sortex processing, and prompt customs documentation from India’s top maritime ports.',
      items: [
        {
          title: 'Direct Farm Procurement',
          description: 'Sourced directly from verified farming clusters in Gujarat, Punjab, and MP ensuring farm freshness and fair pricing.',
          icon: 'Wheat',
        },
        {
          title: 'Advanced Sortex Cleaning',
          description: 'Dual-camera optical grading, destoners, and magnetic separators ensure 99.8%+ purity without foreign matter.',
          icon: 'ShieldCheck',
        },
        {
          title: 'Custom Brand Packaging',
          description: 'Available in 10kg, 25kg, 50kg PP, BOPP, Non-Woven, and Jute bags tailored with your private brand artwork.',
          icon: 'Package',
        },
        {
          title: 'Prompt Port Dispatch',
          description: 'Quick clearance and container stuffing at Mundra, Kandla, and Nhava Sheva ports with real-time bill of lading tracking.',
          icon: 'Ship',
        },
      ],
    },
    exportProcess: {
      title: 'Our Step-by-Step Export Process',
      subtitle: 'A transparent, verified workflow from buyer inquiry to clean vessel discharge — built for international importers.',
      steps: [
        {
          step: '01',
          title: 'Inquiry & Specification Alignment',
          subtitle: 'Buyer Requirement Intake',
          description: 'Share your required grain grade, crop year, moisture limit, purity %, packaging preference (25kg/50kg PP, BOPP, Jute), and discharge port (FOB/CIF).',
          deliverable: 'Written Quotation & Spec Sheet',
          timeline: 'Within 24 Hours',
        },
        {
          step: '02',
          title: 'Physical Sample Dispatch & Lab COA',
          subtitle: 'Quality Validation',
          description: 'We air-courier physical batch samples accompanied by an official Certificate of Analysis (COA) detailing grain length, moisture, and purity metrics.',
          deliverable: 'DHL/FedEx Sample & Lab COA',
          timeline: '3 - 5 Working Days',
        },
        {
          step: '03',
          title: 'Contract Signing & Commercial Terms',
          subtitle: 'Mutual Trade Confirmation',
          description: 'Issuance of Proforma Invoice (PI) and Sales Contract outlining Incoterms (FOB Mundra, CIF Jebel Ali, CFR Rotterdam), payment terms (LC / TT), and schedule.',
          deliverable: 'Signed International Sales Contract',
          timeline: '1 - 2 Working Days',
        },
        {
          step: '04',
          title: 'Direct Farm Procurement & Optical Sortex',
          subtitle: 'Origin Sourcing & Processing',
          description: 'Lot procurement from certified clusters in Punjab, MP & Gujarat, processed via mechanical destoners and double-camera optical Sortex sorting (99.8% purity).',
          deliverable: 'Sortex Quality Audit & Lot Traceability',
          timeline: '4 - 7 Working Days',
        },
        {
          step: '05',
          title: 'Custom Packaging & SGS Inspection',
          subtitle: 'Private Label & Independent Audit',
          description: 'Bagging in buyer-branded PP, BOPP, or Jute bags followed by independent SGS / Bureau Veritas inspection for weight, grade, and moisture compliance.',
          deliverable: 'SGS Inspection & Packing Slips',
          timeline: '2 - 3 Working Days',
        },
        {
          step: '06',
          title: 'Phytosanitary, Customs & Ocean Dispatch',
          subtitle: 'Port Loading & Document Release',
          description: 'Fumigation, Plant Quarantine Phytosanitary clearance, container stuffing at Mundra/Kandla/JNPT, and prompt release of Bill of Lading & bank documents.',
          deliverable: 'Original B/L, Phyto & COO Set',
          timeline: 'Vessel Departure',
        },
      ],
    },
    certificationsSection: {
      badge: 'Verified Indian Export Registrations & Trade Documentation',
      title: 'Verified Indian Export Registrations & Trade Documentation',
      subtitle: 'Registered, audited, and certified by apex Government of India export authorities and international food safety councils.',
    },
    blogsSection: {
      badge: 'Trade Knowledge & Export Blogs',
      title: 'Related Export Blogs',
      subtitle: 'Practical guides on grain quality standards, global market trends, and ocean logistics.',
      maxDisplay: 3,
      isVisible: true,
    },
    faqs: [
      {
        question: 'What is the Minimum Order Quantity (MOQ) for grain export?',
        answer: 'Our standard MOQ is 1 Full Container Load (1x20ft FCL), carrying roughly 20 to 25 Metric Tons depending on the crop density. Mixed container options are available upon special request.',
      },
      {
        question: 'What payment terms do you accept for overseas trade?',
        answer: 'We accept 100% Irrevocable Confirmed Letter of Credit (L/C at Sight) from prime international banks, or Telegraphic Transfer (30% advance T/T and 70% against scanned original shipping documents & B/L).',
      },
      {
        question: 'Do you provide third-party pre-shipment inspection (SGS / BV)?',
        answer: 'Yes, we facilitate independent third-party inspection through SGS, Bureau Veritas, Geo-Chem, or Cotecna for quality, weight, moisture, and container seal verification.',
      },
      {
        question: 'Can you supply products under our own private label / logo?',
        answer: 'Yes, we offer complete OEM private labeling in customized BOPP, Non-Woven, and PP bags printed with your brand logo, barcodes, nutrition facts, and multi-language requirements.',
      },
    ],
  },
  certifications: [
    {
      _id: 'cert_apeda',
      id: 1,
      title: 'APEDA Registered Exporter',
      shortCode: 'APEDA',
      authority: 'Ministry of Commerce & Industry, Govt. of India',
      badge: 'Mandatory Export Apex',
      regNumber: 'RCMC / APEDA / AGRO-2026',
      logoUrl: '',
      description: 'Authorized exporter of Basmati Rice, coarse grains, and agricultural produce under the Agricultural & Processed Food Products Export Development Authority.',
      scope: 'Basmati Rice, Wheat, Millets, Pulses & Grains',
      highlights: ['Authorized RCMC Exporter', 'Basmati Traceability Certified', 'Direct Port Clearance'],
      isActive: true,
      order: 1,
    },
    {
      _id: 'cert_fssai',
      id: 2,
      title: 'FSSAI Central Export License',
      shortCode: 'FSSAI',
      authority: 'Food Safety & Standards Authority of India',
      badge: 'Food Safety Law',
      regNumber: 'LIC. 1072600000XXXX',
      logoUrl: '',
      description: 'Central Food Safety licensing upholding hygienic processing, storage, Sortex grading, and international food-grade packaging.',
      scope: 'Food Grade Storage, Sortex & Export Packing',
      highlights: ['Central Export License', 'Periodic Hygiene Audits', 'Zero Adulteration Guarantee'],
      isActive: true,
      order: 2,
    },
    {
      _id: 'cert_dgft',
      id: 3,
      title: 'DGFT Import-Export Code (IEC)',
      shortCode: 'DGFT IEC',
      authority: 'Directorate General of Foreign Trade, India',
      badge: 'Customs & Trade ID',
      regNumber: 'IEC / AABCFXXXXK',
      logoUrl: '',
      description: 'Foundational international trade identification registered with Indian Customs (ICEGATE) for global containerized sea exports.',
      scope: 'All Global Export Consignments',
      highlights: ['ICEGATE Customs Registered', 'LUT / GST Export Compliant', 'Bank Realization Verified'],
      isActive: true,
      order: 3,
    },
    {
      _id: 'cert_spices',
      id: 4,
      title: 'Spices Board India (CRES)',
      shortCode: 'SPICES BOARD',
      authority: 'Ministry of Commerce & Industry, India',
      badge: 'Oilseeds & Spices',
      regNumber: 'CRES / SB / GJ-2026',
      logoUrl: '',
      description: 'Accredited Certificate of Registration as Exporter of Spices for sesame seeds, cumin, coriander, and specialty agro seeds.',
      scope: 'Sesame Seeds, Cumin, Mustard & Spices',
      highlights: ['EU & US Quality Standards', 'Aflatoxin & MRL Audited', 'Official Spice Council Member'],
      isActive: true,
      order: 4,
    },
    {
      _id: 'cert_iso',
      id: 5,
      title: 'ISO 22000:2018 FSMS',
      shortCode: 'ISO 22000',
      authority: 'International Organization for Standardization',
      badge: 'Global Quality System',
      regNumber: 'ISO-22000-FSMS-2026',
      logoUrl: '',
      description: 'International Food Safety Management System ensuring hazard controls and complete batch traceability from farm gate to sea port.',
      scope: 'End-to-End Processing & Supply Chain',
      highlights: ['Global FSMS Standard', 'Batch Lot Traceability', 'Audit-Ready Operations'],
      isActive: true,
      order: 5,
    },
    {
      _id: 'cert_haccp',
      id: 6,
      title: 'HACCP Certified Facility',
      shortCode: 'HACCP',
      authority: 'Codex Alimentarius / WHO-FAO Standard',
      badge: 'Hazard Control',
      regNumber: 'HACCP-CC-2026',
      logoUrl: '',
      description: 'Critical control point monitoring across optical Sortex color sorting, magnetic metal separation, destoning, and bagging lines.',
      scope: 'Sortex Cleaning & Packaging Lines',
      highlights: ['Magnetic Separation', 'Foreign Matter Removal', 'Microbial Safety'],
      isActive: true,
      order: 6,
    },
    {
      _id: 'cert_phyto',
      id: 7,
      title: 'Phytosanitary & Plant Quarantine',
      shortCode: 'PHYTO PQ',
      authority: 'Directorate of Plant Protection, Govt. of India',
      badge: 'Biosecurity Clearance',
      regNumber: 'PQ-PHYTO-PER-SHIPMENT',
      logoUrl: '',
      description: 'Official consignment-wise biosecurity certification and container fumigation confirming zero live pests or quarantine weeds.',
      scope: 'Issued Per Ocean Container Dispatch',
      highlights: ['Zero Live Infestation', 'Certified Fumigation', 'Destination Port Approved'],
      isActive: true,
      order: 7,
    },
    {
      _id: 'cert_sgs',
      id: 8,
      title: 'SGS / Bureau Veritas Audited',
      shortCode: 'SGS COA',
      authority: 'Independent Pre-Shipment Surveyors',
      badge: '3rd Party Lab COA',
      regNumber: 'SGS / BV / GEO-CHEM',
      logoUrl: '',
      description: 'Pre-shipment independent inspection for container seal, weight, moisture content, grain length, and lab COA verification.',
      scope: 'Buyer-Nominated Container Inspection',
      highlights: ['Moisture & Purity COA', 'Weight & Stuffing Audit', 'Trusted Worldwide'],
      isActive: true,
      order: 8,
    },
  ],
  schemaSettings: {
    organizationSchema: {
      name: 'Freelax International',
      legalName: 'Freelax International Exim LLP',
      url: 'https://freelaxinternational.com',
      logo: 'https://freelaxinternational.com/logo.png',
      email: 'export@freelaxinternational.com',
      telephone: '+91 98765 43210',
      address: {
        streetAddress: 'APMC Market Yard, Highway Road',
        addressLocality: 'Unjha / Ahmedabad',
        addressRegion: 'Gujarat',
        postalCode: '384170',
        addressCountry: 'IN',
      },
      sameAs: [
        'https://www.linkedin.com/company/freelax-international',
        'https://twitter.com/freelax_exim',
      ],
      isActive: true,
    },
    websiteSchema: {
      name: 'Freelax International',
      alternateName: 'Freelax Agro Commodities Exim',
      url: 'https://freelaxinternational.com',
      searchUrlTemplate: 'https://freelaxinternational.com/products?search={search_term_string}',
      isActive: true,
    },
    customSchemas: [
      {
        id: 'sch_org_main',
        title: 'Freelax Global Exporter Organization Schema',
        schemaType: 'Organization',
        targetPage: 'all',
        isActive: true,
        description: 'Global organization knowledge graph for Google search bot',
        rawJsonLd: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          "name": "Freelax International",
          "url": "https://freelaxinternational.com",
          "logo": "https://freelaxinternational.com/logo.png",
          "description": "Leading Indian exporter of agricultural commodities, Basmati rice, Sharbati wheat, Bajra millets, and sesame seeds.",
          "telephone": "+91 98765 43210",
          "email": "export@freelaxinternational.com",
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "APMC Market Yard, Highway Road",
            "addressLocality": "Ahmedabad",
            "addressRegion": "Gujarat",
            "postalCode": "384170",
            "addressCountry": "IN"
          }
        }, null, 2),
      },
      {
        id: 'sch_faq_home',
        title: 'Homepage FAQs Schema (FAQPage)',
        schemaType: 'FAQPage',
        targetPage: 'home',
        isActive: true,
        description: 'Rich snippet FAQ schema for Google Search results carousel',
        rawJsonLd: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": [
            {
              "@type": "Question",
              "name": "What is the Minimum Order Quantity (MOQ) for grain export?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Our standard MOQ is 1 Full Container Load (1x20ft FCL), carrying roughly 20 to 25 Metric Tons."
              }
            },
            {
              "@type": "Question",
              "name": "What payment terms do you accept for overseas trade?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "We accept 100% Irrevocable Confirmed Letter of Credit (L/C at Sight) and Advance T/T against B/L copy."
              }
            }
          ]
        }, null, 2),
      },
    ],
  },
  ctaBanners: [
    {
      _id: 'cta_global_main',
      id: 1,
      badge: 'Immediate Proforma & CIF Rates',
      title: 'Ready to Source Premium Indian Grains for Your Market?',
      subtitle: 'Connect directly with our export desk. Share your target discharge port, grade specification, and preferred private-label packaging for a prompt quote within 24 hours.',
      primaryButtonText: 'Send RFQ Inquiry Now',
      primaryButtonLink: '/contact',
      secondaryButtonText: 'Browse Full Catalog',
      secondaryButtonLink: '/products',
      targetPage: 'all',
      themeVariant: 'forest',
      isActive: true,
      order: 1,
    },
    {
      _id: 'cta_single_product',
      id: 2,
      badge: 'Direct Bulk Container Export',
      title: 'Need Samples, SGS Lab COA or Custom Packaging for This Commodity?',
      subtitle: 'We supply 20ft & 40ft FCL shipments from Mundra, Kandla, and Nhava Sheva ports under FOB, CFR, and CIF terms with custom buyer branding.',
      primaryButtonText: 'Request Product Proforma Quote',
      primaryButtonLink: '/contact',
      secondaryButtonText: 'View All Export Products',
      secondaryButtonLink: '/products',
      targetPage: 'single-product',
      themeVariant: 'forest',
      isActive: true,
      order: 2,
    },
  ],
};

// In-Memory store initialized with saved file or initialData
let currentStore = { ...initialData };

const loadFromFile = () => {
  try {
    if (fs.existsSync(DATA_FILE)) {
      const raw = fs.readFileSync(DATA_FILE, 'utf-8');
      const parsed = JSON.parse(raw);
      let needsSave = false;

      if (!parsed.certifications || parsed.certifications.length === 0) {
        parsed.certifications = initialData.certifications;
        needsSave = true;
      }
      if (!parsed.ctaBanners || parsed.ctaBanners.length === 0) {
        parsed.ctaBanners = initialData.ctaBanners;
        needsSave = true;
      }
      if (Array.isArray(parsed.products)) {
        const defaultCal = initialData.products[0].supplyCalendar;
        parsed.products = parsed.products.map((p) => {
          if (!p.supplyCalendar || p.supplyCalendar.length === 0) {
            needsSave = true;
            return {
              ...p,
              supplyAvailabilityNote:
                p.supplyAvailabilityNote ||
                `${p.title} ships year-round from inspected warehouse stock. Peak new-crop arrival is the optimal window to lock in annual export contracts.`,
              supplyCalendar: defaultCal,
            };
          }
          return p;
        });
      }
      if (!parsed.homeSection) {
        parsed.homeSection = initialData.homeSection;
        needsSave = true;
      } else {
        if (!parsed.homeSection.certificationsSection) {
          parsed.homeSection.certificationsSection = initialData.homeSection.certificationsSection;
          needsSave = true;
        }
        if (!parsed.homeSection.blogsSection) {
          parsed.homeSection.blogsSection = initialData.homeSection.blogsSection;
          needsSave = true;
        }
        if (!parsed.homeSection.exportProcess?.steps?.[0]?.timeline) {
          parsed.homeSection.exportProcess = initialData.homeSection.exportProcess;
          needsSave = true;
        }
      }

      currentStore = parsed;
      if (needsSave) saveToFile();
    } else {
      saveToFile();
    }
  } catch (err) {
    console.warn('Could not load data file, using defaults', err.message);
  }
};

const saveToFile = () => {
  try {
    fs.writeFileSync(DATA_FILE, JSON.stringify(currentStore, null, 2), 'utf-8');
  } catch (err) {
    console.error('Error saving store file:', err.message);
  }
};

loadFromFile();

export const getStore = () => currentStore;

export const updateStore = (updater) => {
  currentStore = updater(currentStore);
  saveToFile();
  return currentStore;
};

export const resetStore = () => {
  currentStore = JSON.parse(JSON.stringify(initialData));
  saveToFile();
  return currentStore;
};
