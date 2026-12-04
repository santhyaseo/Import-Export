import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Wheat,
  ShieldCheck,
  Package,
  Ship,
  Globe,
  ArrowRight,
  ChevronDown,
  CheckCircle2,
  Clock,
  Sparkles,
  PhoneCall,
  Award,
  FileCheck,
  Search,
  MessageSquare,
  BadgeCheck,
  Building2,
  Layers,
  Check,
} from 'lucide-react';
import { HeroProductSlider } from '../components/HeroProductSlider';
import { InteractiveProcessStepper } from '../components/InteractiveProcessStepper';
import { CertificationMarquee } from '../components/CertificationMarquee';
import { SeoHelmet } from '../components/SeoHelmet';
import { api } from '../services/api';

export const Home = () => {
  const [homeData, setHomeData] = useState(null);
  const [blogs, setBlogs] = useState([]);
  const [certifications, setCertifications] = useState([]);
  const [activeFaq, setActiveFaq] = useState(null);
  const [activeTabQuality, setActiveTabQuality] = useState('quality'); // quality, traceability, communication
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [homeRes, blogRes, certRes] = await Promise.all([
          api.getHomeData(),
          api.getBlogs(),
          api.getCertifications(),
        ]);
        if (homeRes.success) setHomeData(homeRes.data);
        if (blogRes.success) setBlogs(blogRes.data);
        if (certRes.success) setCertifications(certRes.data);
      } catch (err) {
        console.warn('Error fetching homepage data:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const hero = homeData?.hero || {
    badge: 'Trusted Global Agro Export Partner',
    title: 'Premium Quality Grains & Agro Commodities Exported Worldwide',
    subtitle:
      'Connecting international markets with certified Indian agricultural produce. Double Sortex cleaned, moisture-controlled, and shipped on fast ocean routes.',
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
  };

  const faqs = homeData?.faqs || [
    {
      question: 'What is the Minimum Order Quantity (MOQ) for grain export?',
      answer: 'Our standard MOQ is 1 Full Container Load (1x20ft FCL), carrying roughly 20 to 25 Metric Tons depending on the crop density. Mixed container options are available upon special request.',
    },
    {
      question: 'What payment terms does Freelax International accept for overseas trade?',
      answer: 'We accept 100% Irrevocable Confirmed Letter of Credit (L/C at Sight) from prime international banks, or Telegraphic Transfer (30% advance T/T and 70% against scanned original shipping documents & B/L).',
    },
    {
      question: 'Do you provide third-party pre-shipment inspection (SGS / BV / Geo-Chem)?',
      answer: 'Yes, we facilitate independent third-party inspection through SGS, Bureau Veritas, Geo-Chem, or Cotecna for quality, weight, moisture, and container seal verification.',
    },
    {
      question: 'Can you supply products under our own private label / logo?',
      answer: 'Yes, we offer complete OEM private labeling in customized BOPP, Non-Woven, and PP bags printed with your brand logo, barcodes, nutrition facts, and multi-language requirements.',
    },
  ];

  // SECTION 3: Why Choose Us Data (spicesoriginexim.com reference)
  const whyChooseUsCards = [
    {
      title: 'Origin-Focused Sourcing',
      description: 'We do not source from open brokers. Each commodity is procured directly from certified farm clusters in Punjab, MP, and Gujarat celebrated for peak harvest quality.',
      icon: 'Wheat',
      highlight: 'Direct Farm Gate',
    },
    {
      title: 'Double Sortex & Lab Inspection',
      description: 'Every consignment passes through dual-camera optical color sorters, mechanical destoners, and in-house moisture checks before third-party inspection.',
      icon: 'ShieldCheck',
      highlight: '99.8% Purity Standard',
    },
    {
      title: 'Custom Packaging to Brief',
      description: 'From 5kg retail packs to 25kg/50kg PP, BOPP, and heavy Jute bags, we print your brand logo, regulatory barcodes, and destination language specifications.',
      icon: 'Package',
      highlight: 'Private Label Ready',
    },
    {
      title: 'Complete Export Documentation',
      description: 'We provide full compliance packages including Phytosanitary Certificates, Certificate of Origin, Form-A, Fumigation, and Bill of Lading with zero delays.',
      icon: 'FileCheck',
      highlight: 'APEDA & Customs Cleared',
    },
    {
      title: 'Transparent B2B Communication',
      description: 'Clear commercial terms, written specification sheets, and daily photo/video updates from container stuffing to ocean vessel departure.',
      icon: 'MessageSquare',
      highlight: '24/7 Export Desk',
    },
    {
      title: 'Flexible International Incoterms',
      description: 'Competitive price quotes on FOB Mundra/Nhava Sheva, CFR, or CIF destination port with prompt container freight bookings with major liners.',
      icon: 'Ship',
      highlight: 'FOB, CFR & CIF',
    },
  ];

  // SECTION 5: Three Core Agro Categories (farmstoflavour.com reference)
  const threeCoreCategories = [
    {
      id: 'rice-pillar',
      title: 'Basmati & Premium Long Grains',
      tagline: 'World-Renowned Culinary Rice Varieties',
      slug: 'rice',
      image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=800&q=80',
      specs: [
        { label: 'Key Grades', value: '1121 Steam, 1509 Sella, Pusa, Sugandha' },
        { label: 'Raw Length', value: '8.35 mm – 8.40 mm Average' },
        { label: 'Moisture', value: 'Under 12.5% Max (Transit Safe)' },
        { label: 'Cleanliness', value: '100% Double Sortex Cleaned' },
      ],
      description: 'Sourced from the fertile Himalayan river basins of Punjab and Haryana, featuring delicate aroma, elongation upon cooking, and fluffy non-sticky grains.',
    },
    {
      id: 'wheat-millets-pillar',
      title: 'Sharbati Wheat & Ancient Millets',
      tagline: 'Nutritious Golden Grains & Superfoods',
      slug: 'grains-wheat',
      image: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&w=800&q=80',
      specs: [
        { label: 'Key Grains', value: 'Sharbati MP Wheat, Green Pearl Millet (Bajra)' },
        { label: 'Protein Range', value: '12.5% – 13.5% Natural Gluten' },
        { label: 'Crop Origin', value: 'Madhya Pradesh & Gujarat Belt' },
        { label: 'Nutrients', value: 'High Iron, Dietary Fiber, Gluten-Free Options' },
      ],
      description: 'Known as the Queen of Wheat, Sharbati features heavy golden amber grains, complemented by machine-cleaned Green Bajra tailored for international flour mills.',
    },
    {
      id: 'pulses-oilseeds-pillar',
      title: 'High-Protein Pulses & Oilseeds',
      tagline: 'Mechanically Graded Chickpeas & Sesame',
      slug: 'oil-seeds-spices',
      image: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=800&q=80',
      specs: [
        { label: 'Key Produce', value: 'Natural & Hulled Sesame, Kabuli Chickpeas' },
        { label: 'Purity Level', value: '99.95% Auto Sortex Purity' },
        { label: 'Oil / Protein', value: '48% – 50% Natural Oil Content' },
        { label: 'Caliber Count', value: 'Bold 42-44 / 44-46 count garbanzo' },
      ],
      description: 'Gujarat is India’s hub for high-oil white sesame seeds and bold chickpeas, sorted under rigorous bacteriological and aflatoxin controls for bakery and tahini.',
    },
  ];

  return (
    <div className="bg-[#F7F5EC] min-h-screen">
      <SeoHelmet
        title={homeData?.seo?.metaTitle || 'Freelax International | Premium Grain & Agro Commodity Exporter'}
        description={homeData?.seo?.metaDescription}
        keywords={homeData?.seo?.metaKeywords}
      />

      {/* 1. HERO SECTION: Full-Bleed Global Export Map Background (Dark Forest Green Gradient Overlay) */}
      <section className="relative overflow-hidden bg-[#123D2B] text-white py-16 sm:py-20 lg:py-28">
        {/* Background World Export Map Image (Watermark-Free) */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-[1.02]"
          style={{ backgroundImage: "url('/images/global-export-map.jpg')" }}
          aria-hidden="true"
        ></div>

        {/* Rich Forest Green Left-to-Right Gradient Overlay for crisp text readability while keeping India & routes bright */}
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#0d2d20]/95 via-[#123D2B]/80 to-[#123D2B]/25"
          aria-hidden="true"
        ></div>
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#0d2d20]/80 via-transparent to-[#0d2d20]/40"
          aria-hidden="true"
        ></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-2xl space-y-6">
            {/* Eyebrow Location / Export Badge */}
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#F3EBDD]">
              <span>{hero.badge}</span>
            </div>

            {/* Main Serif Heading */}
            <h1 className="text-3xl sm:text-5xl lg:text-[54px] font-black text-white tracking-tight font-serif leading-[1.12]">
              {hero.title}
            </h1>

            {/* Subtitle */}
            <p className="text-sm sm:text-base text-[#E5EDE5]/90 leading-relaxed max-w-xl">
              {hero.subtitle}
            </p>

            {/* Dual CTA Buttons */}
            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
              <Link
                to={hero.primaryCtaLink || '/products'}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl font-bold text-sm text-[#123D2B] bg-[#F3EBDD] hover:bg-[#E5D8C4] shadow-md transition-all active:scale-[0.98]"
              >
                <span>{hero.primaryCtaText}</span>
                <ArrowRight className="w-4 h-4 text-[#123D2B]" />
              </Link>

              <Link
                to={hero.secondaryCtaLink || '/contact'}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl font-bold text-sm text-white bg-[#123D2B]/70 hover:bg-[#1F6848] border border-white/25 backdrop-blur-xs shadow-md transition-all active:scale-[0.98]"
              >
                <PhoneCall className="w-4 h-4" />
                <span>{hero.secondaryCtaText}</span>
              </Link>
            </div>

            {/* Subtle Horizontal Divider & Bottom Export Highlights Row (Like Reference Screenshot) */}
            <div className="pt-8 mt-6 border-t border-white/15 grid grid-cols-2 sm:grid-cols-4 gap-5 text-left">
              <div>
                <div className="text-sm sm:text-base font-bold text-[#F3EBDD] font-serif">APEDA</div>
                <div className="text-[11px] text-[#ccd8cc] mt-0.5">Govt. Certified Exporter</div>
              </div>
              <div>
                <div className="text-sm sm:text-base font-bold text-[#F3EBDD] font-serif">Double Sortex</div>
                <div className="text-[11px] text-[#ccd8cc] mt-0.5">Optical Grade Purity</div>
              </div>
              <div>
                <div className="text-sm sm:text-base font-bold text-[#F3EBDD] font-serif">Mundra & JNPT</div>
                <div className="text-[11px] text-[#ccd8cc] mt-0.5">Direct Port Loading</div>
              </div>
              <div>
                <div className="text-sm sm:text-base font-bold text-[#F3EBDD] font-serif">FOB / CIF</div>
                <div className="text-[11px] text-[#ccd8cc] mt-0.5">Global FCL Containers</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. TRUSTED BY GLOBAL FOOD BRANDS & IMPORTERS (Stats Showcase) */}
      <section className="py-14 bg-white border-y border-[#DCE5DC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <span className="text-xs font-bold uppercase tracking-widest text-[#1F6848] block mb-1">
              International Footprint & Trade Networks
            </span>
            <h2 className="text-2xl sm:text-4xl font-black text-[#26352C] tracking-tight font-serif">
              Trusted by Global Food Brands & Importers
            </h2>
            <p className="text-xs sm:text-sm text-[#59645C] mt-2">
              Supplying supermarket chains, packaging houses, flour mills, and ethnic food distributors across 25+ countries worldwide.
            </p>
          </div>

          {/* 4 Stats Cards Row (As requested by user from 2nd screenshot) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {hero.stats?.map((stat, idx) => (
              <div
                key={idx}
                className="bg-[#F7F5EC] p-6 sm:p-7 rounded-2xl border border-[#DCE5DC] shadow-soft hover:shadow-elevated hover:border-[#1F6848] transition-all text-center flex flex-col justify-center items-center group"
              >
                <div className="text-3xl sm:text-4xl font-black text-[#123D2B] font-serif group-hover:scale-105 transition-transform duration-200">
                  {stat.value}
                </div>
                <div className="text-xs sm:text-sm text-[#26352C] font-bold mt-1.5 tracking-tight">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. WHY CHOOSE US (spicesoriginexim.com reference) */}
      <section className="section-alternate py-16 px-4 sm:px-6 lg:px-8 border-b border-[#DCE5DC]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-[#1F6848] block mb-2">
              A Dependable Export Partner
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-[#26352C] tracking-tight font-serif">
              Why Choose Freelax International
            </h2>
            <p className="text-sm text-[#59645C] mt-2">
              Instead of generic trade promises, here are our exact operational commitments to international buyers, food processors, and commodity traders.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {whyChooseUsCards.map((card, idx) => (
              <div
                key={idx}
                className="bg-white p-6 rounded-3xl border border-[#DCE5DC] shadow-soft hover:shadow-elevated transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded-2xl bg-[#E5EDE5] flex items-center justify-center text-[#1F6848]">
                      {card.icon === 'Wheat' && <Wheat className="w-6 h-6" />}
                      {card.icon === 'ShieldCheck' && <ShieldCheck className="w-6 h-6" />}
                      {card.icon === 'Package' && <Package className="w-6 h-6" />}
                      {card.icon === 'FileCheck' && <FileCheck className="w-6 h-6" />}
                      {card.icon === 'MessageSquare' && <MessageSquare className="w-6 h-6" />}
                      {card.icon === 'Ship' && <Ship className="w-6 h-6" />}
                    </div>
                    <span className="text-[10px] font-bold uppercase tracking-wider bg-[#F3EBDD] text-[#123D2B] px-2.5 py-1 rounded-md">
                      {card.highlight}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-[#26352C] mb-2">{card.title}</h3>
                  <p className="text-xs text-[#59645C] leading-relaxed mb-4">{card.description}</p>
                </div>

                <div className="pt-3 border-t border-[#DCE5DC]/60 flex items-center gap-1.5 text-xs font-bold text-[#1F6848]">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Guaranteed Contract Delivery</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. OUR STEP-BY-STEP PROCESS: MONKEYLINKS-STYLE VERTICAL TIMELINE (Dynamic Steps) */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <InteractiveProcessStepper
          title={homeData?.exportProcess?.title}
          subtitle={homeData?.exportProcess?.subtitle}
          steps={homeData?.exportProcess?.steps}
        />
      </section>

      {/* 5. THREE CORE AGRO CATEGORIES (farmstoflavour.com reference) */}
      <section className="section-alternate py-16 px-4 sm:px-6 lg:px-8 border-y border-[#DCE5DC]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-[#1F6848] block mb-2">
              Primary Export Portfolio
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-[#26352C] tracking-tight font-serif">
              Three Core Agro Categories
            </h2>
            <p className="text-sm text-[#59645C] mt-2">
              Our export infrastructure is specialized around India's three most demanded agricultural pillars, procured directly from certified farm zones.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {threeCoreCategories.map((pillar) => (
              <div
                key={pillar.id}
                className="bg-white rounded-3xl border border-[#DCE5DC] shadow-soft hover:shadow-elevated transition-all flex flex-col justify-between overflow-hidden group"
              >
                <div>
                  {/* Visual Header */}
                  <div className="relative h-56 overflow-hidden bg-gray-100">
                    <img
                      src={pillar.image}
                      alt={pillar.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                    <div className="absolute bottom-4 left-4 right-4">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#F3EBDD] bg-[#123D2B]/90 px-2 py-0.5 rounded">
                        Core Category Pillar
                      </span>
                      <h3 className="text-xl font-black text-white mt-1 drop-shadow-sm">
                        {pillar.title}
                      </h3>
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="p-6 space-y-4">
                    <p className="text-xs text-[#59645C] leading-relaxed">
                      {pillar.description}
                    </p>

                    {/* Technical Specs Matrix */}
                    <div className="bg-[#F7F5EC] p-3.5 rounded-2xl border border-[#DCE5DC] space-y-2 text-xs">
                      {pillar.specs.map((s, idx) => (
                        <div key={idx} className="flex justify-between items-center py-0.5 border-b border-[#DCE5DC]/60 last:border-none">
                          <span className="text-[#59645C] font-medium">{s.label}:</span>
                          <span className="font-bold text-[#26352C] text-right">{s.value}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="p-6 pt-0">
                  <Link
                    to={`/category/${pillar.slug}`}
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-bold text-xs text-[#123D2B] bg-[#F3EBDD] hover:bg-[#E5D8C4] border border-[#d6c7b0] transition shadow-xs group-hover:shadow"
                  >
                    <span>Explore {pillar.title} Range</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. PRODUCTS SLIDER (Directly after Three Core Categories as requested!) */}
      <HeroProductSlider />

      {/* 7. QUALITY, TRACEABILITY & CLEAR B2B COMMUNICATION (farmstoflavour.com reference) */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-[#1F6848] block mb-2">
            The Freelax Standard
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-[#26352C] tracking-tight font-serif">
            Quality, Traceability & Clear B2B Communication
          </h2>
          <p className="text-sm text-[#59645C] mt-2">
            We eliminate ambiguity in international trade through rigorous laboratory grading, single-origin farm traceability, and direct transparent B2B service.
          </p>
        </div>

        {/* 3 Strategic Tabs */}
        <div className="flex justify-center mb-8">
          <div className="bg-white p-1.5 rounded-2xl border border-[#DCE5DC] shadow-soft flex flex-wrap gap-2">
            <button
              onClick={() => setActiveTabQuality('quality')}
              className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition flex items-center gap-2 ${
                activeTabQuality === 'quality'
                  ? 'bg-[#123D2B] text-white shadow-sm'
                  : 'text-[#59645C] hover:text-[#26352C]'
              }`}
            >
              <ShieldCheck className="w-4 h-4" />
              <span>1. Uncompromising Quality</span>
            </button>
            <button
              onClick={() => setActiveTabQuality('traceability')}
              className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition flex items-center gap-2 ${
                activeTabQuality === 'traceability'
                  ? 'bg-[#123D2B] text-white shadow-sm'
                  : 'text-[#59645C] hover:text-[#26352C]'
              }`}
            >
              <Globe className="w-4 h-4" />
              <span>2. Origin Traceability</span>
            </button>
            <button
              onClick={() => setActiveTabQuality('communication')}
              className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition flex items-center gap-2 ${
                activeTabQuality === 'communication'
                  ? 'bg-[#123D2B] text-white shadow-sm'
                  : 'text-[#59645C] hover:text-[#26352C]'
              }`}
            >
              <MessageSquare className="w-4 h-4" />
              <span>3. Clear B2B Communication</span>
            </button>
          </div>
        </div>

        {/* Tab Content Display */}
        <div className="bg-white rounded-3xl border border-[#DCE5DC] shadow-soft p-6 sm:p-10">
          {activeTabQuality === 'quality' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center animate-in fade-in duration-300">
              <div className="lg:col-span-7 space-y-4 text-xs sm:text-sm text-[#59645C] leading-relaxed">
                <span className="text-xs font-bold uppercase tracking-wider text-[#1F6848] block">
                  Purity, Moisture & Sortex Precision
                </span>
                <h3 className="text-2xl font-bold text-[#26352C] font-serif">
                  Laboratory Testing at Every Handling Stage
                </h3>
                <p>
                  We prioritize natural color, high elongation, moisture stability (under 12.5% max), and low foreign matter limits (under 0.1%). Every grain batch is sorted using dual-camera optical CCD Sortex machinery that detects and ejects chalky, discolored, or broken kernels.
                </p>
                <div className="grid grid-cols-2 gap-3 pt-2">
                  <div className="p-3.5 rounded-xl bg-[#E5EDE5] border border-[#DCE5DC]">
                    <div className="font-bold text-[#123D2B]">100% Sortex Clean</div>
                    <div className="text-[11px] text-[#59645C]">Zero foreign seeds or stones</div>
                  </div>
                  <div className="p-3.5 rounded-xl bg-[#E5EDE5] border border-[#DCE5DC]">
                    <div className="font-bold text-[#123D2B]">Pre-Shipment SGS</div>
                    <div className="text-[11px] text-[#59645C]">Independent laboratory inspection</div>
                  </div>
                </div>
              </div>
              <div className="lg:col-span-5">
                <img
                  src="https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=700&q=80"
                  alt="Quality Lab Sorting"
                  className="rounded-2xl w-full h-64 object-cover border border-[#DCE5DC]"
                />
              </div>
            </div>
          )}

          {activeTabQuality === 'traceability' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center animate-in fade-in duration-300">
              <div className="lg:col-span-7 space-y-4 text-xs sm:text-sm text-[#59645C] leading-relaxed">
                <span className="text-xs font-bold uppercase tracking-wider text-[#1F6848] block">
                  From Harvest Soil to Sea Container
                </span>
                <h3 className="text-2xl font-bold text-[#26352C] font-serif">
                  Documented Chain of Custody
                </h3>
                <p>
                  International buyers demand absolute transparency on pesticide residues, crop year, and regional authenticity. Our farm procurement is organized across verified grower alliances in Punjab (Basmati), Madhya Pradesh (Sharbati Wheat), and Gujarat (Millets & Sesame). Every export lot is tagged with a lot barcode for complete traceability.
                </p>
                <div className="grid grid-cols-2 gap-3 pt-2">
                  <div className="p-3.5 rounded-xl bg-[#E5EDE5] border border-[#DCE5DC]">
                    <div className="font-bold text-[#123D2B]">Regional Soil Verification</div>
                    <div className="text-[11px] text-[#59645C]">Authentic Geographical Sourcing</div>
                  </div>
                  <div className="p-3.5 rounded-xl bg-[#E5EDE5] border border-[#DCE5DC]">
                    <div className="font-bold text-[#123D2B]">EU & US Residue Limits</div>
                    <div className="text-[11px] text-[#59645C]">Strict MRL compliance testing</div>
                  </div>
                </div>
              </div>
              <div className="lg:col-span-5">
                <img
                  src="https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&w=700&q=80"
                  alt="Farm Traceability"
                  className="rounded-2xl w-full h-64 object-cover border border-[#DCE5DC]"
                />
              </div>
            </div>
          )}

          {activeTabQuality === 'communication' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center animate-in fade-in duration-300">
              <div className="lg:col-span-7 space-y-4 text-xs sm:text-sm text-[#59645C] leading-relaxed">
                <span className="text-xs font-bold uppercase tracking-wider text-[#1F6848] block">
                  Zero Broker Friction
                </span>
                <h3 className="text-2xl font-bold text-[#26352C] font-serif">
                  Direct B2B Commercial Desk
                </h3>
                <p>
                  We eliminate broker miscommunications. Buyers receive standardized written specification sheets, detailed proforma invoices with clearly declared Incoterms (FOB/CIF), and dedicated WhatsApp/Email coordinators who provide real-time photo & video logs during container stuffing.
                </p>
                <div className="grid grid-cols-2 gap-3 pt-2">
                  <div className="p-3.5 rounded-xl bg-[#E5EDE5] border border-[#DCE5DC]">
                    <div className="font-bold text-[#123D2B]">24h Proforma Dispatch</div>
                    <div className="text-[11px] text-[#59645C]">Prompt CIF & FOB pricing</div>
                  </div>
                  <div className="p-3.5 rounded-xl bg-[#E5EDE5] border border-[#DCE5DC]">
                    <div className="font-bold text-[#123D2B]">Photo Stuffing Audit</div>
                    <div className="text-[11px] text-[#59645C]">Real-time container seal photos</div>
                  </div>
                </div>
              </div>
              <div className="lg:col-span-5">
                <img
                  src="https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=700&q=80"
                  alt="B2B Port Communications"
                  className="rounded-2xl w-full h-64 object-cover border border-[#DCE5DC]"
                />
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 8. VERIFIED INDIAN EXPORT REGISTRATIONS & TRADE DOCUMENTATION (Dynamic Infinite Logo Marquee) */}
      <CertificationMarquee
        sectionMeta={homeData?.certificationsSection}
        certifications={certifications}
      />

      {/* 9. RELATED BLOGS (Dynamic & Blog-labeled) */}
      {homeData?.blogsSection?.isVisible !== false && blogs.length > 0 && (
        <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 mb-10">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#1F6848] block mb-1">
                {homeData?.blogsSection?.badge || 'Trade Knowledge & Export Blogs'}
              </span>
              <h2 className="text-3xl sm:text-4xl font-black text-[#26352C] tracking-tight font-serif">
                {homeData?.blogsSection?.title || 'Related Export Blogs'}
              </h2>
              {homeData?.blogsSection?.subtitle && (
                <p className="text-xs sm:text-sm text-[#59645C] mt-1 max-w-2xl">
                  {homeData.blogsSection.subtitle}
                </p>
              )}
            </div>
            <Link
              to="/blogs"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold text-[#123D2B] bg-[#F3EBDD] hover:bg-[#E5D8C4] border border-[#d6c7b0] transition shadow-xs shrink-0"
            >
              <span>View All Blogs</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {blogs.slice(0, Number(homeData?.blogsSection?.maxDisplay) || 3).map((blog) => (
              <article
                key={blog._id || blog.id || blog.slug}
                className="bg-white rounded-3xl border border-[#DCE5DC] shadow-soft hover:shadow-elevated transition-all flex flex-col justify-between overflow-hidden group"
              >
                <div className="relative h-48 overflow-hidden bg-gray-100">
                  <img
                    src={blog.coverImage || 'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=600&q=80'}
                    alt={blog.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-3 left-3 bg-[#123D2B]/90 text-[#F3EBDD] text-xs font-bold px-2.5 py-1 rounded-md">
                    {blog.category || 'Agro Blog'}
                  </span>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-base font-bold text-[#26352C] group-hover:text-[#1F6848] transition line-clamp-2 mb-2 leading-snug">
                      {blog.title}
                    </h3>
                    <p className="text-xs text-[#59645C] line-clamp-2 leading-relaxed mb-4">
                      {blog.excerpt}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[#DCE5DC] flex items-center justify-between text-xs">
                    <span className="text-[#59645C] text-[11px]">{blog.readTime || '4 min read'}</span>
                    <Link
                      to={`/blog/${blog.slug}`}
                      className="font-bold text-[#1F6848] group-hover:text-[#123D2B] flex items-center gap-1"
                    >
                      <span>Read Blog</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* 10. FREQUENTLY ASKED QUESTIONS (FAQS) */}
      <section className="section-alternate py-16 px-4 sm:px-6 lg:px-8 border-t border-[#DCE5DC]">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <span className="text-xs font-bold uppercase tracking-widest text-[#1F6848] block mb-2">
              Clear Trade Answers
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-[#26352C] tracking-tight font-serif">
              Frequently Asked Questions (FAQs)
            </h2>
            <p className="text-sm text-[#59645C] mt-2">
              Have questions about MOQ, LC payment terms, container stuffing, or inspection?
            </p>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, idx) => {
              const isOpen = activeFaq === idx;
              return (
                <div
                  key={idx}
                  className="bg-white rounded-2xl border border-[#DCE5DC] shadow-soft overflow-hidden transition"
                >
                  <button
                    onClick={() => setActiveFaq(isOpen ? null : idx)}
                    className="w-full text-left px-5 py-4 flex items-center justify-between gap-4 font-bold text-sm sm:text-base text-[#26352C] hover:text-[#1F6848] transition"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#1F6848] transition-transform duration-200 shrink-0 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-[#59645C] leading-relaxed border-t border-[#DCE5DC]/50">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};
