import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  Wheat,
  ShieldCheck,
  Package,
  Globe,
  Ship,
  ArrowLeft,
  ArrowRight,
  Mail,
  Edit,
  CheckCircle2,
  FileText,
  AlertCircle,
  Sparkles,
  Clock,
  Eye,
  Layers,
  Thermometer,
  Anchor,
  Plus,
  Trash2,
  Calendar,
  CreditCard,
  Truck,
  Award,
} from 'lucide-react';
import { LeadInquiryModal } from '../components/LeadInquiryModal';
import { SeoHelmet } from '../components/SeoHelmet';
import { useAuth } from '../context/AuthContext';
import { api } from '../services/api';

export const ProductDetail = () => {
  const { slug } = useParams();
  const { isAuthenticated } = useAuth();

  const [product, setProduct] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [blogs, setBlogs] = useState([]);
  const [activeImage, setActiveImage] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [isInquiryOpen, setIsInquiryOpen] = useState(false);

  // Full Edit Mode Modal State
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editFormData, setEditFormData] = useState(null);
  const [savingEdit, setSavingEdit] = useState(false);

  const defaultHighlights = [
    {
      title: '100% Double Sortex Cleaned',
      description: 'Dual-camera optical sorting ensures zero stones, chaff, or discolored kernels.',
    },
    {
      title: 'Moisture Calibrated for Ocean Transit',
      description: 'Precision moisture monitoring prevents clumping or spoilage across long sea routes.',
    },
    {
      title: 'Custom Export & Private Label Packing',
      description: 'Flexible 5kg, 10kg, 25kg, and 50kg PP, BOPP, Non-Woven, and Jute bags.',
    },
    {
      title: 'Third-Party SGS / BV Lab Ready',
      description: 'Pre-shipment inspection and Certificate of Analysis (COA) verified before loading.',
    },
  ];

  const defaultApplications = [
    {
      title: 'HoReCa & Hospitality Kitchens',
      description: 'Preferred by international hotels, restaurants, and catering brands for uniform cooking yield and authentic flavor.',
    },
    {
      title: 'Retail & Supermarket Private Labels',
      description: 'Packed in retail-ready consumer bags featuring buyer logos, barcodes, and multi-language labels.',
    },
    {
      title: 'Industrial Food & Flour Manufacturing',
      description: 'Export-grade raw commodity ideal for commercial milling, ready-to-eat meals, and packaged food blends.',
    },
    {
      title: 'Wholesale Commodity Importers',
      description: 'Reliable containerized year-round supply for regional distributors and port wholesalers.',
    },
  ];

  const defaultSupplyCalendar = [
    { month: 'Jan', level: 'Transition', label: 'Booking' },
    { month: 'Feb', level: 'Peak', label: 'New Crop' },
    { month: 'Mar', level: 'Peak', label: 'New Crop' },
    { month: 'Apr', level: 'Peak', label: 'New Crop' },
    { month: 'May', level: 'Transition', label: 'Processing' },
    { month: 'Jun', level: 'Off-peak', label: 'Stock' },
    { month: 'Jul', level: 'Off-peak', label: 'Stock' },
    { month: 'Aug', level: 'Off-peak', label: 'Stock' },
    { month: 'Sep', level: 'Off-peak', label: 'Stock' },
    { month: 'Oct', level: 'Off-peak', label: 'Stock' },
    { month: 'Nov', level: 'Off-peak', label: 'Stock' },
    { month: 'Dec', level: 'Transition', label: 'Booking' },
  ];

  const getDefaultWhyChoose = (title) => [
    {
      title: 'Direct Origin Farm Sourcing',
      description: `We procure ${title} directly from verified agricultural belts in India, eliminating middlemen and ensuring peak harvest freshness.`,
    },
    {
      title: 'Strict Physical & Chemical Lab Grading',
      description: 'Every export batch is screened for foreign matter, moisture percentage, broken ratio, and aflatoxin limits prior to dispatch.',
    },
    {
      title: 'Tailored Export Packaging Solutions',
      description: 'From heavy-duty 50kg bulk PP/Jute sacks to branded retail pouches, we pack securely to protect cargo integrity in sea containers.',
    },
    {
      title: 'Complete Export & Customs Documentation',
      description: 'Hassle-free customs clearance with Phytosanitary Certificate, Certificate of Origin, Fumigation, and On-Board Bill of Lading.',
    },
    {
      title: 'Independent Pre-Shipment Inspection',
      description: 'Full cooperation with SGS, Bureau Veritas, or Geo-Chem for buyer-nominated container weight, seal, and quality verification.',
    },
    {
      title: 'Prompt Port Dispatch (Mundra / JNPT)',
      description: 'Rapid container stuffing and direct liner bookings to GCC, Europe, UK, USA, Africa, and Southeast Asian ports.',
    },
  ];

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    const fetchAllProductPageData = async () => {
      setLoading(true);
      setError('');
      try {
        const [prodRes, allProdsRes, blogsRes] = await Promise.all([
          api.getProduct(slug),
          api.getProducts(),
          api.getBlogs(),
        ]);

        if (prodRes.success && prodRes.data) {
          const p = prodRes.data;
          setProduct(p);
          setActiveImage(p.primaryImage || p.images?.[0] || '');

          setEditFormData({
            title: p.title || '',
            category: p.category || '',
            categorySlug: p.categorySlug || '',
            shortDescription: p.shortDescription || '',
            fullDescription: p.fullDescription || '',
            originCountry: p.originCountry || 'India',
            hsCode: p.hsCode || '',
            minOrderQuantity: p.minOrderQuantity || '1x20ft Container (approx. 25 MT)',
            primaryImage: p.primaryImage || '',
            images: Array.isArray(p.images) ? p.images.join(', ') : '',
            shelfLife: p.shelfLife || '12 - 24 Months (Cool & Dry Storage)',
            storageConditions: p.storageConditions || 'Store in a cool, dry, ventilated warehouse away from direct sunlight & moisture.',
            loadingPorts: p.loadingPorts || 'Mundra (INMUN), Kandla (INIXY) & Nhava Sheva (INNSA)',
            containerLoadability: p.containerLoadability || '20ft FCL: 24-25 MT | 40ft FCL: 27-28 MT',
            supplyCapacity: p.supplyCapacity || '500+ Metric Tons / Month (Year-Round Stock)',
            harvestSeason: p.harvestSeason || 'Year-Round Supply (Current Crop Available)',
            incoterms: p.incoterms || 'FOB (Mundra / JNPT), CFR, CIF Destination Port',
            paymentTerms: p.paymentTerms || '100% Irrevocable L/C at Sight or Advance T/T',
            supplyAvailabilityNote:
              p.supplyAvailabilityNote ||
              `${p.title} ships year-round from inspected warehouse stock. Peak new-crop arrival is the best window to lock in annual export contracts.`,
            supplyCalendar:
              Array.isArray(p.supplyCalendar) && p.supplyCalendar.length === 12
                ? p.supplyCalendar
                : defaultSupplyCalendar,
            featuredInSlider: p.featuredInSlider !== false,
            metaTitle: p.metaTitle || '',
            metaDescription: p.metaDescription || '',
            specifications:
              Array.isArray(p.specifications) && p.specifications.length > 0
                ? p.specifications
                : [{ label: 'Purity', value: '99% Min' }],
            packagingOptions: Array.isArray(p.packagingOptions) ? p.packagingOptions.join(', ') : '',
            keyHighlights:
              Array.isArray(p.keyHighlights) && p.keyHighlights.length > 0
                ? p.keyHighlights
                : defaultHighlights,
            applications:
              Array.isArray(p.applications) && p.applications.length > 0
                ? p.applications
                : defaultApplications,
            whyChooseItems:
              Array.isArray(p.whyChooseItems) && p.whyChooseItems.length > 0
                ? p.whyChooseItems
                : getDefaultWhyChoose(p.title),
          });

          // Related Products: prioritize same category, then others
          if (allProdsRes.success && Array.isArray(allProdsRes.data)) {
            const others = allProdsRes.data.filter((item) => item.slug !== p.slug);
            const sameCategory = others.filter((item) => item.categorySlug === p.categorySlug);
            const diffCategory = others.filter((item) => item.categorySlug !== p.categorySlug);
            setRelatedProducts([...sameCategory, ...diffCategory].slice(0, 3));
          }
        } else {
          setError(prodRes.message || 'Product not found');
        }

        if (blogsRes.success && Array.isArray(blogsRes.data)) {
          setBlogs(blogsRes.data.slice(0, 3));
        }
      } catch (err) {
        setError('Error loading product details');
      } finally {
        setLoading(false);
      }
    };

    fetchAllProductPageData();
  }, [slug]);

  const handleSaveEdit = async (e) => {
    e.preventDefault();
    setSavingEdit(true);
    try {
      const payload = {
        ...editFormData,
        packagingOptions: editFormData.packagingOptions
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean),
        images: editFormData.images
          ? editFormData.images.split(',').map((s) => s.trim()).filter(Boolean)
          : [editFormData.primaryImage].filter(Boolean),
      };

      const res = await api.updateProduct(product.id || product._id || product.slug, payload);
      if (res.success) {
        setProduct(res.data);
        setActiveImage(res.data.primaryImage || res.data.images?.[0] || '');
        setIsEditModalOpen(false);
      } else {
        alert(res.message || 'Update failed');
      }
    } catch (err) {
      alert('Error updating product: ' + err.message);
    } finally {
      setSavingEdit(false);
    }
  };

  if (loading) {
    return (
      <div className="py-24 text-center text-sm font-semibold text-[#59645C] bg-[#F7F5EC] min-h-screen animate-pulse">
        Loading Export Commodity Details...
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="py-24 px-4 bg-[#F7F5EC] min-h-screen text-center">
        <div className="max-w-md mx-auto bg-white p-8 rounded-2xl border border-[#DCE5DC] shadow-soft">
          <AlertCircle className="w-12 h-12 text-red-500 mx-auto mb-3" />
          <h2 className="text-xl font-bold text-[#26352C]">{error || 'Product Not Found'}</h2>
          <p className="text-xs text-[#59645C] mt-2 mb-6">
            The requested commodity could not be found or may have been updated.
          </p>
          <Link to="/products" className="btn-primary text-xs py-2 px-5">
            Return to Product Catalog
          </Link>
        </div>
      </div>
    );
  }

  const highlights = product.keyHighlights?.length > 0 ? product.keyHighlights : defaultHighlights;
  const applications = product.applications?.length > 0 ? product.applications : defaultApplications;
  const whyChooseList =
    product.whyChooseItems?.length > 0 ? product.whyChooseItems : getDefaultWhyChoose(product.title);
  const galleryImages =
    product.images && product.images.length > 0
      ? product.images
      : [product.primaryImage].filter(Boolean);

  return (
    <div className="bg-[#F7F5EC] min-h-screen">
      <SeoHelmet
        title={product.metaTitle || `${product.title} Exporter India | Freelax International`}
        description={product.metaDescription || product.shortDescription}
      />

      {/* 1. HERO SECTION (BWEXIM Style Top Export Banner) */}
      <section className="bg-[#123D2B] text-white py-10 lg:py-16 border-b-4 border-[#1F6848] relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Breadcrumb + Admin Quick Edit */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-8 border-b border-[#1b4b35]">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#ccd8cc]">
              <Link to="/" className="hover:text-[#F3EBDD] transition">Home</Link>
              <span>/</span>
              <Link to="/products" className="hover:text-[#F3EBDD] transition">Products</Link>
              <span>/</span>
              <Link to={`/category/${product.categorySlug}`} className="hover:text-[#F3EBDD] transition">
                {product.category}
              </Link>
              <span>/</span>
              <span className="font-bold text-[#F3EBDD] truncate max-w-xs">{product.title}</span>
            </div>

            <div className="flex items-center gap-3">
              {isAuthenticated && (
                <button
                  onClick={() => setIsEditModalOpen(true)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-[#F3EBDD] text-[#123D2B] rounded-lg text-xs font-bold hover:bg-[#E5D8C4] transition shadow-sm"
                >
                  <Edit className="w-3.5 h-3.5" />
                  <span>Edit This Product</span>
                </button>
              )}
              <Link
                to="/products"
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#E5EDE5] hover:text-[#F3EBDD] transition"
              >
                <ArrowLeft className="w-3.5 h-3.5" /> Back to Catalog
              </Link>
            </div>
          </div>

          {/* Centered / Hero Summary Banner */}
          <div className="max-w-4xl mx-auto text-center space-y-5">
            <div className="flex flex-wrap items-center justify-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#1F6848] text-[#F3EBDD] text-xs font-bold uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5" />
                <span>{product.category}</span>
              </span>
              {product.hsCode && (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-[#E5EDE5] text-xs font-mono font-semibold">
                  HS Code: {product.hsCode}
                </span>
              )}
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#F3EBDD]/15 text-[#F3EBDD] text-xs font-bold">
                <ShieldCheck className="w-3.5 h-3.5" /> 100% Export Grade • India Origin
              </span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight font-serif leading-tight">
              {product.title}
            </h1>

            <p className="text-sm sm:text-lg text-[#d5e2d5] leading-relaxed max-w-3xl mx-auto">
              {product.shortDescription}
            </p>

            <div className="pt-3 flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                onClick={() => setIsInquiryOpen(true)}
                className="w-full sm:w-auto btn-primary text-sm font-bold px-8 py-3.5 shadow-md"
              >
                <Mail className="w-4 h-4 text-[#123D2B]" />
                <span>Request Proforma / CIF Quote</span>
              </button>
              <a
                href="#export-specification-sheet"
                className="w-full sm:w-auto btn-secondary text-sm font-bold px-8 py-3.5 shadow-md"
              >
                <FileText className="w-4 h-4" />
                <span>View Export Specification Sheet</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. PRODUCT DETAILS SECTION (Pure Foods Ingredients Product Detail Split: Image + Overview & Key Commercial Info) */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="bg-white rounded-3xl border border-[#DCE5DC] shadow-soft p-6 sm:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left: Product Image Showcase */}
            <div className="lg:col-span-6 space-y-4">
              <div className="relative rounded-2xl overflow-hidden bg-gray-100 border border-[#DCE5DC] h-80 sm:h-[420px]">
                <img
                  src={activeImage || 'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=900&q=80'}
                  alt={product.title}
                  className="w-full h-full object-cover"
                />
                <span className="absolute top-4 left-4 bg-[#123D2B]/90 backdrop-blur-xs text-[#F3EBDD] text-xs font-bold px-3 py-1.5 rounded-lg">
                  {product.category}
                </span>
                <span className="absolute bottom-4 right-4 bg-white/95 text-[#1F6848] text-xs font-bold px-3 py-1.5 rounded-lg shadow flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-[#1F6848]" /> APEDA & FSSAI Certified
                </span>
              </div>

              {galleryImages.length > 1 && (
                <div className="flex gap-3 overflow-x-auto pb-1">
                  {galleryImages.map((img, i) => (
                    <button
                      key={i}
                      onClick={() => setActiveImage(img)}
                      className={`w-20 h-20 rounded-xl overflow-hidden border-2 transition shrink-0 ${
                        activeImage === img ? 'border-[#123D2B] scale-102' : 'border-[#DCE5DC] opacity-70 hover:opacity-100'
                      }`}
                    >
                      <img src={img} alt="" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Right: Product Details & Commercial Description */}
            <div className="lg:col-span-6 space-y-6">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-[#1F6848] block mb-1">
                  Product Overview & Grade Details
                </span>
                <h2 className="text-2xl sm:text-3xl font-black text-[#26352C] font-serif">
                  {product.title}
                </h2>
              </div>

              <div className="text-xs sm:text-sm text-[#59645C] leading-relaxed space-y-3">
                <p>{product.fullDescription || product.shortDescription}</p>
              </div>

              {/* Quick Commercial Attributes Box */}
              <div className="bg-[#F7F5EC] rounded-2xl p-5 border border-[#DCE5DC] space-y-2.5 text-xs sm:text-sm">
                <div className="flex justify-between py-1.5 border-b border-[#DCE5DC]">
                  <span className="text-[#59645C] font-semibold">Origin</span>
                  <span className="font-bold text-[#26352C]">{product.originCountry || 'India'}</span>
                </div>
                <div className="flex justify-between py-1.5 border-b border-[#DCE5DC]">
                  <span className="text-[#59645C] font-semibold">HS Code</span>
                  <span className="font-bold text-[#26352C] font-mono">{product.hsCode || 'Available on Invoice'}</span>
                </div>
                <div className="flex justify-between py-1.5 border-b border-[#DCE5DC]">
                  <span className="text-[#59645C] font-semibold">Minimum Order Quantity (MOQ)</span>
                  <span className="font-bold text-[#26352C] text-right">{product.minOrderQuantity || '1x20ft Container (~25 MT)'}</span>
                </div>
                <div className="flex justify-between py-1.5 border-b border-[#DCE5DC]">
                  <span className="text-[#59645C] font-semibold">Shelf Life</span>
                  <span className="font-bold text-[#26352C]">{product.shelfLife || '12 - 24 Months'}</span>
                </div>
                <div className="flex justify-between py-1.5">
                  <span className="text-[#59645C] font-semibold">Quality Standard</span>
                  <span className="font-bold text-[#1F6848]">100% Double Sortex • SGS Ready</span>
                </div>
              </div>

              {/* Packaging Pills */}
              {product.packagingOptions && product.packagingOptions.length > 0 && (
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#26352C] block mb-2">
                    Available Export Packaging Formats
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {product.packagingOptions.map((pkg, idx) => (
                      <span
                        key={idx}
                        className="text-xs bg-[#E5EDE5] text-[#123D2B] font-semibold px-3 py-1.5 rounded-lg border border-[#DCE5DC]"
                      >
                        {pkg}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div className="pt-2 flex flex-col sm:flex-row gap-3">
                <button
                  onClick={() => setIsInquiryOpen(true)}
                  className="flex-1 btn-primary text-sm font-bold py-3.5 shadow-sm"
                >
                  <Mail className="w-4 h-4 text-[#123D2B]" />
                  <span>Request Commercial Quote / Sample</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. PRODUCT HIGHLIGHTS & USES (bwexim.com Section 1) */}
      <section className="section-alternate py-14 px-4 sm:px-6 lg:px-8 border-y border-[#DCE5DC]">
        <div className="max-w-7xl mx-auto space-y-10">
          <div className="text-center max-w-3xl mx-auto">
            <span className="text-xs font-bold uppercase tracking-widest text-[#1F6848] block mb-1">
              Key Functional Benefits & Applications
            </span>
            <h2 className="text-2xl sm:text-4xl font-black text-[#26352C] font-serif">
              Product Highlights & Uses
            </h2>
            <p className="text-xs sm:text-sm text-[#59645C] mt-2">
              Processing excellence paired with versatile commercial applications across global food supply chains.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Left: Product Highlights */}
            <div className="lg:col-span-6 bg-white rounded-3xl p-6 sm:p-8 border border-[#DCE5DC] shadow-soft space-y-5">
              <div className="flex items-center gap-2.5 pb-3 border-b border-[#DCE5DC]">
                <div className="w-9 h-9 rounded-xl bg-[#123D2B] text-[#F3EBDD] flex items-center justify-center">
                  <Sparkles className="w-4 h-4" />
                </div>
                <h3 className="text-lg font-bold text-[#26352C]">Key Product Highlights</h3>
              </div>

              <div className="space-y-4">
                {highlights.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-3 p-3.5 rounded-2xl bg-[#F7F5EC] border border-[#DCE5DC]">
                    <CheckCircle2 className="w-5 h-5 text-[#1F6848] shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-sm font-bold text-[#26352C]">{item.title}</h4>
                      <p className="text-xs text-[#59645C] mt-0.5 leading-relaxed">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Commercial Uses & Industries */}
            <div className="lg:col-span-6 bg-white rounded-3xl p-6 sm:p-8 border border-[#DCE5DC] shadow-soft space-y-5">
              <div className="flex items-center gap-2.5 pb-3 border-b border-[#DCE5DC]">
                <div className="w-9 h-9 rounded-xl bg-[#1F6848] text-white flex items-center justify-center">
                  <Layers className="w-4 h-4" />
                </div>
                <h3 className="text-lg font-bold text-[#26352C]">Commercial Uses & Applications</h3>
              </div>

              <div className="space-y-4">
                {applications.map((app, idx) => (
                  <div key={idx} className="flex items-start gap-3 p-3.5 rounded-2xl bg-[#E5EDE5]/50 border border-[#DCE5DC]">
                    <span className="w-6 h-6 rounded-lg bg-[#123D2B] text-[#F3EBDD] text-[11px] font-black flex items-center justify-center shrink-0 mt-0.5">
                      0{idx + 1}
                    </span>
                    <div>
                      <h4 className="text-sm font-bold text-[#26352C]">{app.title}</h4>
                      <p className="text-xs text-[#59645C] mt-0.5 leading-relaxed">{app.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. WHY CHOOSE OUR [PRODUCT NAME] (bwexim.com Section 2) */}
      <section className="py-14 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-10">
          <span className="text-xs font-bold uppercase tracking-widest text-[#1F6848] block mb-1">
            The Freelax Export Advantage
          </span>
          <h2 className="text-2xl sm:text-4xl font-black text-[#26352C] font-serif">
            Why Choose Our {product.title}
          </h2>
          <p className="text-xs sm:text-sm text-[#59645C] mt-2">
            Engineered for international importers seeking consistent grade integrity, clean lab reports, and dependable container dispatch.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {whyChooseList.map((reason, idx) => (
            <div
              key={idx}
              className="bg-white rounded-3xl p-6 border border-[#DCE5DC] shadow-soft hover:shadow-elevated hover:border-[#1F6848] transition-all space-y-3"
            >
              <div className="flex items-center justify-between">
                <div className="w-11 h-11 rounded-2xl bg-[#E5EDE5] text-[#1F6848] flex items-center justify-center font-black text-sm">
                  0{idx + 1}
                </div>
                <Award className="w-5 h-5 text-[#1F6848]/70" />
              </div>
              <h3 className="text-base font-bold text-[#26352C]">{reason.title}</h3>
              <p className="text-xs text-[#59645C] leading-relaxed">{reason.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 5. EXPORT SPECIFICATION SHEET (bwexim.com Section 3) */}
      <section id="export-specification-sheet" className="section-alternate py-14 px-4 sm:px-6 lg:px-8 border-y border-[#DCE5DC]">
        <div className="max-w-5xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <span className="text-xs font-bold uppercase tracking-widest text-[#1F6848] block mb-1">
              Technical Quality Matrix
            </span>
            <h2 className="text-2xl sm:text-4xl font-black text-[#26352C] font-serif">
              Export Specification Sheet
            </h2>
            <p className="text-xs sm:text-sm text-[#59645C] mt-2">
              Standardized physical, chemical, and export parameters verified prior to dispatch.
            </p>
          </div>

          <div className="bg-white rounded-3xl border border-[#DCE5DC] shadow-elevated overflow-hidden">
            {/* Sheet Header Bar */}
            <div className="bg-[#123D2B] text-white px-6 py-4 flex flex-wrap items-center justify-between gap-3">
              <div>
                <span className="text-[10px] uppercase tracking-wider text-[#F3EBDD] font-bold block">
                  Freelax International • Quality Datasheet
                </span>
                <h3 className="text-base sm:text-lg font-bold text-white">{product.title}</h3>
              </div>
              <button
                onClick={() => setIsInquiryOpen(true)}
                className="px-4 py-2 rounded-lg bg-[#F3EBDD] text-[#123D2B] hover:bg-[#E5D8C4] text-xs font-bold transition"
              >
                Request Lab COA Report
              </button>
            </div>

            {/* Specification Rows */}
            <div className="divide-y divide-[#DCE5DC] text-xs sm:text-sm">
              <div className="grid grid-cols-1 sm:grid-cols-12 px-6 py-3.5 bg-[#F7F5EC]/60">
                <div className="sm:col-span-5 font-bold text-[#26352C]">Commodity Name</div>
                <div className="sm:col-span-7 text-[#59645C] font-semibold">{product.title}</div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-12 px-6 py-3.5">
                <div className="sm:col-span-5 font-bold text-[#26352C]">Category / Classification</div>
                <div className="sm:col-span-7 text-[#59645C] font-semibold">{product.category}</div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-12 px-6 py-3.5 bg-[#F7F5EC]/60">
                <div className="sm:col-span-5 font-bold text-[#26352C]">Country & Region of Origin</div>
                <div className="sm:col-span-7 text-[#59645C] font-semibold">{product.originCountry || 'India'}</div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-12 px-6 py-3.5">
                <div className="sm:col-span-5 font-bold text-[#26352C]">HS Tariff Code</div>
                <div className="sm:col-span-7 text-[#123D2B] font-mono font-bold">{product.hsCode || 'Available on Invoice'}</div>
              </div>

              {/* Dynamic Technical Specs */}
              {product.specifications?.map((spec, idx) => (
                <div
                  key={idx}
                  className={`grid grid-cols-1 sm:grid-cols-12 px-6 py-3.5 ${idx % 2 === 0 ? 'bg-[#F7F5EC]/60' : 'bg-white'}`}
                >
                  <div className="sm:col-span-5 font-bold text-[#26352C]">{spec.label}</div>
                  <div className="sm:col-span-7 text-[#1F6848] font-bold">{spec.value}</div>
                </div>
              ))}

              <div className="grid grid-cols-1 sm:grid-cols-12 px-6 py-3.5 bg-[#F7F5EC]/60">
                <div className="sm:col-span-5 font-bold text-[#26352C]">Shelf Life</div>
                <div className="sm:col-span-7 text-[#59645C] font-semibold">{product.shelfLife || '12 - 24 Months'}</div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-12 px-6 py-3.5">
                <div className="sm:col-span-5 font-bold text-[#26352C]">Storage Conditions</div>
                <div className="sm:col-span-7 text-[#59645C]">
                  {product.storageConditions || 'Store in a cool, dry, ventilated warehouse away from direct sunlight & moisture.'}
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-12 px-6 py-3.5 bg-[#F7F5EC]/60">
                <div className="sm:col-span-5 font-bold text-[#26352C]">Inspection & Compliance</div>
                <div className="sm:col-span-7 text-[#123D2B] font-semibold">
                  APEDA, FSSAI, Phytosanitary, Fumigation & SGS / Bureau Veritas COA Available
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. SUPPLY AVAILABILITY (Visual 12-Month Harvest & Export Calendar — Dynamic from Admin) */}
      <section className="py-14 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-[#DCE5DC] shadow-soft space-y-6">
          {/* Header with Horizontal Line */}
          <div className="flex items-center gap-5">
            <h2 className="text-2xl sm:text-3xl font-black text-[#26352C] font-serif whitespace-nowrap">
              Supply Availability
            </h2>
            <div className="flex-1 h-px bg-[#DCE5DC]"></div>
          </div>

          {/* Dynamic Description Note */}
          <p className="text-xs sm:text-sm text-[#59645C] max-w-2xl leading-relaxed">
            {product.supplyAvailabilityNote ||
              `${product.title} ships year-round from inspected warehouse stock. Peak new-crop arrival is the optimal window to lock in annual export contracts.`}
          </p>

          {/* Legend */}
          <div className="flex flex-wrap items-center gap-5 pt-1 text-xs font-semibold text-[#59645C]">
            <div className="flex items-center gap-2">
              <span className="w-3.5 h-3.5 rounded-sm bg-[#123D2B] inline-block"></span>
              <span>Peak</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3.5 h-3.5 rounded-sm bg-[#559476] inline-block"></span>
              <span>Transition</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3.5 h-3.5 rounded-sm bg-[#DCE5DC] inline-block"></span>
              <span>Off-peak</span>
            </div>
          </div>

          {/* 12-Month Horizontal Availability Bar */}
          <div className="overflow-x-auto pb-2">
            <div className="grid grid-cols-12 gap-1.5 min-w-[680px]">
              {(Array.isArray(product.supplyCalendar) && product.supplyCalendar.length > 0
                ? product.supplyCalendar
                : defaultSupplyCalendar
              ).map((m, idx) => {
                const isPeak = m.level === 'Peak';
                const isTransition = m.level === 'Transition';
                const barColor = isPeak
                  ? 'bg-[#123D2B]'
                  : isTransition
                  ? 'bg-[#559476]'
                  : 'bg-[#DCE5DC]';
                return (
                  <div key={idx} className="text-center space-y-1.5">
                    <div
                      className={`text-xs ${
                        isPeak ? 'font-black text-[#123D2B]' : 'font-semibold text-[#59645C]'
                      }`}
                    >
                      {m.month}
                    </div>
                    <div
                      className={`h-9 sm:h-10 rounded-md transition-all ${barColor}`}
                      title={`${m.month}: ${m.level} (${m.label})`}
                    ></div>
                    <div
                      className={`text-[11px] truncate ${
                        isPeak ? 'font-bold text-[#26352C]' : 'font-medium text-[#59645C]'
                      }`}
                    >
                      {m.label}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Compact Trade & Container Logistics Summary Strip */}
          <div className="pt-5 border-t border-[#DCE5DC] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
            <div className="p-3 rounded-xl bg-[#F7F5EC] border border-[#DCE5DC]">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#1F6848] block">Supply Capacity</span>
              <strong className="text-[#26352C]">{product.supplyCapacity || '500+ MT / Month'}</strong>
            </div>
            <div className="p-3 rounded-xl bg-[#F7F5EC] border border-[#DCE5DC]">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#1F6848] block">Container Loadability</span>
              <strong className="text-[#26352C]">{product.containerLoadability || '20ft: 24-25 MT | 40ft: 27-28 MT'}</strong>
            </div>
            <div className="p-3 rounded-xl bg-[#F7F5EC] border border-[#DCE5DC]">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#1F6848] block">Loading Ports</span>
              <strong className="text-[#26352C]">{product.loadingPorts || 'Mundra, Kandla & JNPT'}</strong>
            </div>
            <div className="p-3 rounded-xl bg-[#F7F5EC] border border-[#DCE5DC]">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#1F6848] block">Incoterms & Payment</span>
              <strong className="text-[#26352C]">{product.incoterms?.split(',')[0] || 'FOB / CFR / CIF'} • L/C & T/T</strong>
            </div>
          </div>
        </div>
      </section>

      {/* 7. RELATED EXPORT BLOGS (Dynamic from Admin Blogs CRUD — placed right after Supply Availability as requested!) */}
      {blogs.length > 0 && (
        <section className="section-alternate py-14 px-4 sm:px-6 lg:px-8 border-y border-[#DCE5DC]">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 mb-8">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-[#1F6848] block mb-1">
                  Trade Knowledge & Export Blogs
                </span>
                <h2 className="text-2xl sm:text-3xl font-black text-[#26352C] font-serif">
                  Related Export Blogs
                </h2>
              </div>
              <Link
                to="/blogs"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold text-[#123D2B] bg-[#F3EBDD] hover:bg-[#E5D8C4] border border-[#d6c7b0] transition"
              >
                <span>View All Blogs</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {blogs.map((blog) => (
                <article
                  key={blog.id || blog._id || blog.slug}
                  className="bg-white rounded-3xl border border-[#DCE5DC] shadow-soft hover:shadow-elevated transition-all flex flex-col justify-between overflow-hidden group"
                >
                  <div className="relative h-44 overflow-hidden bg-gray-100">
                    <img
                      src={blog.coverImage || 'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=600&q=80'}
                      alt={blog.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <span className="absolute top-3 left-3 bg-[#123D2B]/90 text-[#F3EBDD] text-[11px] font-bold px-2.5 py-1 rounded-md">
                      {blog.category || 'Agro Blog'}
                    </span>
                  </div>

                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="text-base font-bold text-[#26352C] group-hover:text-[#1F6848] transition line-clamp-2 mb-2">
                        {blog.title}
                      </h3>
                      <p className="text-xs text-[#59645C] line-clamp-2 mb-4">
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
          </div>
        </section>
      )}

      {/* 8. RELATED PRODUCTS (Directly after Blogs, followed by Global CTA Banner above Footer!) */}
      {relatedProducts.length > 0 && (
        <section className="py-14 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 mb-8">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#1F6848] block mb-1">
                Explore More Commodities
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-[#26352C] font-serif">
                Related Export Products
              </h2>
            </div>
            <Link
              to="/products"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold text-[#123D2B] bg-[#F3EBDD] hover:bg-[#E5D8C4] border border-[#d6c7b0] transition"
            >
              <span>View All Products</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {relatedProducts.map((rel) => (
              <div
                key={rel.id || rel._id || rel.slug}
                className="bg-white rounded-2xl border border-[#DCE5DC] shadow-soft hover:shadow-elevated transition-all flex flex-col justify-between overflow-hidden group"
              >
                <div className="relative h-48 overflow-hidden bg-gray-100">
                  <img
                    src={rel.primaryImage || rel.images?.[0] || 'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=600&q=80'}
                    alt={rel.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-3 left-3 bg-[#123D2B]/90 text-[#F3EBDD] text-[11px] font-bold px-2.5 py-1 rounded-md">
                    {rel.category}
                  </span>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-base font-bold text-[#26352C] group-hover:text-[#1F6848] transition line-clamp-1 mb-1">
                      {rel.title}
                    </h3>
                    <p className="text-xs text-[#59645C] line-clamp-2 mb-3">
                      {rel.shortDescription}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[#DCE5DC] flex items-center justify-between">
                    <span className="text-[11px] text-[#59645C]">
                      Origin: <strong className="text-[#26352C]">{rel.originCountry || 'India'}</strong>
                    </span>
                    <Link
                      to={`/product/${rel.slug}`}
                      className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-lg text-xs font-bold text-[#123D2B] bg-[#F3EBDD] hover:bg-[#E5D8C4] border border-[#d6c7b0] transition"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>View Product</span>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Inquiry Lead Modal */}
      <LeadInquiryModal
        isOpen={isInquiryOpen}
        onClose={() => setIsInquiryOpen(false)}
        defaultProduct={product.title}
      />

      {/* FULL EDIT PRODUCT MODAL (Editable directly by Admin!) */}
      {isEditModalOpen && editFormData && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-3xl w-full border border-[#DCE5DC] shadow-2xl p-6 sm:p-8 max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center pb-4 border-b border-[#DCE5DC] mb-6">
              <div>
                <h3 className="text-xl font-black text-[#26352C]">Edit Complete Product Content</h3>
                <p className="text-xs text-[#59645C]">
                  Update specifications, highlights, uses, why choose us, and supply availability live.
                </p>
              </div>
              <button
                onClick={() => setIsEditModalOpen(false)}
                className="text-gray-400 hover:text-gray-700 font-bold text-lg"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSaveEdit} className="space-y-5 text-xs sm:text-sm">
              <div>
                <label className="block font-bold text-[#26352C] mb-1">Product Title</label>
                <input
                  type="text"
                  required
                  value={editFormData.title}
                  onChange={(e) => setEditFormData({ ...editFormData, title: e.target.value })}
                  className="w-full px-3 py-2 border border-[#DCE5DC] rounded-xl focus:outline-none focus:border-[#1F6848]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block font-bold text-[#26352C] mb-1">Origin Country</label>
                  <input
                    type="text"
                    value={editFormData.originCountry}
                    onChange={(e) => setEditFormData({ ...editFormData, originCountry: e.target.value })}
                    className="w-full px-3 py-2 border border-[#DCE5DC] rounded-xl"
                  />
                </div>
                <div>
                  <label className="block font-bold text-[#26352C] mb-1">HS Code</label>
                  <input
                    type="text"
                    value={editFormData.hsCode}
                    onChange={(e) => setEditFormData({ ...editFormData, hsCode: e.target.value })}
                    className="w-full px-3 py-2 border border-[#DCE5DC] rounded-xl"
                  />
                </div>
                <div>
                  <label className="block font-bold text-[#26352C] mb-1">MOQ</label>
                  <input
                    type="text"
                    value={editFormData.minOrderQuantity}
                    onChange={(e) => setEditFormData({ ...editFormData, minOrderQuantity: e.target.value })}
                    className="w-full px-3 py-2 border border-[#DCE5DC] rounded-xl"
                  />
                </div>
              </div>

              {/* Supply Availability Editable Fields */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-[#26352C] mb-1">Monthly Supply Capacity</label>
                  <input
                    type="text"
                    value={editFormData.supplyCapacity}
                    onChange={(e) => setEditFormData({ ...editFormData, supplyCapacity: e.target.value })}
                    className="w-full px-3 py-2 border border-[#DCE5DC] rounded-xl"
                  />
                </div>
                <div>
                  <label className="block font-bold text-[#26352C] mb-1">Harvest & Stock Availability</label>
                  <input
                    type="text"
                    value={editFormData.harvestSeason}
                    onChange={(e) => setEditFormData({ ...editFormData, harvestSeason: e.target.value })}
                    className="w-full px-3 py-2 border border-[#DCE5DC] rounded-xl"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-[#26352C] mb-1">Container Loadability</label>
                  <input
                    type="text"
                    value={editFormData.containerLoadability}
                    onChange={(e) => setEditFormData({ ...editFormData, containerLoadability: e.target.value })}
                    className="w-full px-3 py-2 border border-[#DCE5DC] rounded-xl"
                  />
                </div>
                <div>
                  <label className="block font-bold text-[#26352C] mb-1">Ports of Loading</label>
                  <input
                    type="text"
                    value={editFormData.loadingPorts}
                    onChange={(e) => setEditFormData({ ...editFormData, loadingPorts: e.target.value })}
                    className="w-full px-3 py-2 border border-[#DCE5DC] rounded-xl"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-[#26352C] mb-1">Supported Incoterms</label>
                  <input
                    type="text"
                    value={editFormData.incoterms}
                    onChange={(e) => setEditFormData({ ...editFormData, incoterms: e.target.value })}
                    className="w-full px-3 py-2 border border-[#DCE5DC] rounded-xl"
                  />
                </div>
                <div>
                  <label className="block font-bold text-[#26352C] mb-1">Payment Terms</label>
                  <input
                    type="text"
                    value={editFormData.paymentTerms}
                    onChange={(e) => setEditFormData({ ...editFormData, paymentTerms: e.target.value })}
                    className="w-full px-3 py-2 border border-[#DCE5DC] rounded-xl"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-[#26352C] mb-1">Shelf Life</label>
                  <input
                    type="text"
                    value={editFormData.shelfLife}
                    onChange={(e) => setEditFormData({ ...editFormData, shelfLife: e.target.value })}
                    className="w-full px-3 py-2 border border-[#DCE5DC] rounded-xl"
                  />
                </div>
                <div>
                  <label className="block font-bold text-[#26352C] mb-1">Storage Conditions</label>
                  <input
                    type="text"
                    value={editFormData.storageConditions}
                    onChange={(e) => setEditFormData({ ...editFormData, storageConditions: e.target.value })}
                    className="w-full px-3 py-2 border border-[#DCE5DC] rounded-xl"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-[#26352C] mb-1">Short Description (Hero)</label>
                <textarea
                  rows={2}
                  value={editFormData.shortDescription}
                  onChange={(e) => setEditFormData({ ...editFormData, shortDescription: e.target.value })}
                  className="w-full px-3 py-2 border border-[#DCE5DC] rounded-xl"
                />
              </div>

              <div>
                <label className="block font-bold text-[#26352C] mb-1">Full Product Description</label>
                <textarea
                  rows={4}
                  value={editFormData.fullDescription}
                  onChange={(e) => setEditFormData({ ...editFormData, fullDescription: e.target.value })}
                  className="w-full px-3 py-2 border border-[#DCE5DC] rounded-xl"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-[#26352C] mb-1">Primary Image URL</label>
                  <input
                    type="text"
                    value={editFormData.primaryImage}
                    onChange={(e) => setEditFormData({ ...editFormData, primaryImage: e.target.value })}
                    className="w-full px-3 py-2 border border-[#DCE5DC] rounded-xl"
                  />
                </div>
                <div>
                  <label className="block font-bold text-[#26352C] mb-1">Packaging Options (comma-separated)</label>
                  <input
                    type="text"
                    value={editFormData.packagingOptions}
                    onChange={(e) => setEditFormData({ ...editFormData, packagingOptions: e.target.value })}
                    className="w-full px-3 py-2 border border-[#DCE5DC] rounded-xl"
                  />
                </div>
              </div>

              {/* Specifications Editor */}
              <div className="p-4 rounded-2xl bg-[#F7F5EC] border border-[#DCE5DC] space-y-2">
                <div className="flex justify-between items-center">
                  <span className="font-bold text-[#123D2B] text-xs">Export Specification Sheet Rows</span>
                  <button
                    type="button"
                    onClick={() =>
                      setEditFormData({
                        ...editFormData,
                        specifications: [...editFormData.specifications, { label: '', value: '' }],
                      })
                    }
                    className="text-xs font-bold text-[#1F6848] flex items-center gap-1"
                  >
                    <Plus className="w-3.5 h-3.5" /> Add Spec Row
                  </button>
                </div>
                {editFormData.specifications.map((sp, i) => (
                  <div key={i} className="flex gap-2 items-center">
                    <input
                      type="text"
                      placeholder="Label (e.g. Moisture)"
                      value={sp.label}
                      onChange={(e) => {
                        const arr = [...editFormData.specifications];
                        arr[i] = { ...arr[i], label: e.target.value };
                        setEditFormData({ ...editFormData, specifications: arr });
                      }}
                      className="flex-1 px-2.5 py-1.5 border border-[#DCE5DC] rounded-lg bg-white text-xs"
                    />
                    <input
                      type="text"
                      placeholder="Value (e.g. 12% Max)"
                      value={sp.value}
                      onChange={(e) => {
                        const arr = [...editFormData.specifications];
                        arr[i] = { ...arr[i], value: e.target.value };
                        setEditFormData({ ...editFormData, specifications: arr });
                      }}
                      className="flex-1 px-2.5 py-1.5 border border-[#DCE5DC] rounded-lg bg-white text-xs font-bold"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        const arr = editFormData.specifications.filter((_, idx) => idx !== i);
                        setEditFormData({ ...editFormData, specifications: arr });
                      }}
                      className="text-red-500 p-1"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>

              {/* 12-Month Supply Availability Calendar Editor */}
              <div className="p-4 rounded-2xl bg-[#F7F5EC] border border-[#DCE5DC] space-y-3">
                <div>
                  <span className="font-bold text-[#123D2B] text-xs block">
                    Supply Availability Calendar (12 Months — Peak / Transition / Off-peak)
                  </span>
                  <textarea
                    rows={2}
                    value={editFormData.supplyAvailabilityNote || ''}
                    onChange={(e) => setEditFormData({ ...editFormData, supplyAvailabilityNote: e.target.value })}
                    className="w-full mt-1.5 px-2.5 py-1.5 border border-[#DCE5DC] rounded-lg bg-white text-xs"
                    placeholder="e.g. Ships year-round from stock. New crop is processed from Feb to May..."
                  />
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {(editFormData.supplyCalendar || defaultSupplyCalendar).map((m, idx) => (
                    <div key={idx} className="p-2 rounded-xl bg-white border border-[#DCE5DC] space-y-1">
                      <div className="text-[11px] font-black text-[#123D2B]">{m.month}</div>
                      <select
                        value={m.level}
                        onChange={(e) => {
                          const arr = [...(editFormData.supplyCalendar || defaultSupplyCalendar)];
                          arr[idx] = { ...arr[idx], level: e.target.value };
                          setEditFormData({ ...editFormData, supplyCalendar: arr });
                        }}
                        className="w-full px-1.5 py-1 border border-[#DCE5DC] rounded text-[11px] font-semibold bg-gray-50"
                      >
                        <option value="Peak">Peak</option>
                        <option value="Transition">Transition</option>
                        <option value="Off-peak">Off-peak</option>
                      </select>
                      <input
                        type="text"
                        value={m.label}
                        onChange={(e) => {
                          const arr = [...(editFormData.supplyCalendar || defaultSupplyCalendar)];
                          arr[idx] = { ...arr[idx], label: e.target.value };
                          setEditFormData({ ...editFormData, supplyCalendar: arr });
                        }}
                        placeholder="Label (New Crop)"
                        className="w-full px-1.5 py-1 border border-[#DCE5DC] rounded text-[11px]"
                      />
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-3 pt-1">
                <input
                  type="checkbox"
                  id="featuredSlider"
                  checked={editFormData.featuredInSlider}
                  onChange={(e) => setEditFormData({ ...editFormData, featuredInSlider: e.target.checked })}
                  className="w-4 h-4 text-[#1F6848] rounded"
                />
                <label htmlFor="featuredSlider" className="font-semibold text-[#26352C]">
                  Show in Homepage Products Slider
                </label>
              </div>

              <div className="pt-4 border-t border-[#DCE5DC] flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsEditModalOpen(false)}
                  className="px-4 py-2 border border-[#DCE5DC] rounded-xl font-semibold text-[#59645C]"
                >
                  Cancel
                </button>
                <button type="submit" disabled={savingEdit} className="btn-secondary px-6 py-2">
                  {savingEdit ? 'Saving...' : 'Save Product Changes'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
