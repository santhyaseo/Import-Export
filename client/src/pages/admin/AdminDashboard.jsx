import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  Wheat,
  FolderTree,
  FileText,
  Users,
  Layout,
  Code2,
  Plus,
  Trash2,
  Edit,
  Eye,
  LogOut,
  CheckCircle2,
  Clock,
  Sparkles,
  ShieldCheck,
  Search,
  ExternalLink,
  ChevronRight,
  Save,
  AlertCircle,
  Award,
  ArrowUp,
  ArrowDown,
  Upload,
  HelpCircle,
  Menu,
  X,
  Globe,
  TrendingUp,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { SeoHelmet } from '../../components/SeoHelmet';
import { CertificationLogo } from '../../components/CertificationLogo';
import { api } from '../../services/api';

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

export const AdminDashboard = () => {
  const { user, isAuthenticated, logout, loading: authLoading } = useAuth();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState('overview'); // overview, products, categories, blogs, leads, homepage, schemas
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [productSearch, setProductSearch] = useState('');
  const [blogSearch, setBlogSearch] = useState('');
  const [leadSearch, setLeadSearch] = useState('');
  const [leadFilterStatus, setLeadFilterStatus] = useState('All');
  const [homeSubTab, setHomeSubTab] = useState('seo-hero'); // seo-hero, steps, headers
  const [loading, setLoading] = useState(false);
  const [feedbackMessage, setFeedbackMessage] = useState('');

  // Data states
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [blogs, setBlogs] = useState([]);
  const [leads, setLeads] = useState([]);
  const [certifications, setCertifications] = useState([]);
  const [ctaBanners, setCtaBanners] = useState([]);
  const [homeData, setHomeData] = useState(null);
  const [schemaData, setSchemaData] = useState(null);

  // Modals
  const [productModalOpen, setProductModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [productForm, setProductForm] = useState(initialProductState());

  const [categoryModalOpen, setCategoryModalOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState(null);
  const [categoryForm, setCategoryForm] = useState({ name: '', slug: '', description: '', image: '', featured: false });

  const [blogModalOpen, setBlogModalOpen] = useState(false);
  const [editingBlog, setEditingBlog] = useState(null);
  const [blogForm, setBlogForm] = useState({ title: '', slug: '', excerpt: '', content: '', coverImage: '', category: 'Agro Export Insights', author: 'Freelax Market Desk', readTime: '5 min read', tags: '' });

  const [certModalOpen, setCertModalOpen] = useState(false);
  const [editingCert, setEditingCert] = useState(null);
  const [certForm, setCertForm] = useState({
    title: '',
    shortCode: '',
    authority: '',
    badge: 'Verified Export',
    regNumber: '',
    logoUrl: '',
    description: '',
    scope: '',
    highlights: '',
    isActive: true,
    order: 0,
  });

  const [customSchemaModalOpen, setCustomSchemaModalOpen] = useState(false);
  const [editingCustomSchema, setEditingCustomSchema] = useState(null);
  const [customSchemaForm, setCustomSchemaForm] = useState({ title: '', schemaType: 'Custom', targetPage: 'all', rawJsonLd: '', isActive: true, description: '' });

  const [ctaModalOpen, setCtaModalOpen] = useState(false);
  const [editingCta, setEditingCta] = useState(null);
  const [ctaForm, setCtaForm] = useState({
    badge: 'Immediate Proforma & CIF Rates',
    title: '',
    subtitle: '',
    primaryButtonText: 'Send RFQ Inquiry Now',
    primaryButtonLink: '/contact',
    secondaryButtonText: 'Browse Full Catalog',
    secondaryButtonLink: '/products',
    targetPage: 'all',
    themeVariant: 'forest',
    isActive: true,
    order: 1,
  });

  function initialProductState() {
    return {
      title: '',
      slug: '',
      category: 'Basmati & Non-Basmati Rice',
      categorySlug: 'rice',
      shortDescription: '',
      fullDescription: '',
      originCountry: 'India',
      hsCode: '',
      minOrderQuantity: '1x20ft Container (approx 25 MT)',
      shelfLife: '12 - 24 Months (Cool & Dry Storage)',
      storageConditions: 'Store in cool, dry, ventilated warehouse away from direct sunlight & moisture.',
      loadingPorts: 'Mundra (INMUN), Kandla (INIXY) & Nhava Sheva (INNSA)',
      containerLoadability: '20ft FCL: 24-25 MT | 40ft FCL: 27-28 MT',
      supplyCapacity: '500+ Metric Tons / Month (Year-Round Stock)',
      harvestSeason: 'Year-Round Supply (Current Crop Available)',
      incoterms: 'FOB (Mundra / JNPT), CFR, CIF Destination Port',
      paymentTerms: '100% Irrevocable L/C at Sight or Advance T/T',
      supplyAvailabilityNote: 'Ships year-round from inspected warehouse stock. Peak new-crop arrival is the optimal window to lock in annual export contracts.',
      supplyCalendar: defaultSupplyCalendar,
      primaryImage: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=800&q=80',
      featuredInSlider: true,
      packagingOptions: '25kg PP Bags, 50kg Jute Bags, Non-Woven Custom Brand Bags',
      specifications: [
        { label: 'Purity', value: '99% Min' },
        { label: 'Moisture', value: '12% Max' },
      ],
    };
  }

  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      navigate('/admin/login');
    }
  }, [authLoading, isAuthenticated, navigate]);

  const loadAllData = async () => {
    setLoading(true);
    try {
      const [pRes, cRes, bRes, lRes, hRes, sRes, certRes, ctaRes] = await Promise.all([
        api.getProducts(),
        api.getCategories(),
        api.getBlogs(),
        api.getLeads(),
        api.getHomeData(),
        api.getAllSchemaSettings(),
        api.getCertifications(true),
        api.getCtaBanners({ all: 'true' }),
      ]);
      if (pRes.success) setProducts(pRes.data);
      if (cRes.success) setCategories(cRes.data);
      if (bRes.success) setBlogs(bRes.data);
      if (lRes.success) setLeads(lRes.data);
      if (hRes.success) setHomeData(hRes.data);
      if (sRes.success) setSchemaData(sRes.data);
      if (certRes.success) setCertifications(certRes.data);
      if (ctaRes.success) setCtaBanners(ctaRes.data);
    } catch (err) {
      console.warn('Dashboard load error:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isAuthenticated) {
      loadAllData();
    }
  }, [isAuthenticated]);

  const showToast = (msg) => {
    setFeedbackMessage(msg);
    setTimeout(() => setFeedbackMessage(''), 3500);
  };

  // --- PRODUCT ACTIONS ---
  const handleOpenProductModal = (prod = null) => {
    if (prod) {
      setEditingProduct(prod);
      setProductForm({
        ...prod,
        packagingOptions: Array.isArray(prod.packagingOptions) ? prod.packagingOptions.join(', ') : prod.packagingOptions || '',
        specifications: prod.specifications && prod.specifications.length > 0 ? prod.specifications : [{ label: '', value: '' }],
        supplyAvailabilityNote:
          prod.supplyAvailabilityNote ||
          `${prod.title} ships year-round from inspected warehouse stock. Peak new-crop arrival is the optimal window to lock in annual export contracts.`,
        supplyCalendar:
          Array.isArray(prod.supplyCalendar) && prod.supplyCalendar.length === 12
            ? prod.supplyCalendar
            : defaultSupplyCalendar,
      });
    } else {
      setEditingProduct(null);
      setProductForm(initialProductState());
    }
    setProductModalOpen(true);
  };

  const handleSaveProduct = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        ...productForm,
        packagingOptions: typeof productForm.packagingOptions === 'string'
          ? productForm.packagingOptions.split(',').map((s) => s.trim()).filter(Boolean)
          : productForm.packagingOptions,
      };

      if (editingProduct) {
        const res = await api.updateProduct(editingProduct._id || editingProduct.slug, payload);
        if (res.success) {
          showToast('Product updated successfully!');
          setProductModalOpen(false);
          loadAllData();
        } else {
          alert(res.message);
        }
      } else {
        const res = await api.createProduct(payload);
        if (res.success) {
          showToast('New product added successfully!');
          setProductModalOpen(false);
          loadAllData();
        } else {
          alert(res.message);
        }
      }
    } catch (err) {
      alert(err.message);
    }
  };

  const handleDeleteProduct = async (id, title) => {
    if (window.confirm(`Are you sure you want to delete ${title}?`)) {
      const res = await api.deleteProduct(id);
      if (res.success) {
        showToast('Product deleted');
        loadAllData();
      }
    }
  };

  // --- CATEGORY ACTIONS ---
  const handleOpenCategoryModal = (cat = null) => {
    if (cat) {
      setEditingCategory(cat);
      setCategoryForm({ name: cat.name, slug: cat.slug, description: cat.description || '', image: cat.image || '', featured: Boolean(cat.featured) });
    } else {
      setEditingCategory(null);
      setCategoryForm({ name: '', slug: '', description: '', image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=800&q=80', featured: false });
    }
    setCategoryModalOpen(true);
  };

  const handleSaveCategory = async (e) => {
    e.preventDefault();
    try {
      if (editingCategory) {
        const res = await api.updateCategory(editingCategory._id || editingCategory.slug, categoryForm);
        if (res.success) {
          showToast('Category updated!');
          setCategoryModalOpen(false);
          loadAllData();
        }
      } else {
        const res = await api.createCategory(categoryForm);
        if (res.success) {
          showToast('Category created!');
          setCategoryModalOpen(false);
          loadAllData();
        }
      }
    } catch (err) {
      alert(err.message);
    }
  };

  const handleDeleteCategory = async (id, name) => {
    if (window.confirm(`Delete category "${name}"?`)) {
      const res = await api.deleteCategory(id);
      if (res.success) {
        showToast('Category deleted');
        loadAllData();
      }
    }
  };

  // --- BLOG ACTIONS ---
  const handleOpenBlogModal = (blog = null) => {
    if (blog) {
      setEditingBlog(blog);
      setBlogForm({
        title: blog.title,
        slug: blog.slug,
        excerpt: blog.excerpt,
        content: blog.content,
        coverImage: blog.coverImage,
        category: blog.category,
        author: blog.author,
        readTime: blog.readTime,
        tags: Array.isArray(blog.tags) ? blog.tags.join(', ') : '',
      });
    } else {
      setEditingBlog(null);
      setBlogForm({
        title: '',
        slug: '',
        excerpt: '',
        content: '',
        coverImage: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=1000&q=80',
        category: 'Agro Export Insights',
        author: 'Freelax Market Desk',
        readTime: '5 min read',
        tags: 'Basmati, Export, Incoterms',
      });
    }
    setBlogModalOpen(true);
  };

  const handleSaveBlog = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        ...blogForm,
        tags: blogForm.tags.split(',').map((t) => t.trim()).filter(Boolean),
      };

      if (editingBlog) {
        const res = await api.updateBlog(editingBlog._id || editingBlog.slug, payload);
        if (res.success) {
          showToast('Article updated!');
          setBlogModalOpen(false);
          loadAllData();
        }
      } else {
        const res = await api.createBlog(payload);
        if (res.success) {
          showToast('Article published!');
          setBlogModalOpen(false);
          loadAllData();
        }
      }
    } catch (err) {
      alert(err.message);
    }
  };

  const handleDeleteBlog = async (id, title) => {
    if (window.confirm(`Delete blog "${title}"?`)) {
      const res = await api.deleteBlog(id);
      if (res.success) {
        showToast('Article deleted');
        loadAllData();
      }
    }
  };

  // --- LEADS ACTIONS ---
  const handleUpdateLeadStatus = async (id, newStatus) => {
    try {
      const res = await api.updateLeadStatus(id, { status: newStatus });
      if (res.success) {
        showToast(`Lead marked as ${newStatus}`);
        loadAllData();
      }
    } catch (err) {
      alert(err.message);
    }
  };

  const handleDeleteLead = async (id) => {
    if (window.confirm('Delete this inquiry record?')) {
      const res = await api.deleteLead(id);
      if (res.success) {
        showToast('Lead inquiry removed');
        loadAllData();
      }
    }
  };

  // --- HOMEPAGE CMS ACTIONS ---
  const handleSaveHomeData = async (e) => {
    e.preventDefault();
    try {
      const res = await api.updateHomeData(homeData);
      if (res.success) {
        showToast('Homepage sections & SEO meta updated successfully!');
      }
    } catch (err) {
      alert(err.message);
    }
  };

  // --- CERTIFICATION ACTIONS ---
  const handleOpenCertModal = (cert = null) => {
    if (cert) {
      setEditingCert(cert);
      setCertForm({
        title: cert.title || '',
        shortCode: cert.shortCode || '',
        authority: cert.authority || '',
        badge: cert.badge || 'Verified Export',
        regNumber: cert.regNumber || '',
        logoUrl: cert.logoUrl || '',
        description: cert.description || '',
        scope: cert.scope || '',
        highlights: Array.isArray(cert.highlights) ? cert.highlights.join(', ') : '',
        isActive: cert.isActive !== undefined ? cert.isActive : true,
        order: cert.order || 0,
      });
    } else {
      setEditingCert(null);
      setCertForm({
        title: '',
        shortCode: '',
        authority: '',
        badge: 'Verified Export',
        regNumber: '',
        logoUrl: '',
        description: '',
        scope: '',
        highlights: 'Verified Registration, Export Compliant',
        isActive: true,
        order: certifications.length + 1,
      });
    }
    setCertModalOpen(true);
  };

  const handleCertLogoUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const res = await api.uploadImage(file);
      if (res.success && res.url) {
        setCertForm((prev) => ({ ...prev, logoUrl: res.url }));
        showToast('Logo uploaded!');
      } else {
        alert(res.message || 'Upload failed');
      }
    } catch (err) {
      alert('Upload error: ' + err.message);
    }
  };

  const handleSaveCert = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        ...certForm,
        highlights: certForm.highlights
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean),
        order: Number(certForm.order) || 0,
      };
      if (editingCert) {
        const res = await api.updateCertification(editingCert.id || editingCert._id, payload);
        if (res.success) {
          showToast('Certification updated!');
          setCertModalOpen(false);
          loadAllData();
        } else {
          alert(res.message);
        }
      } else {
        const res = await api.createCertification(payload);
        if (res.success) {
          showToast('New Certification added!');
          setCertModalOpen(false);
          loadAllData();
        } else {
          alert(res.message);
        }
      }
    } catch (err) {
      alert(err.message);
    }
  };

  const handleDeleteCert = async (id, title) => {
    if (window.confirm(`Delete certification "${title}"?`)) {
      const res = await api.deleteCertification(id);
      if (res.success) {
        showToast('Certification deleted');
        loadAllData();
      }
    }
  };

  // --- CTA BANNER ACTIONS (GLOBAL & PER-PAGE) ---
  const handleOpenCtaModal = (cta = null) => {
    if (cta) {
      setEditingCta(cta);
      setCtaForm({
        badge: cta.badge || '',
        title: cta.title || '',
        subtitle: cta.subtitle || '',
        primaryButtonText: cta.primaryButtonText || 'Send RFQ Inquiry Now',
        primaryButtonLink: cta.primaryButtonLink || '/contact',
        secondaryButtonText: cta.secondaryButtonText || 'Browse Full Catalog',
        secondaryButtonLink: cta.secondaryButtonLink || '/products',
        targetPage: cta.targetPage || 'all',
        themeVariant: cta.themeVariant || 'forest',
        isActive: cta.isActive !== undefined ? cta.isActive : true,
        order: cta.order || 1,
      });
    } else {
      setEditingCta(null);
      setCtaForm({
        badge: 'Immediate Proforma & CIF Rates',
        title: '',
        subtitle: '',
        primaryButtonText: 'Send RFQ Inquiry Now',
        primaryButtonLink: '/contact',
        secondaryButtonText: 'Browse Full Catalog',
        secondaryButtonLink: '/products',
        targetPage: 'all',
        themeVariant: 'forest',
        isActive: true,
        order: ctaBanners.length + 1,
      });
    }
    setCtaModalOpen(true);
  };

  const handleSaveCta = async (e) => {
    e.preventDefault();
    try {
      const payload = { ...ctaForm, order: Number(ctaForm.order) || 0 };
      if (editingCta) {
        const res = await api.updateCtaBanner(editingCta.id || editingCta._id, payload);
        if (res.success) {
          showToast('CTA Banner updated live!');
          setCtaModalOpen(false);
          loadAllData();
        } else {
          alert(res.message);
        }
      } else {
        const res = await api.createCtaBanner(payload);
        if (res.success) {
          showToast('New CTA Banner added!');
          setCtaModalOpen(false);
          loadAllData();
        } else {
          alert(res.message);
        }
      }
    } catch (err) {
      alert(err.message);
    }
  };

  const handleDeleteCta = async (id, title) => {
    if (window.confirm(`Delete CTA Banner "${title}"?`)) {
      const res = await api.deleteCtaBanner(id);
      if (res.success) {
        showToast('CTA Banner deleted');
        loadAllData();
      }
    }
  };

  // --- SCHEMA ACTIONS (MONKEYLINK / SATHYA INFOTECH STYLE) ---
  const handleSaveBaseSchema = async (e) => {
    e.preventDefault();
    try {
      const res = await api.updateBaseSchemaSettings({
        organizationSchema: schemaData.organizationSchema,
        websiteSchema: schemaData.websiteSchema,
      });
      if (res.success) {
        showToast('Base Organization & WebSite Schemas updated live!');
      }
    } catch (err) {
      alert(err.message);
    }
  };

  const handleOpenCustomSchemaModal = (schema = null) => {
    if (schema) {
      setEditingCustomSchema(schema);
      setCustomSchemaForm({
        title: schema.title,
        schemaType: schema.schemaType || 'Custom',
        targetPage: schema.targetPage || 'all',
        rawJsonLd: typeof schema.rawJsonLd === 'string' ? schema.rawJsonLd : JSON.stringify(schema.rawJsonLd, null, 2),
        isActive: schema.isActive !== undefined ? schema.isActive : true,
        description: schema.description || '',
      });
    } else {
      setEditingCustomSchema(null);
      setCustomSchemaForm({
        title: 'Custom LocalBusiness Schema',
        schemaType: 'Custom',
        targetPage: 'home',
        rawJsonLd: JSON.stringify(
          {
            '@context': 'https://schema.org',
            '@type': 'LocalBusiness',
            name: 'Freelax International Exim',
            telephone: '+91 98765 43210',
            priceRange: '$$$$',
          },
          null,
          2
        ),
        isActive: true,
        description: 'Targeted rich snippet for agricultural exporters',
      });
    }
    setCustomSchemaModalOpen(true);
  };

  const handleSaveCustomSchema = async (e) => {
    e.preventDefault();
    try {
      // Validate JSON syntax
      try {
        JSON.parse(customSchemaForm.rawJsonLd);
      } catch (err) {
        alert('Invalid JSON-LD syntax! Please ensure valid JSON formatting.');
        return;
      }

      if (editingCustomSchema) {
        const res = await api.updateCustomSchema(editingCustomSchema._id || editingCustomSchema.id, customSchemaForm);
        if (res.success) {
          showToast('Custom schema updated live!');
          setCustomSchemaModalOpen(false);
          loadAllData();
        }
      } else {
        const res = await api.addCustomSchema(customSchemaForm);
        if (res.success) {
          showToast('New Custom Schema injected live!');
          setCustomSchemaModalOpen(false);
          loadAllData();
        }
      }
    } catch (err) {
      alert(err.message);
    }
  };

  const handleDeleteCustomSchema = async (id, title) => {
    if (window.confirm(`Delete schema "${title}"?`)) {
      const res = await api.deleteCustomSchema(id);
      if (res.success) {
        showToast('Schema removed from live head');
        loadAllData();
      }
    }
  };

  const newLeadsCount = leads.filter((l) => l.status === 'New').length;

  const navGroups = [
    {
      title: 'Core & Catalog',
      items: [
        { id: 'overview', label: 'Overview', subtitle: 'Executive metrics, shortcuts & recent RFQs', icon: Layout },
        { id: 'products', label: 'Products Catalog', subtitle: 'Commodities, export specs & supply calendar', icon: Wheat, count: products.length },
        { id: 'categories', label: 'Categories', subtitle: 'Organize core agricultural categories', icon: FolderTree, count: categories.length },
        {
          id: 'leads',
          label: 'Inquiries & RFQs',
          subtitle: 'Manage commercial buyer inquiries & statuses',
          icon: Users,
          count: leads.length,
          badge: newLeadsCount > 0 ? `${newLeadsCount} New` : null,
        },
      ],
    },
    {
      title: 'Content & Trust',
      items: [
        { id: 'homepage', label: 'Home & SEO CMS', subtitle: 'Meta SEO, hero banner & step-by-step process', icon: Globe },
        { id: 'certifications', label: 'Certifications', subtitle: 'APEDA, FSSAI, ISO badges & marquee logos', icon: Award, count: certifications.length },
        { id: 'blogs', label: 'Export Blogs', subtitle: 'Market research articles & trade insights', icon: FileText, count: blogs.length },
        { id: 'faqs', label: 'FAQs Manager', subtitle: 'Buyer questions & accordion answers', icon: HelpCircle, count: homeData?.faqs?.length || 0 },
      ],
    },
    {
      title: 'Growth & Tech',
      items: [
        { id: 'ctas', label: 'CTA Banners', subtitle: 'Conversion banners above footer & pages', icon: Sparkles, count: ctaBanners.length },
        { id: 'schemas', label: 'Live Schema', subtitle: 'JSON-LD structured data & Knowledge Graph', icon: Code2, badge: 'Live' },
      ],
    },
  ];

  const activeNavItem = navGroups.flatMap((g) => g.items).find((item) => item.id === activeTab) || navGroups[0].items[0];

  const selectTab = (tabId) => {
    setActiveTab(tabId);
    setSidebarOpen(false);
  };

  const renderSidebarContent = (isMobile = false) => (
    <div className="flex flex-col h-full bg-[#123D2B] text-white select-none">
      {/* Brand Header */}
      <div className="px-5 py-5 border-b border-[#1b4b35] flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-10 h-10 rounded-xl bg-[#1F6848] border border-[#2a7d58] text-[#F3EBDD] flex items-center justify-center shrink-0 shadow-sm">
            <Wheat className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <div className="font-serif font-black text-sm tracking-wide text-white truncate">Freelax Admin</div>
            <div className="text-[10px] font-semibold uppercase tracking-wider text-[#F3EBDD]/80">
              Export Control Center
            </div>
          </div>
        </div>
        {isMobile && (
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="p-1.5 rounded-lg text-[#ccd8cc] hover:text-white hover:bg-[#1b4b35] transition"
            aria-label="Close navigation menu"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Navigation Groups */}
      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-5">
        {navGroups.map((group) => (
          <div key={group.title}>
            <div className="px-3 mb-2 text-[10px] font-bold uppercase tracking-widest text-[#9cb5a8]">
              {group.title}
            </div>
            <div className="space-y-1">
              {group.items.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => selectTab(item.id)}
                    className={`w-full flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl text-xs font-semibold transition ${
                      isActive
                        ? 'bg-[#1F6848] text-white shadow-sm ring-1 ring-[#F3EBDD]/30'
                        : 'text-[#d4e0d8] hover:bg-[#194d37] hover:text-white'
                    }`}
                  >
                    <span className="flex items-center gap-2.5 min-w-0">
                      <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-[#F3EBDD]' : 'text-[#9cb5a8]'}`} />
                      <span className="truncate">{item.label}</span>
                    </span>
                    <span className="flex items-center gap-1 shrink-0">
                      {item.badge ? (
                        <span
                          className={`px-1.5 py-0.5 rounded-full text-[10px] font-black ${
                            isActive ? 'bg-[#F3EBDD] text-[#123D2B]' : 'bg-[#F3EBDD]/90 text-[#123D2B]'
                          }`}
                        >
                          {item.badge}
                        </span>
                      ) : typeof item.count === 'number' ? (
                        <span
                          className={`text-[10px] font-bold px-1.5 py-0.5 rounded-md ${
                            isActive ? 'bg-[#123D2B]/40 text-[#F3EBDD]' : 'bg-[#0e3022] text-[#b8cbbd]'
                          }`}
                        >
                          {item.count}
                        </span>
                      ) : null}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* Sidebar User & Quick Links Footer */}
      <div className="p-4 border-t border-[#1b4b35] bg-[#0f3424] space-y-3">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-full bg-[#F3EBDD] text-[#123D2B] font-black text-xs flex items-center justify-center shrink-0">
            {(user?.email || 'A').charAt(0).toUpperCase()}
          </div>
          <div className="min-w-0">
            <div className="text-xs font-bold text-white truncate">{user?.email || 'admin@freelax.com'}</div>
            <div className="text-[10px] text-[#9cb5a8]">Full Administrator</div>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-2">
          <a
            href="/"
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-center gap-1 px-2.5 py-2 rounded-xl bg-[#194d37] hover:bg-[#1F6848] text-[11px] font-bold text-[#F3EBDD] transition"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span>Live Site</span>
          </a>
          <button
            type="button"
            onClick={() => {
              logout();
              navigate('/admin/login');
            }}
            className="flex items-center justify-center gap-1 px-2.5 py-2 rounded-xl bg-red-950/60 hover:bg-red-900/80 text-[11px] font-bold text-red-200 border border-red-800/40 transition"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Sign Out</span>
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="bg-[#F7F5EC] min-h-screen text-[#26352C]">
      <SeoHelmet title="Admin Control Center | Freelax International" />

      {/* Toast Feedback */}
      {feedbackMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#123D2B] text-white px-5 py-3 rounded-xl shadow-2xl border border-[#1F6848] text-xs font-bold flex items-center gap-2 animate-in fade-in slide-in-from-bottom-3">
          <CheckCircle2 className="w-4 h-4 text-[#F3EBDD]" />
          <span>{feedbackMessage}</span>
        </div>
      )}

      {/* Desktop Fixed Sidebar */}
      <aside className="hidden lg:fixed lg:inset-y-0 lg:left-0 lg:z-30 lg:flex lg:w-64 lg:flex-col border-r border-[#1b4b35] shadow-xl">
        {renderSidebarContent(false)}
      </aside>

      {/* Mobile Slide-In Navigation Drawer */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-xs transition-opacity"
            onClick={() => setSidebarOpen(false)}
          />
          <aside className="relative z-10 w-72 max-w-[85vw] h-full shadow-2xl">
            {renderSidebarContent(true)}
          </aside>
        </div>
      )}

      {/* Main Workspace Area */}
      <div className="lg:pl-64 flex flex-col min-h-screen">
        {/* Sticky Top Workspace Header */}
        <header className="sticky top-0 z-20 bg-white/95 backdrop-blur-sm border-b border-[#DCE5DC] px-4 sm:px-6 lg:px-8 py-3.5">
          <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <button
                type="button"
                onClick={() => setSidebarOpen(true)}
                className="lg:hidden p-2 rounded-xl border border-[#DCE5DC] bg-[#F7F5EC] text-[#123D2B] hover:bg-[#E5EDE5] transition shrink-0"
                aria-label="Open admin navigation"
              >
                <Menu className="w-5 h-5" />
              </button>
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <h1 className="text-base sm:text-xl font-black text-[#123D2B] font-serif truncate">
                    {activeNavItem.label}
                  </h1>
                  <span className="hidden sm:inline-flex bg-[#E5EDE5] text-[#123D2B] text-[10px] font-bold px-2 py-0.5 rounded-full shrink-0">
                    Admin Workspace
                  </span>
                </div>
                <p className="text-[11px] sm:text-xs text-[#59645C] truncate">{activeNavItem.subtitle}</p>
              </div>
            </div>

            <div className="flex items-center gap-2 sm:gap-3 shrink-0">
              <button
                type="button"
                onClick={() => handleOpenProductModal()}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#123D2B] hover:bg-[#1F6848] text-white text-xs font-bold shadow-xs transition"
              >
                <Plus className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Add Commodity</span>
                <span className="sm:hidden">Product</span>
              </button>
              <a
                href="/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-2 border border-[#DCE5DC] rounded-xl text-xs font-bold text-[#26352C] hover:bg-[#F7F5EC] transition"
                title="View Live Website"
              >
                <ExternalLink className="w-3.5 h-3.5 text-[#1F6848]" />
                <span className="hidden md:inline">View Live Site</span>
              </a>
            </div>
          </div>
        </header>

        <main className="flex-1 px-4 sm:px-6 lg:px-8 py-6">
          <div className="max-w-7xl mx-auto space-y-6">
        {/* TAB 1: OVERVIEW */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            {/* Quick Actions Bar */}
            <div className="bg-white rounded-2xl p-4 sm:p-5 border border-[#DCE5DC] shadow-soft flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h2 className="text-sm sm:text-base font-black text-[#123D2B]">Quick Export CMS Actions</h2>
                <p className="text-[11px] sm:text-xs text-[#59645C]">
                  Jump straight into adding products, publishing blogs, or updating buyer FAQs.
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => handleOpenProductModal()}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#123D2B] hover:bg-[#1F6848] text-white text-xs font-bold transition"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Commodity</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleOpenBlogModal()}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#F3EBDD] hover:bg-[#e9decb] text-[#123D2B] text-xs font-bold transition"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Blog</span>
                </button>
                <button
                  type="button"
                  onClick={() => selectTab('faqs')}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-[#DCE5DC] hover:bg-[#E5EDE5] text-[#26352C] text-xs font-bold transition"
                >
                  <HelpCircle className="w-3.5 h-3.5 text-[#1F6848]" />
                  <span>Manage FAQs</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleOpenCtaModal()}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-[#DCE5DC] hover:bg-[#E5EDE5] text-[#26352C] text-xs font-bold transition"
                >
                  <Sparkles className="w-3.5 h-3.5 text-[#1F6848]" />
                  <span>CTA Banner</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleOpenCustomSchemaModal()}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-[#DCE5DC] hover:bg-[#E5EDE5] text-[#26352C] text-xs font-bold transition"
                >
                  <Code2 className="w-3.5 h-3.5 text-[#1F6848]" />
                  <span>Inject Schema</span>
                </button>
              </div>
            </div>

            {/* Quick KPI Metrics */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
              <div
                onClick={() => selectTab('products')}
                className="bg-white p-5 rounded-2xl border border-[#DCE5DC] shadow-soft cursor-pointer hover:border-[#1F6848] transition group"
              >
                <div className="flex justify-between items-center text-xs text-[#59645C] font-semibold mb-2">
                  <span>Export Commodities</span>
                  <div className="w-8 h-8 rounded-xl bg-[#E5EDE5] text-[#123D2B] flex items-center justify-center group-hover:bg-[#123D2B] group-hover:text-white transition">
                    <Wheat className="w-4 h-4" />
                  </div>
                </div>
                <div className="text-2xl sm:text-3xl font-black text-[#26352C]">{products.length}</div>
                <div className="text-[11px] text-[#1F6848] font-semibold mt-1 flex items-center gap-1">
                  <span>Manage Catalog</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </div>
              </div>

              <div
                onClick={() => selectTab('leads')}
                className="bg-white p-5 rounded-2xl border border-[#DCE5DC] shadow-soft cursor-pointer hover:border-[#1F6848] transition group"
              >
                <div className="flex justify-between items-center text-xs text-[#59645C] font-semibold mb-2">
                  <span>Buyer Inquiries</span>
                  <div className="w-8 h-8 rounded-xl bg-[#E5EDE5] text-[#123D2B] flex items-center justify-center group-hover:bg-[#123D2B] group-hover:text-white transition">
                    <Users className="w-4 h-4" />
                  </div>
                </div>
                <div className="text-2xl sm:text-3xl font-black text-[#26352C] flex items-center gap-2">
                  {leads.length}
                  {newLeadsCount > 0 && (
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                      {newLeadsCount} New
                    </span>
                  )}
                </div>
                <div className="text-[11px] text-[#1F6848] font-semibold mt-1 flex items-center gap-1">
                  <span>Review Leads CRM</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </div>
              </div>

              <div
                onClick={() => selectTab('blogs')}
                className="bg-white p-5 rounded-2xl border border-[#DCE5DC] shadow-soft cursor-pointer hover:border-[#1F6848] transition group"
              >
                <div className="flex justify-between items-center text-xs text-[#59645C] font-semibold mb-2">
                  <span>Published Blogs</span>
                  <div className="w-8 h-8 rounded-xl bg-[#E5EDE5] text-[#123D2B] flex items-center justify-center group-hover:bg-[#123D2B] group-hover:text-white transition">
                    <FileText className="w-4 h-4" />
                  </div>
                </div>
                <div className="text-2xl sm:text-3xl font-black text-[#26352C]">{blogs.length}</div>
                <div className="text-[11px] text-[#1F6848] font-semibold mt-1 flex items-center gap-1">
                  <span>Write & Edit Blogs</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </div>
              </div>

              <div
                onClick={() => selectTab('ctas')}
                className="bg-white p-5 rounded-2xl border border-[#DCE5DC] shadow-soft cursor-pointer hover:border-[#1F6848] transition group"
              >
                <div className="flex justify-between items-center text-xs text-[#59645C] font-semibold mb-2">
                  <span>FAQs & CTA Banners</span>
                  <div className="w-8 h-8 rounded-xl bg-[#E5EDE5] text-[#123D2B] flex items-center justify-center group-hover:bg-[#123D2B] group-hover:text-white transition">
                    <TrendingUp className="w-4 h-4" />
                  </div>
                </div>
                <div className="text-2xl sm:text-3xl font-black text-[#26352C]">
                  {(homeData?.faqs?.length || 0) + ctaBanners.length}
                </div>
                <div className="text-[11px] text-[#1F6848] font-semibold mt-1 flex items-center gap-1">
                  <span>{homeData?.faqs?.length || 0} FAQs • {ctaBanners.length} CTAs</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </div>
              </div>
            </div>

            {/* 2-Column Workspace Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Recent Buyer Inquiries (2/3 width on desktop) */}
              <div className="lg:col-span-2 bg-white rounded-3xl p-5 sm:p-6 border border-[#DCE5DC] shadow-soft">
                <div className="flex justify-between items-center mb-4">
                  <div>
                    <h3 className="text-base sm:text-lg font-bold text-[#26352C]">Recent Buyer Inquiries</h3>
                    <p className="text-[11px] text-[#59645C]">Latest quote requests from global importers</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => selectTab('leads')}
                    className="text-xs font-bold text-[#1F6848] hover:underline"
                  >
                    View All ({leads.length}) →
                  </button>
                </div>

                {leads.length === 0 ? (
                  <div className="text-center py-8 text-xs text-[#59645C] bg-[#F7F5EC] rounded-2xl border border-dashed border-[#DCE5DC]">
                    No commercial inquiries received yet.
                  </div>
                ) : (
                  <div className="divide-y divide-[#DCE5DC]">
                    {leads.slice(0, 5).map((lead, idx) => (
                      <div key={lead.id || lead._id || idx} className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                        <div className="min-w-0">
                          <div className="font-bold text-[#26352C] truncate">
                            {lead.name} <span className="font-normal text-[#59645C]">• {lead.company || lead.country}</span>
                          </div>
                          <div className="text-[#59645C] text-[11px] truncate">
                            Inquired: <strong className="text-[#123D2B]">{lead.productInquired}</strong> ({lead.quantityNeeded || '1 FCL'})
                          </div>
                        </div>
                        <div className="flex items-center justify-between sm:justify-end gap-2.5 shrink-0">
                          <span
                            className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                              lead.status === 'New'
                                ? 'bg-emerald-100 text-emerald-800'
                                : lead.status === 'Quotation Sent'
                                ? 'bg-amber-100 text-amber-800'
                                : 'bg-gray-100 text-gray-700'
                            }`}
                          >
                            {lead.status}
                          </span>
                          <span className="text-[10px] text-gray-400">
                            {new Date(lead.createdAt).toLocaleDateString()}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* CMS Modules Quick Jump (1/3 width on desktop) */}
              <div className="bg-white rounded-3xl p-5 sm:p-6 border border-[#DCE5DC] shadow-soft space-y-3">
                <div>
                  <h3 className="text-base sm:text-lg font-bold text-[#26352C]">CMS Modules</h3>
                  <p className="text-[11px] text-[#59645C]">Direct shortcuts to site sections</p>
                </div>
                <div className="space-y-2.5">
                  {[
                    { id: 'homepage', title: 'Homepage & SEO CMS', desc: `${homeData?.exportProcess?.steps?.length || 0} export steps & hero copy`, icon: Globe },
                    { id: 'categories', title: 'Categories Manager', desc: `${categories.length} core categories configured`, icon: FolderTree },
                    { id: 'certifications', title: 'Certifications Marquee', desc: `${certifications.length} verified export badges`, icon: Award },
                    { id: 'schemas', title: 'Live JSON-LD Schemas', desc: `${(schemaData?.customSchemas?.length || 0) + 2} structured schemas active`, icon: Code2 },
                  ].map((mod) => {
                    const ModIcon = mod.icon;
                    return (
                      <button
                        key={mod.id}
                        type="button"
                        onClick={() => selectTab(mod.id)}
                        className="w-full p-3 rounded-2xl border border-[#DCE5DC] bg-[#F7F5EC]/60 hover:bg-[#E5EDE5]/60 hover:border-[#1F6848] transition flex items-center justify-between gap-3 text-left"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <div className="w-9 h-9 rounded-xl bg-white border border-[#DCE5DC] text-[#123D2B] flex items-center justify-center shrink-0">
                            <ModIcon className="w-4 h-4" />
                          </div>
                          <div className="min-w-0">
                            <div className="text-xs font-bold text-[#26352C] truncate">{mod.title}</div>
                            <div className="text-[10px] text-[#59645C] truncate">{mod.desc}</div>
                          </div>
                        </div>
                        <ChevronRight className="w-4 h-4 text-[#59645C] shrink-0" />
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: PRODUCTS MANAGER */}
        {activeTab === 'products' && (() => {
          const q = productSearch.trim().toLowerCase();
          const filteredProducts = products.filter(
            (prod) =>
              !q ||
              prod.title?.toLowerCase().includes(q) ||
              prod.category?.toLowerCase().includes(q) ||
              prod.slug?.toLowerCase().includes(q) ||
              prod.originCountry?.toLowerCase().includes(q)
          );
          return (
          <div className="bg-white rounded-3xl p-5 sm:p-8 border border-[#DCE5DC] shadow-soft space-y-5">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div>
                <h2 className="text-lg sm:text-xl font-bold text-[#26352C]">Agro Products Catalog ({filteredProducts.length})</h2>
                <p className="text-xs text-[#59645C]">
                  Add, edit, delete, and control display in Hero Sub-Slider.
                </p>
              </div>
              <button onClick={() => handleOpenProductModal()} className="btn-secondary text-xs py-2 px-4 shrink-0">
                <Plus className="w-4 h-4" />
                <span>Add New Commodity</span>
              </button>
            </div>

            {/* Search Input */}
            <div className="relative">
              <Search className="w-4 h-4 text-[#59645C] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={productSearch}
                onChange={(e) => setProductSearch(e.target.value)}
                placeholder="Search commodities by name, category, origin, or slug..."
                className="w-full pl-10 pr-9 py-2.5 bg-[#F7F5EC] border border-[#DCE5DC] rounded-xl text-xs focus:outline-none focus:border-[#1F6848] focus:bg-white transition"
              />
              {productSearch && (
                <button
                  type="button"
                  onClick={() => setProductSearch('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#123D2B] text-xs font-bold"
                >
                  ✕
                </button>
              )}
            </div>

            {/* Mobile Card List */}
            <div className="sm:hidden space-y-3">
              {filteredProducts.length === 0 ? (
                <div className="text-center py-8 text-xs text-[#59645C]">No products match your search.</div>
              ) : (
                filteredProducts.map((prod, idx) => (
                  <div key={prod.id || prod._id || prod.slug || idx} className="p-4 rounded-2xl border border-[#DCE5DC] bg-[#F7F5EC]/50 space-y-3">
                    <div className="flex items-center gap-3">
                      <img
                        src={prod.primaryImage || 'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=100&q=80'}
                        alt=""
                        className="w-12 h-12 rounded-xl object-cover border border-[#DCE5DC] shrink-0"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="font-bold text-[#26352C] text-xs truncate">{prod.title}</div>
                        <div className="text-[11px] text-[#59645C] truncate">{prod.category} • {prod.originCountry || 'India'}</div>
                        <div className="text-[10px] text-gray-400 font-mono truncate">/{prod.slug}</div>
                      </div>
                    </div>
                    <div className="flex items-center justify-between pt-2 border-t border-[#DCE5DC] text-xs">
                      <div className="flex items-center gap-2">
                        <span className="px-2 py-0.5 rounded bg-white border border-[#DCE5DC] text-[10px] font-semibold">
                          MOQ: {prod.minOrderQuantity || '1 FCL'}
                        </span>
                        {prod.featuredInSlider && (
                          <span className="bg-emerald-100 text-emerald-800 text-[10px] font-bold px-2 py-0.5 rounded">Slider</span>
                        )}
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Link to={`/product/${prod.slug}`} target="_blank" className="p-1.5 rounded-lg bg-white border border-[#DCE5DC] text-gray-600">
                          <Eye className="w-3.5 h-3.5" />
                        </Link>
                        <button onClick={() => handleOpenProductModal(prod)} className="p-1.5 rounded-lg bg-white border border-[#DCE5DC] text-[#1F6848]">
                          <Edit className="w-3.5 h-3.5" />
                        </button>
                        <button onClick={() => handleDeleteProduct(prod.id || prod._id || prod.slug, prod.title)} className="p-1.5 rounded-lg bg-white border border-[#DCE5DC] text-red-500">
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Desktop Table */}
            <div className="hidden sm:block overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#F7F5EC] text-[#26352C] border-b border-[#DCE5DC]">
                  <tr>
                    <th className="p-3">Commodity</th>
                    <th className="p-3">Category</th>
                    <th className="p-3">Origin</th>
                    <th className="p-3">Hero Slider</th>
                    <th className="p-3">MOQ</th>
                    <th className="p-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#DCE5DC]">
                  {filteredProducts.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="p-8 text-center text-[#59645C]">
                        No commodities matched "{productSearch}".
                      </td>
                    </tr>
                  ) : (
                    filteredProducts.map((prod, idx) => (
                    <tr key={prod.id || prod._id || prod.slug || idx} className="hover:bg-gray-50">
                      <td className="p-3 flex items-center gap-3">
                        <img
                          src={prod.primaryImage || 'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=100&q=80'}
                          alt=""
                          className="w-10 h-10 rounded-lg object-cover border border-[#DCE5DC]"
                        />
                        <div>
                          <div className="font-bold text-[#26352C]">{prod.title}</div>
                          <div className="text-[10px] text-gray-400 font-mono">/{prod.slug}</div>
                        </div>
                      </td>
                      <td className="p-3 text-[#59645C]">{prod.category}</td>
                      <td className="p-3 text-[#59645C]">{prod.originCountry || 'India'}</td>
                      <td className="p-3">
                        {prod.featuredInSlider ? (
                          <span className="bg-emerald-100 text-emerald-800 text-[10px] font-bold px-2 py-0.5 rounded">
                            Yes (Hero Sub Slider)
                          </span>
                        ) : (
                          <span className="text-gray-400 text-[10px]">No</span>
                        )}
                      </td>
                      <td className="p-3 text-[#59645C]">{prod.minOrderQuantity || '1 FCL'}</td>
                      <td className="p-3 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <Link
                            to={`/product/${prod.slug}`}
                            target="_blank"
                            className="p-1.5 text-gray-500 hover:text-[#123D2B]"
                            title="View Live Page"
                          >
                            <Eye className="w-4 h-4" />
                          </Link>
                          <button
                            onClick={() => handleOpenProductModal(prod)}
                            className="p-1.5 text-[#1F6848] hover:text-[#123D2B]"
                            title="Edit"
                          >
                            <Edit className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleDeleteProduct(prod.id || prod._id || prod.slug, prod.title)}
                            className="p-1.5 text-red-500 hover:text-red-700"
                            title="Delete"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
          );
        })()}

        {/* TAB 3: CATEGORIES MANAGER */}
        {activeTab === 'categories' && (
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#DCE5DC] shadow-soft space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div>
                <h2 className="text-xl font-bold text-[#26352C]">Categories Management</h2>
                <p className="text-xs text-[#59645C]">
                  Add, edit, and organize product categories with individual category pages.
                </p>
              </div>
              <button onClick={() => handleOpenCategoryModal()} className="btn-secondary text-xs py-2 px-4">
                <Plus className="w-4 h-4" />
                <span>Add Category</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {categories.map((cat, idx) => (
                <div
                  key={cat.id || cat._id || cat.slug || idx}
                  className="rounded-2xl border border-[#DCE5DC] p-4 flex flex-col justify-between hover:border-[#1F6848] transition"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <img
                      src={cat.image || 'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=100&q=80'}
                      alt=""
                      className="w-12 h-12 rounded-xl object-cover border border-[#DCE5DC]"
                    />
                    <div>
                      <h3 className="font-bold text-[#26352C] text-sm">{cat.name}</h3>
                      <div className="text-[10px] text-gray-400 font-mono">/category/{cat.slug}</div>
                    </div>
                  </div>
                  <p className="text-xs text-[#59645C] line-clamp-2 mb-4">{cat.description}</p>
                  <div className="pt-3 border-t border-[#DCE5DC] flex items-center justify-between text-xs">
                    <Link
                      to={`/category/${cat.slug}`}
                      target="_blank"
                      className="text-[#1F6848] font-bold hover:underline flex items-center gap-1"
                    >
                      <Eye className="w-3.5 h-3.5" /> View Page
                    </Link>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleOpenCategoryModal(cat)}
                        className="text-[#1F6848] hover:text-[#123D2B] font-semibold"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDeleteCategory(cat.id || cat._id || cat.slug, cat.name)}
                        className="text-red-500 hover:text-red-700 font-semibold"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 4: BLOGS MANAGER */}
        {activeTab === 'blogs' && (() => {
          const q = blogSearch.trim().toLowerCase();
          const filteredBlogs = blogs.filter(
            (b) =>
              !q ||
              b.title?.toLowerCase().includes(q) ||
              b.category?.toLowerCase().includes(q) ||
              b.author?.toLowerCase().includes(q)
          );
          return (
          <div className="bg-white rounded-3xl p-5 sm:p-8 border border-[#DCE5DC] shadow-soft space-y-5">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div>
                <h2 className="text-lg sm:text-xl font-bold text-[#26352C]">Export Blogs Management ({filteredBlogs.length})</h2>
                <p className="text-xs text-[#59645C]">Publish educational export blogs and market research.</p>
              </div>
              <button onClick={() => handleOpenBlogModal()} className="btn-secondary text-xs py-2 px-4 shrink-0">
                <Plus className="w-4 h-4" />
                <span>Create New Blog</span>
              </button>
            </div>

            {/* Search Blogs */}
            <div className="relative">
              <Search className="w-4 h-4 text-[#59645C] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={blogSearch}
                onChange={(e) => setBlogSearch(e.target.value)}
                placeholder="Search blogs by title, category, or author..."
                className="w-full pl-10 pr-9 py-2.5 bg-[#F7F5EC] border border-[#DCE5DC] rounded-xl text-xs focus:outline-none focus:border-[#1F6848] focus:bg-white transition"
              />
              {blogSearch && (
                <button
                  type="button"
                  onClick={() => setBlogSearch('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#123D2B] text-xs font-bold"
                >
                  ✕
                </button>
              )}
            </div>

            {/* Mobile Card List */}
            <div className="sm:hidden space-y-3">
              {filteredBlogs.length === 0 ? (
                <div className="text-center py-8 text-xs text-[#59645C]">No blogs match your search.</div>
              ) : (
                filteredBlogs.map((b, idx) => (
                  <div key={b.id || b._id || b.slug || idx} className="p-4 rounded-2xl border border-[#DCE5DC] bg-[#F7F5EC]/50 space-y-2.5">
                    <div className="font-bold text-[#26352C] text-xs line-clamp-2">{b.title}</div>
                    <div className="text-[11px] text-[#59645C]">{b.category} • {b.author}</div>
                    <div className="flex items-center justify-between pt-2 border-t border-[#DCE5DC]">
                      <span className="text-[10px] text-gray-400">{new Date(b.createdAt).toLocaleDateString()}</span>
                      <div className="flex items-center gap-1.5">
                        <Link to={`/blog/${b.slug}`} target="_blank" className="p-1.5 rounded-lg bg-white border border-[#DCE5DC] text-gray-600">
                          <Eye className="w-3.5 h-3.5" />
                        </Link>
                        <button onClick={() => handleOpenBlogModal(b)} className="p-1.5 rounded-lg bg-white border border-[#DCE5DC] text-[#1F6848]">
                          <Edit className="w-3.5 h-3.5" />
                        </button>
                        <button onClick={() => handleDeleteBlog(b.id || b._id || b.slug, b.title)} className="p-1.5 rounded-lg bg-white border border-[#DCE5DC] text-red-500">
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Desktop Table */}
            <div className="hidden sm:block overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#F7F5EC] text-[#26352C] border-b border-[#DCE5DC]">
                  <tr>
                    <th className="p-3">Blog Title</th>
                    <th className="p-3">Category</th>
                    <th className="p-3">Author</th>
                    <th className="p-3">Published Date</th>
                    <th className="p-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#DCE5DC]">
                  {filteredBlogs.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="p-8 text-center text-[#59645C]">
                        No blogs matched "{blogSearch}".
                      </td>
                    </tr>
                  ) : (
                    filteredBlogs.map((b, idx) => (
                    <tr key={b.id || b._id || b.slug || idx} className="hover:bg-gray-50">
                      <td className="p-3">
                        <div className="font-bold text-[#26352C] line-clamp-1">{b.title}</div>
                        <div className="text-[10px] text-gray-400 font-mono">/blog/{b.slug}</div>
                      </td>
                      <td className="p-3 text-[#59645C]">{b.category}</td>
                      <td className="p-3 text-[#59645C]">{b.author}</td>
                      <td className="p-3 text-[#59645C]">{new Date(b.createdAt).toLocaleDateString()}</td>
                      <td className="p-3 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <Link to={`/blog/${b.slug}`} target="_blank" className="p-1.5 text-gray-500 hover:text-[#123D2B]">
                            <Eye className="w-4 h-4" />
                          </Link>
                          <button onClick={() => handleOpenBlogModal(b)} className="p-1.5 text-[#1F6848] hover:text-[#123D2B]">
                            <Edit className="w-4 h-4" />
                          </button>
                          <button onClick={() => handleDeleteBlog(b.id || b._id || b.slug, b.title)} className="p-1.5 text-red-500 hover:text-red-700">
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
          );
        })()}

        {/* TAB 5: LEADS & INQUIRIES CRM */}
        {activeTab === 'leads' && (() => {
          const q = leadSearch.trim().toLowerCase();
          const filteredLeads = leads.filter((lead) => {
            const matchesStatus = leadFilterStatus === 'All' || lead.status === leadFilterStatus;
            const matchesQuery =
              !q ||
              lead.name?.toLowerCase().includes(q) ||
              lead.company?.toLowerCase().includes(q) ||
              lead.country?.toLowerCase().includes(q) ||
              lead.email?.toLowerCase().includes(q) ||
              lead.productInquired?.toLowerCase().includes(q);
            return matchesStatus && matchesQuery;
          });
          const statusOptions = ['All', 'New', 'In Progress', 'Quotation Sent', 'Closed', 'Archived'];
          return (
          <div className="bg-white rounded-3xl p-5 sm:p-8 border border-[#DCE5DC] shadow-soft space-y-5">
            <div>
              <h2 className="text-lg sm:text-xl font-bold text-[#26352C]">Commercial Leads & RFQs ({filteredLeads.length})</h2>
              <p className="text-xs text-[#59645C]">
                All incoming inquiries from product pages and contact form appear here in real-time.
              </p>
            </div>

            {/* Filter Pills & Search */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
              <div className="flex flex-wrap gap-1.5">
                {statusOptions.map((st) => {
                  const active = leadFilterStatus === st;
                  const count = st === 'All' ? leads.length : leads.filter((l) => l.status === st).length;
                  return (
                    <button
                      key={st}
                      type="button"
                      onClick={() => setLeadFilterStatus(st)}
                      className={`px-3 py-1.5 rounded-full text-[11px] font-bold transition ${
                        active
                          ? 'bg-[#123D2B] text-white'
                          : 'bg-[#F7F5EC] text-[#59645C] hover:bg-[#E5EDE5] border border-[#DCE5DC]'
                      }`}
                    >
                      {st} ({count})
                    </button>
                  );
                })}
              </div>
              <div className="relative md:w-72">
                <Search className="w-4 h-4 text-[#59645C] absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={leadSearch}
                  onChange={(e) => setLeadSearch(e.target.value)}
                  placeholder="Search buyer, country, product..."
                  className="w-full pl-9 pr-8 py-2 bg-[#F7F5EC] border border-[#DCE5DC] rounded-xl text-xs focus:outline-none focus:border-[#1F6848] focus:bg-white transition"
                />
                {leadSearch && (
                  <button
                    type="button"
                    onClick={() => setLeadSearch('')}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#123D2B] text-xs font-bold"
                  >
                    ✕
                  </button>
                )}
              </div>
            </div>

            {filteredLeads.length === 0 ? (
              <div className="text-center py-12 text-xs text-[#59645C] bg-[#F7F5EC]/60 rounded-2xl border border-dashed border-[#DCE5DC]">
                {leads.length === 0 ? 'No buyer inquiries received yet.' : 'No buyer inquiries match the selected filters.'}
              </div>
            ) : (
              <div className="space-y-4">
                {filteredLeads.map((lead, idx) => (
                  <div
                    key={lead.id || lead._id || idx}
                    className="p-4 sm:p-5 rounded-2xl border border-[#DCE5DC] bg-white hover:border-[#1F6848] transition space-y-3"
                  >
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="font-bold text-[#26352C] text-sm">{lead.name}</h3>
                          <span className="text-xs text-[#59645C]">• {lead.company}</span>
                          <span className="text-xs font-semibold text-[#1F6848]">({lead.country})</span>
                        </div>
                        <div className="text-xs text-[#59645C] mt-0.5 break-all">
                          Email: <a href={`mailto:${lead.email}`} className="text-[#1F6848] font-semibold underline">{lead.email}</a>
                          {lead.phone && <span className="ml-3">Phone/WA: <strong>{lead.phone}</strong></span>}
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <select
                          value={lead.status}
                          onChange={(e) => handleUpdateLeadStatus(lead.id || lead._id, e.target.value)}
                          className="px-3 py-1.5 rounded-lg border border-[#DCE5DC] text-xs font-bold text-[#26352C] focus:outline-none focus:border-[#1F6848] bg-gray-50"
                        >
                          <option value="New">New</option>
                          <option value="In Progress">In Progress</option>
                          <option value="Quotation Sent">Quotation Sent</option>
                          <option value="Closed">Closed</option>
                          <option value="Archived">Archived</option>
                        </select>
                        <button
                          onClick={() => handleDeleteLead(lead.id || lead._id)}
                          className="p-1.5 text-red-500 hover:text-red-700"
                          title="Delete Lead"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    <div className="p-3 rounded-xl bg-[#F7F5EC] text-xs text-[#26352C] space-y-1">
                      <div className="font-semibold">
                        Commodity Inquired: <strong className="text-[#123D2B]">{lead.productInquired}</strong> | Volume: <strong>{lead.quantityNeeded || '1 FCL'}</strong> | Port: <strong>{lead.targetPort || 'CIF Port'}</strong>
                      </div>
                      <div className="text-[#59645C] italic">"{lead.message}"</div>
                    </div>

                    <div className="flex justify-between items-center text-[11px] text-gray-400 pt-1">
                      <span>Submitted: {new Date(lead.createdAt).toLocaleString()}</span>
                      <a
                        href={`mailto:${lead.email}?subject=Freelax International Quotation for ${lead.productInquired}&body=Dear ${lead.name},%0D%0A%0D%0AThank you for contacting Freelax International...`}
                        className="font-bold text-[#1F6848] hover:underline"
                      >
                        Reply via Email →
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
          );
        })()}

        {/* TAB 6: HOMEPAGE CMS & SEO */}
        {activeTab === 'homepage' && homeData && (
          <form onSubmit={handleSaveHomeData} className="bg-white rounded-3xl p-5 sm:p-8 border border-[#DCE5DC] shadow-soft space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-[#DCE5DC] pb-4">
              <div>
                <h2 className="text-lg sm:text-xl font-bold text-[#26352C]">Homepage Content & Meta SEO</h2>
                <p className="text-xs text-[#59645C]">Manage hero copy, export steps, section headers, and search engine meta tags.</p>
              </div>
              <button type="submit" className="btn-secondary text-xs py-2 px-5 flex items-center gap-1.5 shrink-0">
                <Save className="w-4 h-4" />
                <span>Save Homepage Changes</span>
              </button>
            </div>

            {/* Sub-tab Switcher */}
            <div className="flex flex-wrap gap-2 bg-[#F7F5EC] p-1.5 rounded-2xl border border-[#DCE5DC]">
              {[
                { id: 'seo-hero', label: '1. SEO & Hero Copy' },
                { id: 'steps', label: `2. Export Process (${homeData.exportProcess?.steps?.length || 0} Steps)` },
                { id: 'headers', label: '3. Certifications, Blogs & FAQs' },
              ].map((st) => (
                <button
                  key={st.id}
                  type="button"
                  onClick={() => setHomeSubTab(st.id)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition ${
                    homeSubTab === st.id
                      ? 'bg-[#123D2B] text-white shadow-xs'
                      : 'text-[#59645C] hover:text-[#123D2B] hover:bg-white/70'
                  }`}
                >
                  {st.label}
                </button>
              ))}
            </div>

            {homeSubTab === 'seo-hero' && (
              <>
            {/* SEO Section */}
            <div className="space-y-4">
              <h3 className="text-base font-bold text-[#123D2B]">Search Engine Meta Tags (SEO)</h3>
              <div>
                <label className="block text-xs font-bold text-[#26352C] mb-1">Global Meta Title</label>
                <input
                  type="text"
                  value={homeData.seo?.metaTitle || ''}
                  onChange={(e) => setHomeData({ ...homeData, seo: { ...homeData.seo, metaTitle: e.target.value } })}
                  className="w-full px-3 py-2 border border-[#DCE5DC] rounded-xl text-xs sm:text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#26352C] mb-1">Global Meta Description</label>
                <textarea
                  rows={2}
                  value={homeData.seo?.metaDescription || ''}
                  onChange={(e) => setHomeData({ ...homeData, seo: { ...homeData.seo, metaDescription: e.target.value } })}
                  className="w-full px-3 py-2 border border-[#DCE5DC] rounded-xl text-xs sm:text-sm"
                />
              </div>
            </div>

            {/* Hero Copy */}
            <div className="space-y-4 pt-4 border-t border-[#DCE5DC]">
              <h3 className="text-base font-bold text-[#123D2B]">Hero Section Content</h3>
              <div>
                <label className="block text-xs font-bold text-[#26352C] mb-1">Hero Badge</label>
                <input
                  type="text"
                  value={homeData.hero?.badge || ''}
                  onChange={(e) => setHomeData({ ...homeData, hero: { ...homeData.hero, badge: e.target.value } })}
                  className="w-full px-3 py-2 border border-[#DCE5DC] rounded-xl text-xs sm:text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#26352C] mb-1">Hero Main Heading (H1)</label>
                <input
                  type="text"
                  value={homeData.hero?.title || ''}
                  onChange={(e) => setHomeData({ ...homeData, hero: { ...homeData.hero, title: e.target.value } })}
                  className="w-full px-3 py-2 border border-[#DCE5DC] rounded-xl text-xs sm:text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#26352C] mb-1">Hero Subtitle</label>
                <textarea
                  rows={2}
                  value={homeData.hero?.subtitle || ''}
                  onChange={(e) => setHomeData({ ...homeData, hero: { ...homeData.hero, subtitle: e.target.value } })}
                  className="w-full px-3 py-2 border border-[#DCE5DC] rounded-xl text-xs sm:text-sm"
                />
              </div>
            </div>
              </>
            )}

            {homeSubTab === 'steps' && (
            /* Step-by-Step Export Process Editor (MonkeyLinks-style Vertical Steps - Supports 10+ Dynamic Steps) */
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h3 className="text-base font-bold text-[#123D2B]">
                    Our Step-by-Step Export Process ({homeData.exportProcess?.steps?.length || 0} Steps)
                  </h3>
                  <p className="text-xs text-[#59645C]">
                    Add, edit, delete, or reorder vertical export milestones (add 4, 6, 10 or more steps anytime).
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    const currentSteps = homeData.exportProcess?.steps || [];
                    const nextNum = (currentSteps.length + 1).toString().padStart(2, '0');
                    const updatedSteps = [
                      ...currentSteps,
                      {
                        step: nextNum,
                        title: `New Export Step ${nextNum}`,
                        subtitle: 'Workflow Milestone',
                        timeline: '1 - 2 Working Days',
                        description: 'Describe what happens during this export milestone.',
                        deliverable: 'Verified Document / Status Update',
                      },
                    ];
                    setHomeData({
                      ...homeData,
                      exportProcess: { ...(homeData.exportProcess || {}), steps: updatedSteps },
                    });
                  }}
                  className="btn-outline text-xs py-1.5 px-3 shrink-0"
                >
                  + Add Step (Step #{((homeData.exportProcess?.steps?.length || 0) + 1).toString().padStart(2, '0')})
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#26352C] mb-1">Section Title</label>
                  <input
                    type="text"
                    value={homeData.exportProcess?.title || ''}
                    onChange={(e) =>
                      setHomeData({
                        ...homeData,
                        exportProcess: { ...(homeData.exportProcess || {}), title: e.target.value },
                      })
                    }
                    className="w-full px-3 py-2 border border-[#DCE5DC] rounded-xl text-xs sm:text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#26352C] mb-1">Section Subtitle</label>
                  <input
                    type="text"
                    value={homeData.exportProcess?.subtitle || ''}
                    onChange={(e) =>
                      setHomeData({
                        ...homeData,
                        exportProcess: { ...(homeData.exportProcess || {}), subtitle: e.target.value },
                      })
                    }
                    className="w-full px-3 py-2 border border-[#DCE5DC] rounded-xl text-xs sm:text-sm"
                  />
                </div>
              </div>

              <div className="space-y-3">
                {(homeData.exportProcess?.steps || []).map((st, idx) => (
                  <div key={idx} className="p-4 rounded-2xl border border-[#DCE5DC] bg-[#F7F5EC]/60 space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-black text-[#123D2B] bg-[#E5EDE5] px-2.5 py-1 rounded-md">
                        Step #{idx + 1}
                      </span>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          disabled={idx === 0}
                          onClick={() => {
                            const arr = [...homeData.exportProcess.steps];
                            [arr[idx - 1], arr[idx]] = [arr[idx], arr[idx - 1]];
                            setHomeData({
                              ...homeData,
                              exportProcess: { ...homeData.exportProcess, steps: arr },
                            });
                          }}
                          className="p-1 text-[#1F6848] disabled:opacity-30"
                          title="Move Up"
                        >
                          <ArrowUp className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          disabled={idx === homeData.exportProcess.steps.length - 1}
                          onClick={() => {
                            const arr = [...homeData.exportProcess.steps];
                            [arr[idx + 1], arr[idx]] = [arr[idx], arr[idx + 1]];
                            setHomeData({
                              ...homeData,
                              exportProcess: { ...homeData.exportProcess, steps: arr },
                            });
                          }}
                          className="p-1 text-[#1F6848] disabled:opacity-30"
                          title="Move Down"
                        >
                          <ArrowDown className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            const arr = homeData.exportProcess.steps.filter((_, i) => i !== idx);
                            setHomeData({
                              ...homeData,
                              exportProcess: { ...homeData.exportProcess, steps: arr },
                            });
                          }}
                          className="text-red-500 hover:text-red-700 text-xs font-semibold ml-1"
                        >
                          Remove
                        </button>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                      <div>
                        <label className="block font-semibold text-[#59645C] mb-1">Step Badge (e.g. 01)</label>
                        <input
                          type="text"
                          value={st.step || ''}
                          onChange={(e) => {
                            const arr = [...homeData.exportProcess.steps];
                            arr[idx] = { ...arr[idx], step: e.target.value };
                            setHomeData({ ...homeData, exportProcess: { ...homeData.exportProcess, steps: arr } });
                          }}
                          className="w-full px-3 py-1.5 border border-[#DCE5DC] rounded-lg bg-white font-bold"
                        />
                      </div>
                      <div>
                        <label className="block font-semibold text-[#59645C] mb-1">Step Subtitle / Label</label>
                        <input
                          type="text"
                          value={st.subtitle || ''}
                          onChange={(e) => {
                            const arr = [...homeData.exportProcess.steps];
                            arr[idx] = { ...arr[idx], subtitle: e.target.value };
                            setHomeData({ ...homeData, exportProcess: { ...homeData.exportProcess, steps: arr } });
                          }}
                          className="w-full px-3 py-1.5 border border-[#DCE5DC] rounded-lg bg-white"
                        />
                      </div>
                      <div>
                        <label className="block font-semibold text-[#59645C] mb-1">Timeline</label>
                        <input
                          type="text"
                          value={st.timeline || ''}
                          onChange={(e) => {
                            const arr = [...homeData.exportProcess.steps];
                            arr[idx] = { ...arr[idx], timeline: e.target.value };
                            setHomeData({ ...homeData, exportProcess: { ...homeData.exportProcess, steps: arr } });
                          }}
                          className="w-full px-3 py-1.5 border border-[#DCE5DC] rounded-lg bg-white"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                      <div>
                        <label className="block font-semibold text-[#59645C] mb-1">Step Title *</label>
                        <input
                          type="text"
                          value={st.title || ''}
                          onChange={(e) => {
                            const arr = [...homeData.exportProcess.steps];
                            arr[idx] = { ...arr[idx], title: e.target.value };
                            setHomeData({ ...homeData, exportProcess: { ...homeData.exportProcess, steps: arr } });
                          }}
                          className="w-full px-3 py-1.5 border border-[#DCE5DC] rounded-lg bg-white font-bold"
                        />
                      </div>
                      <div>
                        <label className="block font-semibold text-[#59645C] mb-1">Deliverable</label>
                        <input
                          type="text"
                          value={st.deliverable || ''}
                          onChange={(e) => {
                            const arr = [...homeData.exportProcess.steps];
                            arr[idx] = { ...arr[idx], deliverable: e.target.value };
                            setHomeData({ ...homeData, exportProcess: { ...homeData.exportProcess, steps: arr } });
                          }}
                          className="w-full px-3 py-1.5 border border-[#DCE5DC] rounded-lg bg-white"
                        />
                      </div>
                    </div>

                    <div className="text-xs">
                      <label className="block font-semibold text-[#59645C] mb-1">Step Description</label>
                      <textarea
                        rows={2}
                        value={st.description || ''}
                        onChange={(e) => {
                          const arr = [...homeData.exportProcess.steps];
                          arr[idx] = { ...arr[idx], description: e.target.value };
                          setHomeData({ ...homeData, exportProcess: { ...homeData.exportProcess, steps: arr } });
                        }}
                        className="w-full px-3 py-1.5 border border-[#DCE5DC] rounded-lg bg-white"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
            )}

            {homeSubTab === 'headers' && (
              <>
            {/* Verified Certifications Heading Editor */}
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <h3 className="text-base font-bold text-[#123D2B]">
                  Certifications Marquee Section Header
                </h3>
                <button
                  type="button"
                  onClick={() => selectTab('certifications')}
                  className="text-xs font-bold text-[#1F6848] hover:underline"
                >
                  Manage Certificates & Logos →
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#26352C] mb-1">Certifications Title</label>
                  <input
                    type="text"
                    value={homeData.certificationsSection?.title || ''}
                    onChange={(e) =>
                      setHomeData({
                        ...homeData,
                        certificationsSection: { ...(homeData.certificationsSection || {}), title: e.target.value },
                      })
                    }
                    className="w-full px-3 py-2 border border-[#DCE5DC] rounded-xl text-xs sm:text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#26352C] mb-1">Certifications Subtitle</label>
                  <input
                    type="text"
                    value={homeData.certificationsSection?.subtitle || ''}
                    onChange={(e) =>
                      setHomeData({
                        ...homeData,
                        certificationsSection: { ...(homeData.certificationsSection || {}), subtitle: e.target.value },
                      })
                    }
                    className="w-full px-3 py-2 border border-[#DCE5DC] rounded-xl text-xs sm:text-sm"
                  />
                </div>
              </div>
            </div>

            {/* Related Blogs Section Settings */}
            <div className="space-y-4 pt-4 border-t border-[#DCE5DC]">
              <h3 className="text-base font-bold text-[#123D2B]">Related Blogs Section (Homepage)</h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#26352C] mb-1">Section Title</label>
                  <input
                    type="text"
                    value={homeData.blogsSection?.title || 'Related Export Blogs'}
                    onChange={(e) =>
                      setHomeData({
                        ...homeData,
                        blogsSection: { ...(homeData.blogsSection || {}), title: e.target.value },
                      })
                    }
                    className="w-full px-3 py-2 border border-[#DCE5DC] rounded-xl text-xs sm:text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#26352C] mb-1">Section Badge</label>
                  <input
                    type="text"
                    value={homeData.blogsSection?.badge || 'Trade Knowledge & Export Blogs'}
                    onChange={(e) =>
                      setHomeData({
                        ...homeData,
                        blogsSection: { ...(homeData.blogsSection || {}), badge: e.target.value },
                      })
                    }
                    className="w-full px-3 py-2 border border-[#DCE5DC] rounded-xl text-xs sm:text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#26352C] mb-1">Max Blogs Shown on Home</label>
                  <input
                    type="number"
                    min="1"
                    max="9"
                    value={homeData.blogsSection?.maxDisplay || 3}
                    onChange={(e) =>
                      setHomeData({
                        ...homeData,
                        blogsSection: { ...(homeData.blogsSection || {}), maxDisplay: Number(e.target.value) },
                      })
                    }
                    className="w-full px-3 py-2 border border-[#DCE5DC] rounded-xl text-xs sm:text-sm"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-[#26352C] mb-1">Section Subtitle</label>
                <input
                  type="text"
                  value={homeData.blogsSection?.subtitle || ''}
                  onChange={(e) =>
                    setHomeData({
                      ...homeData,
                      blogsSection: { ...(homeData.blogsSection || {}), subtitle: e.target.value },
                    })
                  }
                  className="w-full px-3 py-2 border border-[#DCE5DC] rounded-xl text-xs sm:text-sm"
                />
              </div>
              <div className="flex items-center gap-2 text-xs">
                <input
                  type="checkbox"
                  id="showHomeBlogs"
                  checked={homeData.blogsSection?.isVisible !== false}
                  onChange={(e) =>
                    setHomeData({
                      ...homeData,
                      blogsSection: { ...(homeData.blogsSection || {}), isVisible: e.target.checked },
                    })
                  }
                  className="w-4 h-4 text-[#1F6848] rounded"
                />
                <label htmlFor="showHomeBlogs" className="font-bold text-[#26352C] cursor-pointer">
                  Display Related Blogs Section on Homepage
                </label>
              </div>
            </div>

            {/* FAQs Manager */}
            <div className="space-y-4 pt-4 border-t border-[#DCE5DC]">
              <div className="flex justify-between items-center">
                <h3 className="text-base font-bold text-[#123D2B]">Homepage FAQs Accordion</h3>
                <button
                  type="button"
                  onClick={() => {
                    const newFaqs = [...(homeData.faqs || []), { question: 'New Question', answer: 'New Answer' }];
                    setHomeData({ ...homeData, faqs: newFaqs });
                  }}
                  className="btn-outline text-xs py-1 px-3"
                >
                  + Add FAQ Item
                </button>
              </div>

              {homeData.faqs?.map((faq, idx) => (
                <div key={idx} className="p-4 rounded-xl border border-[#DCE5DC] bg-gray-50 space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-bold text-[#123D2B]">Question #{idx + 1}</span>
                    <button
                      type="button"
                      onClick={() => {
                        const newFaqs = homeData.faqs.filter((_, i) => i !== idx);
                        setHomeData({ ...homeData, faqs: newFaqs });
                      }}
                      className="text-red-500 hover:text-red-700 text-xs font-semibold"
                    >
                      Remove
                    </button>
                  </div>
                  <input
                    type="text"
                    value={faq.question}
                    onChange={(e) => {
                      const updated = [...homeData.faqs];
                      updated[idx].question = e.target.value;
                      setHomeData({ ...homeData, faqs: updated });
                    }}
                    className="w-full px-3 py-1.5 border border-[#DCE5DC] rounded-lg text-xs font-bold"
                  />
                  <textarea
                    rows={2}
                    value={faq.answer}
                    onChange={(e) => {
                      const updated = [...homeData.faqs];
                      updated[idx].answer = e.target.value;
                      setHomeData({ ...homeData, faqs: updated });
                    }}
                    className="w-full px-3 py-1.5 border border-[#DCE5DC] rounded-lg text-xs"
                  />
                </div>
              ))}
            </div>
              </>
            )}

            <div className="pt-4 border-t border-[#DCE5DC] flex justify-end">
              <button type="submit" className="btn-secondary text-xs py-2.5 px-6">
                Save All Changes
              </button>
            </div>
          </form>
        )}

        {/* TAB: CERTIFICATIONS MANAGER */}
        {activeTab === 'certifications' && (
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#DCE5DC] shadow-soft space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div>
                <h2 className="text-xl font-bold text-[#26352C]">
                  Export Registrations & Certifications Manager
                </h2>
                <p className="text-xs text-[#59645C]">
                  Add, edit, or delete certificate logos displayed in the Homepage Marquee and Certifications page.
                </p>
              </div>
              <button onClick={() => handleOpenCertModal()} className="btn-secondary text-xs py-2 px-4">
                <Plus className="w-4 h-4" />
                <span>Add Certificate / Registration</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {certifications.map((cert, idx) => (
                <div
                  key={cert.id || cert._id || idx}
                  className="p-5 rounded-2xl border border-[#DCE5DC] bg-white hover:border-[#1F6848] transition flex flex-col justify-between space-y-4"
                >
                  <div className="flex items-start gap-3">
                    <CertificationLogo cert={cert} />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[10px] font-bold uppercase bg-[#F3EBDD] text-[#123D2B] px-2 py-0.5 rounded">
                          {cert.badge || 'Verified'}
                        </span>
                        <span
                          className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                            cert.isActive !== false ? 'bg-emerald-100 text-emerald-800' : 'bg-gray-100 text-gray-500'
                          }`}
                        >
                          {cert.isActive !== false ? 'Active' : 'Hidden'}
                        </span>
                      </div>
                      <h3 className="font-bold text-[#26352C] text-sm mt-1 truncate">{cert.title}</h3>
                      <p className="text-[11px] text-[#1F6848] font-medium truncate">{cert.authority}</p>
                      {cert.regNumber && (
                        <p className="text-[10px] font-mono text-[#59645C] mt-0.5 truncate">{cert.regNumber}</p>
                      )}
                    </div>
                  </div>

                  <p className="text-xs text-[#59645C] line-clamp-2">{cert.description}</p>

                  <div className="pt-3 border-t border-[#DCE5DC] flex items-center justify-between text-xs">
                    <span className="text-[11px] text-[#59645C]">Order: #{cert.order || idx + 1}</span>
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => handleOpenCertModal(cert)}
                        className="text-[#1F6848] hover:text-[#123D2B] font-bold"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDeleteCert(cert.id || cert._id, cert.title)}
                        className="text-red-500 hover:text-red-700 font-bold"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB: DEDICATED FAQS MANAGER */}
        {activeTab === 'faqs' && homeData && (
          <form onSubmit={handleSaveHomeData} className="bg-white rounded-3xl p-6 sm:p-8 border border-[#DCE5DC] shadow-soft space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-4 border-b border-[#DCE5DC]">
              <div>
                <h2 className="text-xl font-bold text-[#26352C]">Homepage FAQs Manager</h2>
                <p className="text-xs text-[#59645C]">
                  Add, edit, reorder, or delete Frequently Asked Questions shown on the homepage.
                </p>
              </div>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    const newFaqs = [
                      ...(homeData.faqs || []),
                      { question: 'New Question?', answer: 'Enter detailed answer here...' },
                    ];
                    setHomeData({ ...homeData, faqs: newFaqs });
                  }}
                  className="btn-outline text-xs py-2 px-4"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add New FAQ</span>
                </button>
                <button type="submit" className="btn-secondary text-xs py-2 px-5">
                  <Save className="w-4 h-4" />
                  <span>Save All FAQs</span>
                </button>
              </div>
            </div>

            {!homeData.faqs || homeData.faqs.length === 0 ? (
              <div className="text-center py-12 text-xs text-[#59645C]">
                No FAQs added yet. Click "+ Add New FAQ" to create your first question.
              </div>
            ) : (
              <div className="space-y-4">
                {homeData.faqs.map((faq, idx) => (
                  <div key={idx} className="p-5 rounded-2xl border border-[#DCE5DC] bg-[#F7F5EC]/60 space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-black text-[#123D2B] bg-[#E5EDE5] px-2.5 py-1 rounded-md">
                        FAQ #{idx + 1}
                      </span>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          disabled={idx === 0}
                          onClick={() => {
                            const arr = [...homeData.faqs];
                            [arr[idx - 1], arr[idx]] = [arr[idx], arr[idx - 1]];
                            setHomeData({ ...homeData, faqs: arr });
                          }}
                          className="p-1 text-[#1F6848] disabled:opacity-30"
                          title="Move Up"
                        >
                          <ArrowUp className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          disabled={idx === homeData.faqs.length - 1}
                          onClick={() => {
                            const arr = [...homeData.faqs];
                            [arr[idx + 1], arr[idx]] = [arr[idx], arr[idx + 1]];
                            setHomeData({ ...homeData, faqs: arr });
                          }}
                          className="p-1 text-[#1F6848] disabled:opacity-30"
                          title="Move Down"
                        >
                          <ArrowDown className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            const newFaqs = homeData.faqs.filter((_, i) => i !== idx);
                            setHomeData({ ...homeData, faqs: newFaqs });
                          }}
                          className="inline-flex items-center gap-1 text-red-600 hover:text-red-800 text-xs font-bold ml-2"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>Delete</span>
                        </button>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[#26352C] mb-1">Question</label>
                      <input
                        type="text"
                        required
                        value={faq.question}
                        onChange={(e) => {
                          const updated = [...homeData.faqs];
                          updated[idx] = { ...updated[idx], question: e.target.value };
                          setHomeData({ ...homeData, faqs: updated });
                        }}
                        className="w-full px-3 py-2 border border-[#DCE5DC] rounded-xl text-xs sm:text-sm font-bold bg-white"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[#26352C] mb-1">Answer</label>
                      <textarea
                        rows={2}
                        required
                        value={faq.answer}
                        onChange={(e) => {
                          const updated = [...homeData.faqs];
                          updated[idx] = { ...updated[idx], answer: e.target.value };
                          setHomeData({ ...homeData, faqs: updated });
                        }}
                        className="w-full px-3 py-2 border border-[#DCE5DC] rounded-xl text-xs sm:text-sm bg-white"
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}

            <div className="pt-4 border-t border-[#DCE5DC] flex justify-end">
              <button type="submit" className="btn-secondary text-xs py-2.5 px-6">
                <Save className="w-4 h-4" />
                <span>Save All FAQs</span>
              </button>
            </div>
          </form>
        )}

        {/* TAB: CTA BANNERS MANAGER (GLOBAL ABOVE FOOTER ACROSS SITE) */}
        {activeTab === 'ctas' && (
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#DCE5DC] shadow-soft space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div>
                <h2 className="text-xl font-bold text-[#26352C]">
                  Global & Page-Specific CTA Banners (Above Footer)
                </h2>
                <p className="text-xs text-[#59645C]">
                  Manage call-to-action banners displayed right above the footer on every page of the website.
                </p>
              </div>
              <button onClick={() => handleOpenCtaModal()} className="btn-secondary text-xs py-2 px-4">
                <Plus className="w-4 h-4" />
                <span>Add New CTA Banner</span>
              </button>
            </div>

            <div className="space-y-4">
              {ctaBanners.map((cta, idx) => (
                <div
                  key={cta.id || cta._id || idx}
                  className="p-5 rounded-2xl border border-[#DCE5DC] bg-[#F7F5EC]/50 hover:border-[#1F6848] transition flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4"
                >
                  <div className="space-y-1.5 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-[10px] font-bold uppercase bg-[#123D2B] text-[#F3EBDD] px-2.5 py-0.5 rounded-full">
                        Target: {cta.targetPage}
                      </span>
                      <span className="text-[10px] font-bold uppercase bg-[#E5EDE5] text-[#123D2B] px-2 py-0.5 rounded">
                        Theme: {cta.themeVariant || 'forest'}
                      </span>
                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                          cta.isActive !== false ? 'bg-emerald-100 text-emerald-800' : 'bg-gray-200 text-gray-600'
                        }`}
                      >
                        {cta.isActive !== false ? 'Active Live' : 'Disabled'}
                      </span>
                    </div>
                    <h3 className="text-base font-bold text-[#26352C]">{cta.title}</h3>
                    <p className="text-xs text-[#59645C] line-clamp-2">{cta.subtitle}</p>
                    <div className="text-[11px] text-[#1F6848] font-semibold pt-1">
                      Buttons: [{cta.primaryButtonText} → {cta.primaryButtonLink}]
                      {cta.secondaryButtonText ? ` • [${cta.secondaryButtonText} → ${cta.secondaryButtonLink}]` : ''}
                    </div>
                  </div>

                  <div className="flex items-center gap-3 shrink-0 text-xs">
                    <button
                      onClick={() => handleOpenCtaModal(cta)}
                      className="px-3 py-1.5 rounded-lg bg-[#E5EDE5] text-[#123D2B] font-bold hover:bg-[#d5e3d5] transition"
                    >
                      Edit CTA
                    </button>
                    <button
                      onClick={() => handleDeleteCta(cta.id || cta._id, cta.title)}
                      className="px-3 py-1.5 rounded-lg bg-red-50 text-red-600 font-bold hover:bg-red-100 transition"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 7: LIVE SCHEMA MANAGER (MONKEYLINK / SATHYA INFOTECH STYLE) */}
        {activeTab === 'schemas' && schemaData && (
          <div className="space-y-6">
            {/* Info Banner */}
            <div className="bg-[#123D2B] text-white p-6 rounded-3xl border border-[#1b4b35] shadow-elevated">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#1F6848] text-[#F3EBDD] flex items-center justify-center shrink-0">
                  <Code2 className="w-6 h-6" />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-white">Live JSON-LD Schema Engine</h2>
                  <p className="text-xs text-[#ccd8cc] leading-relaxed mt-1">
                    Similar to Sathya Infotech & MonkeyLink.io, this module injects valid structured data directly into the live website's <code>&lt;head&gt;</code> for Google Rich Snippets, Knowledge Graph, and Product SERP enhancements.
                  </p>
                </div>
              </div>
            </div>

            {/* Base Organization Schema Settings */}
            <form onSubmit={handleSaveBaseSchema} className="bg-white rounded-3xl p-6 sm:p-8 border border-[#DCE5DC] shadow-soft space-y-4">
              <div className="flex justify-between items-center pb-3 border-b border-[#DCE5DC]">
                <h3 className="text-base font-bold text-[#123D2B]">Organization Schema Settings</h3>
                <button type="submit" className="btn-secondary text-xs py-1.5 px-4">
                  Update Organization Schema
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div>
                  <label className="block font-bold text-[#26352C] mb-1">Organization Name</label>
                  <input
                    type="text"
                    value={schemaData.organizationSchema?.name || ''}
                    onChange={(e) =>
                      setSchemaData({
                        ...schemaData,
                        organizationSchema: { ...schemaData.organizationSchema, name: e.target.value },
                      })
                    }
                    className="w-full px-3 py-2 border border-[#DCE5DC] rounded-xl"
                  />
                </div>
                <div>
                  <label className="block font-bold text-[#26352C] mb-1">Legal Entity Name</label>
                  <input
                    type="text"
                    value={schemaData.organizationSchema?.legalName || ''}
                    onChange={(e) =>
                      setSchemaData({
                        ...schemaData,
                        organizationSchema: { ...schemaData.organizationSchema, legalName: e.target.value },
                      })
                    }
                    className="w-full px-3 py-2 border border-[#DCE5DC] rounded-xl"
                  />
                </div>
                <div>
                  <label className="block font-bold text-[#26352C] mb-1">Website URL</label>
                  <input
                    type="text"
                    value={schemaData.organizationSchema?.url || ''}
                    onChange={(e) =>
                      setSchemaData({
                        ...schemaData,
                        organizationSchema: { ...schemaData.organizationSchema, url: e.target.value },
                      })
                    }
                    className="w-full px-3 py-2 border border-[#DCE5DC] rounded-xl"
                  />
                </div>
                <div>
                  <label className="block font-bold text-[#26352C] mb-1">Official Contact Phone</label>
                  <input
                    type="text"
                    value={schemaData.organizationSchema?.telephone || ''}
                    onChange={(e) =>
                      setSchemaData({
                        ...schemaData,
                        organizationSchema: { ...schemaData.organizationSchema, telephone: e.target.value },
                      })
                    }
                    className="w-full px-3 py-2 border border-[#DCE5DC] rounded-xl"
                  />
                </div>
              </div>
            </form>

            {/* Custom Schemas Table */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#DCE5DC] shadow-soft space-y-6">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                  <h3 className="text-base font-bold text-[#26352C]">Targeted Custom Schemas</h3>
                  <p className="text-xs text-[#59645C]">
                    Inject custom schema code into specific pages (Home, Products, Single Product, or All Pages).
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleOpenCustomSchemaModal()}
                  className="btn-secondary text-xs py-2 px-4"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add Custom JSON-LD Schema</span>
                </button>
              </div>

              <div className="divide-y divide-[#DCE5DC]">
                {schemaData.customSchemas?.map((s, idx) => (
                  <div key={s.id || s._id || idx} className="py-4 flex items-center justify-between gap-4 text-xs">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-[#26352C] text-sm">{s.title}</span>
                        <span className="bg-[#E5EDE5] text-[#123D2B] font-semibold px-2 py-0.5 rounded text-[10px]">
                          Type: {s.schemaType || 'Custom'}
                        </span>
                        <span className="bg-[#F3EBDD] text-[#123D2B] font-semibold px-2 py-0.5 rounded text-[10px]">
                          Target: {s.targetPage}
                        </span>
                        {s.isActive ? (
                          <span className="bg-emerald-100 text-emerald-800 text-[10px] font-bold px-2 py-0.5 rounded">
                            Active in &lt;head&gt;
                          </span>
                        ) : (
                          <span className="bg-gray-100 text-gray-500 text-[10px] px-2 py-0.5 rounded">Inactive</span>
                        )}
                      </div>
                      <p className="text-[#59645C] text-[11px] mt-1">{s.description}</p>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        onClick={() => handleOpenCustomSchemaModal(s)}
                        className="text-[#1F6848] hover:text-[#123D2B] font-bold text-xs"
                      >
                        Edit Schema
                      </button>
                      <button
                        onClick={() => handleDeleteCustomSchema(s.id || s._id, s.title)}
                        className="text-red-500 hover:text-red-700 font-bold text-xs"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
          </div>
        </main>
      </div>

      {/* MODAL: ADD / EDIT PRODUCT */}
      {productModalOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-2xl w-full border border-[#DCE5DC] shadow-2xl p-6 sm:p-8 max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center pb-4 border-b border-[#DCE5DC] mb-5">
              <h3 className="text-xl font-black text-[#26352C]">
                {editingProduct ? 'Edit Agricultural Product' : 'Add New Agricultural Product'}
              </h3>
              <button onClick={() => setProductModalOpen(false)} className="text-gray-400 hover:text-gray-700 font-bold">
                ✕
              </button>
            </div>

            <form onSubmit={handleSaveProduct} className="space-y-4 text-xs sm:text-sm">
              <div>
                <label className="block font-bold text-[#26352C] mb-1">Product Title *</label>
                <input
                  type="text"
                  required
                  value={productForm.title}
                  onChange={(e) => setProductForm({ ...productForm, title: e.target.value })}
                  className="w-full px-3 py-2 border border-[#DCE5DC] rounded-xl focus:outline-none focus:border-[#1F6848]"
                  placeholder="e.g. 1121 Steam Basmati Rice"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-[#26352C] mb-1">Category *</label>
                  <select
                    value={productForm.categorySlug}
                    onChange={(e) => {
                      const cat = categories.find((c) => c.slug === e.target.value);
                      setProductForm({
                        ...productForm,
                        categorySlug: e.target.value,
                        category: cat ? cat.name : productForm.category,
                      });
                    }}
                    className="w-full px-3 py-2 border border-[#DCE5DC] rounded-xl focus:outline-none focus:border-[#1F6848] bg-white"
                  >
                    {categories.map((c) => (
                      <option key={c.slug} value={c.slug}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-[#26352C] mb-1">Origin Country</label>
                  <input
                    type="text"
                    value={productForm.originCountry}
                    onChange={(e) => setProductForm({ ...productForm, originCountry: e.target.value })}
                    className="w-full px-3 py-2 border border-[#DCE5DC] rounded-xl focus:outline-none focus:border-[#1F6848]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-[#26352C] mb-1">HS Code</label>
                  <input
                    type="text"
                    value={productForm.hsCode}
                    onChange={(e) => setProductForm({ ...productForm, hsCode: e.target.value })}
                    className="w-full px-3 py-2 border border-[#DCE5DC] rounded-xl focus:outline-none focus:border-[#1F6848]"
                  />
                </div>

                <div>
                  <label className="block font-bold text-[#26352C] mb-1">Minimum Order Quantity (MOQ)</label>
                  <input
                    type="text"
                    value={productForm.minOrderQuantity}
                    onChange={(e) => setProductForm({ ...productForm, minOrderQuantity: e.target.value })}
                    className="w-full px-3 py-2 border border-[#DCE5DC] rounded-xl focus:outline-none focus:border-[#1F6848]"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-[#26352C] mb-1">Short Description</label>
                <textarea
                  rows={2}
                  value={productForm.shortDescription}
                  onChange={(e) => setProductForm({ ...productForm, shortDescription: e.target.value })}
                  className="w-full px-3 py-2 border border-[#DCE5DC] rounded-xl focus:outline-none focus:border-[#1F6848]"
                />
              </div>

              <div>
                <label className="block font-bold text-[#26352C] mb-1">Full Description & Quality Details</label>
                <textarea
                  rows={4}
                  value={productForm.fullDescription}
                  onChange={(e) => setProductForm({ ...productForm, fullDescription: e.target.value })}
                  className="w-full px-3 py-2 border border-[#DCE5DC] rounded-xl focus:outline-none focus:border-[#1F6848]"
                />
              </div>

              <div>
                <label className="block font-bold text-[#26352C] mb-1">Primary Image URL</label>
                <input
                  type="text"
                  value={productForm.primaryImage}
                  onChange={(e) => setProductForm({ ...productForm, primaryImage: e.target.value })}
                  className="w-full px-3 py-2 border border-[#DCE5DC] rounded-xl focus:outline-none focus:border-[#1F6848]"
                />
              </div>

              <div>
                <label className="block font-bold text-[#26352C] mb-1">
                  Packaging Options (comma separated)
                </label>
                <input
                  type="text"
                  value={productForm.packagingOptions}
                  onChange={(e) => setProductForm({ ...productForm, packagingOptions: e.target.value })}
                  className="w-full px-3 py-2 border border-[#DCE5DC] rounded-xl focus:outline-none focus:border-[#1F6848]"
                  placeholder="25kg PP Bags, 50kg Jute, Private label"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-[#26352C] mb-1">Shelf Life</label>
                  <input
                    type="text"
                    value={productForm.shelfLife || ''}
                    onChange={(e) => setProductForm({ ...productForm, shelfLife: e.target.value })}
                    className="w-full px-3 py-2 border border-[#DCE5DC] rounded-xl focus:outline-none focus:border-[#1F6848]"
                    placeholder="12 - 24 Months"
                  />
                </div>
                <div>
                  <label className="block font-bold text-[#26352C] mb-1">Container Loadability</label>
                  <input
                    type="text"
                    value={productForm.containerLoadability || ''}
                    onChange={(e) => setProductForm({ ...productForm, containerLoadability: e.target.value })}
                    className="w-full px-3 py-2 border border-[#DCE5DC] rounded-xl focus:outline-none focus:border-[#1F6848]"
                    placeholder="20ft FCL: 24-25 MT | 40ft FCL: 27-28 MT"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-[#26352C] mb-1">Loading Ports</label>
                  <input
                    type="text"
                    value={productForm.loadingPorts || ''}
                    onChange={(e) => setProductForm({ ...productForm, loadingPorts: e.target.value })}
                    className="w-full px-3 py-2 border border-[#DCE5DC] rounded-xl focus:outline-none focus:border-[#1F6848]"
                  />
                </div>
                <div>
                  <label className="block font-bold text-[#26352C] mb-1">Storage Conditions</label>
                  <input
                    type="text"
                    value={productForm.storageConditions || ''}
                    onChange={(e) => setProductForm({ ...productForm, storageConditions: e.target.value })}
                    className="w-full px-3 py-2 border border-[#DCE5DC] rounded-xl focus:outline-none focus:border-[#1F6848]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-[#26352C] mb-1">Monthly Supply Capacity</label>
                  <input
                    type="text"
                    value={productForm.supplyCapacity || ''}
                    onChange={(e) => setProductForm({ ...productForm, supplyCapacity: e.target.value })}
                    className="w-full px-3 py-2 border border-[#DCE5DC] rounded-xl focus:outline-none focus:border-[#1F6848]"
                  />
                </div>
                <div>
                  <label className="block font-bold text-[#26352C] mb-1">Harvest & Stock Availability</label>
                  <input
                    type="text"
                    value={productForm.harvestSeason || ''}
                    onChange={(e) => setProductForm({ ...productForm, harvestSeason: e.target.value })}
                    className="w-full px-3 py-2 border border-[#DCE5DC] rounded-xl focus:outline-none focus:border-[#1F6848]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-[#26352C] mb-1">Supported Incoterms</label>
                  <input
                    type="text"
                    value={productForm.incoterms || ''}
                    onChange={(e) => setProductForm({ ...productForm, incoterms: e.target.value })}
                    className="w-full px-3 py-2 border border-[#DCE5DC] rounded-xl focus:outline-none focus:border-[#1F6848]"
                  />
                </div>
                <div>
                  <label className="block font-bold text-[#26352C] mb-1">Payment Terms</label>
                  <input
                    type="text"
                    value={productForm.paymentTerms || ''}
                    onChange={(e) => setProductForm({ ...productForm, paymentTerms: e.target.value })}
                    className="w-full px-3 py-2 border border-[#DCE5DC] rounded-xl focus:outline-none focus:border-[#1F6848]"
                  />
                </div>
              </div>

              {/* Technical Specifications Rows */}
              <div className="p-3.5 rounded-xl bg-[#F7F5EC] border border-[#DCE5DC] space-y-2">
                <div className="flex justify-between items-center">
                  <span className="font-bold text-[#123D2B] text-xs">Lab Specifications</span>
                  <button
                    type="button"
                    onClick={() =>
                      setProductForm({
                        ...productForm,
                        specifications: [...(productForm.specifications || []), { label: '', value: '' }],
                      })
                    }
                    className="text-xs font-bold text-[#1F6848]"
                  >
                    + Add Spec Row
                  </button>
                </div>
                {(productForm.specifications || []).map((sp, i) => (
                  <div key={i} className="flex gap-2 items-center">
                    <input
                      type="text"
                      placeholder="Label (e.g. Moisture)"
                      value={sp.label}
                      onChange={(e) => {
                        const arr = [...productForm.specifications];
                        arr[i] = { ...arr[i], label: e.target.value };
                        setProductForm({ ...productForm, specifications: arr });
                      }}
                      className="flex-1 px-2.5 py-1.5 border border-[#DCE5DC] rounded-lg bg-white text-xs"
                    />
                    <input
                      type="text"
                      placeholder="Value (e.g. 12% Max)"
                      value={sp.value}
                      onChange={(e) => {
                        const arr = [...productForm.specifications];
                        arr[i] = { ...arr[i], value: e.target.value };
                        setProductForm({ ...productForm, specifications: arr });
                      }}
                      className="flex-1 px-2.5 py-1.5 border border-[#DCE5DC] rounded-lg bg-white text-xs font-bold"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        const arr = productForm.specifications.filter((_, idx) => idx !== i);
                        setProductForm({ ...productForm, specifications: arr });
                      }}
                      className="text-red-500 p-1"
                    >
                      ✕
                    </button>
                  </div>
                ))}
              </div>

              {/* 12-Month Supply Availability Calendar Editor */}
              <div className="p-3.5 rounded-xl bg-[#F7F5EC] border border-[#DCE5DC] space-y-2.5">
                <div>
                  <span className="font-bold text-[#123D2B] text-xs block">
                    Supply Availability Calendar (12 Months — Peak / Transition / Off-peak)
                  </span>
                  <textarea
                    rows={2}
                    value={productForm.supplyAvailabilityNote || ''}
                    onChange={(e) => setProductForm({ ...productForm, supplyAvailabilityNote: e.target.value })}
                    className="w-full mt-1 px-2.5 py-1.5 border border-[#DCE5DC] rounded-lg bg-white text-xs"
                    placeholder="e.g. Ships year-round from stock. New crop runs Feb to May..."
                  />
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {(productForm.supplyCalendar || defaultSupplyCalendar).map((m, idx) => (
                    <div key={idx} className="p-2 rounded-lg bg-white border border-[#DCE5DC] space-y-1">
                      <div className="text-[11px] font-black text-[#123D2B]">{m.month}</div>
                      <select
                        value={m.level}
                        onChange={(e) => {
                          const arr = [...(productForm.supplyCalendar || defaultSupplyCalendar)];
                          arr[idx] = { ...arr[idx], level: e.target.value };
                          setProductForm({ ...productForm, supplyCalendar: arr });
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
                          const arr = [...(productForm.supplyCalendar || defaultSupplyCalendar)];
                          arr[idx] = { ...arr[idx], label: e.target.value };
                          setProductForm({ ...productForm, supplyCalendar: arr });
                        }}
                        placeholder="Label (New Crop)"
                        className="w-full px-1.5 py-1 border border-[#DCE5DC] rounded text-[11px]"
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* Slider Feature Switch: User requirement for Hero sub slider! */}
              <div className="p-3 rounded-xl bg-[#E5EDE5] border border-[#DCE5DC] flex items-center gap-3">
                <input
                  type="checkbox"
                  id="featuredSliderCheck"
                  checked={productForm.featuredInSlider}
                  onChange={(e) => setProductForm({ ...productForm, featuredInSlider: e.target.checked })}
                  className="w-4 h-4 text-[#1F6848] rounded"
                />
                <label htmlFor="featuredSliderCheck" className="font-bold text-[#26352C] text-xs cursor-pointer">
                  Feature in Homepage Hero Sub-Slider (Showcase)
                </label>
              </div>

              <div className="pt-4 border-t border-[#DCE5DC] flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setProductModalOpen(false)}
                  className="px-4 py-2 border border-[#DCE5DC] rounded-xl font-semibold text-[#59645C]"
                >
                  Cancel
                </button>
                <button type="submit" className="btn-secondary px-6 py-2">
                  Save Product
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: ADD / EDIT CATEGORY */}
      {categoryModalOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full border border-[#DCE5DC] shadow-2xl p-6 sm:p-8">
            <div className="flex justify-between items-center pb-3 border-b border-[#DCE5DC] mb-5">
              <h3 className="text-xl font-black text-[#26352C]">
                {editingCategory ? 'Edit Category' : 'Create New Category'}
              </h3>
              <button onClick={() => setCategoryModalOpen(false)} className="text-gray-400 hover:text-gray-700 font-bold">
                ✕
              </button>
            </div>

            <form onSubmit={handleSaveCategory} className="space-y-4 text-xs sm:text-sm">
              <div>
                <label className="block font-bold text-[#26352C] mb-1">Category Name *</label>
                <input
                  type="text"
                  required
                  value={categoryForm.name}
                  onChange={(e) => setCategoryForm({ ...categoryForm, name: e.target.value })}
                  className="w-full px-3 py-2 border border-[#DCE5DC] rounded-xl focus:outline-none focus:border-[#1F6848]"
                />
              </div>

              <div>
                <label className="block font-bold text-[#26352C] mb-1">Description</label>
                <textarea
                  rows={3}
                  value={categoryForm.description}
                  onChange={(e) => setCategoryForm({ ...categoryForm, description: e.target.value })}
                  className="w-full px-3 py-2 border border-[#DCE5DC] rounded-xl focus:outline-none focus:border-[#1F6848]"
                />
              </div>

              <div>
                <label className="block font-bold text-[#26352C] mb-1">Image URL</label>
                <input
                  type="text"
                  value={categoryForm.image}
                  onChange={(e) => setCategoryForm({ ...categoryForm, image: e.target.value })}
                  className="w-full px-3 py-2 border border-[#DCE5DC] rounded-xl focus:outline-none focus:border-[#1F6848]"
                />
              </div>

              <div className="pt-4 border-t border-[#DCE5DC] flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setCategoryModalOpen(false)}
                  className="px-4 py-2 border border-[#DCE5DC] rounded-xl font-semibold text-[#59645C]"
                >
                  Cancel
                </button>
                <button type="submit" className="btn-secondary px-5 py-2">
                  Save Category
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: ADD / EDIT BLOG */}
      {blogModalOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-2xl w-full border border-[#DCE5DC] shadow-2xl p-6 sm:p-8 max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center pb-3 border-b border-[#DCE5DC] mb-5">
              <h3 className="text-xl font-black text-[#26352C]">
                {editingBlog ? 'Edit Export Blog' : 'Write New Export Blog'}
              </h3>
              <button onClick={() => setBlogModalOpen(false)} className="text-gray-400 hover:text-gray-700 font-bold">
                ✕
              </button>
            </div>

            <form onSubmit={handleSaveBlog} className="space-y-4 text-xs sm:text-sm">
              <div>
                <label className="block font-bold text-[#26352C] mb-1">Blog Title *</label>
                <input
                  type="text"
                  required
                  value={blogForm.title}
                  onChange={(e) => setBlogForm({ ...blogForm, title: e.target.value })}
                  className="w-full px-3 py-2 border border-[#DCE5DC] rounded-xl focus:outline-none focus:border-[#1F6848]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-[#26352C] mb-1">Category</label>
                  <input
                    type="text"
                    value={blogForm.category}
                    onChange={(e) => setBlogForm({ ...blogForm, category: e.target.value })}
                    className="w-full px-3 py-2 border border-[#DCE5DC] rounded-xl focus:outline-none focus:border-[#1F6848]"
                  />
                </div>
                <div>
                  <label className="block font-bold text-[#26352C] mb-1">Author</label>
                  <input
                    type="text"
                    value={blogForm.author}
                    onChange={(e) => setBlogForm({ ...blogForm, author: e.target.value })}
                    className="w-full px-3 py-2 border border-[#DCE5DC] rounded-xl focus:outline-none focus:border-[#1F6848]"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-[#26352C] mb-1">Short Excerpt</label>
                <textarea
                  rows={2}
                  value={blogForm.excerpt}
                  onChange={(e) => setBlogForm({ ...blogForm, excerpt: e.target.value })}
                  className="w-full px-3 py-2 border border-[#DCE5DC] rounded-xl focus:outline-none focus:border-[#1F6848]"
                />
              </div>

              <div>
                <label className="block font-bold text-[#26352C] mb-1">Blog Content (Markdown supported)</label>
                <textarea
                  rows={6}
                  required
                  value={blogForm.content}
                  onChange={(e) => setBlogForm({ ...blogForm, content: e.target.value })}
                  className="w-full px-3 py-2 border border-[#DCE5DC] rounded-xl focus:outline-none focus:border-[#1F6848]"
                />
              </div>

              <div>
                <label className="block font-bold text-[#26352C] mb-1">Cover Image URL</label>
                <input
                  type="text"
                  value={blogForm.coverImage}
                  onChange={(e) => setBlogForm({ ...blogForm, coverImage: e.target.value })}
                  className="w-full px-3 py-2 border border-[#DCE5DC] rounded-xl focus:outline-none focus:border-[#1F6848]"
                />
              </div>

              <div>
                <label className="block font-bold text-[#26352C] mb-1">Tags (comma-separated)</label>
                <input
                  type="text"
                  value={blogForm.tags}
                  onChange={(e) => setBlogForm({ ...blogForm, tags: e.target.value })}
                  className="w-full px-3 py-2 border border-[#DCE5DC] rounded-xl focus:outline-none focus:border-[#1F6848]"
                />
              </div>

              <div className="pt-4 border-t border-[#DCE5DC] flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setBlogModalOpen(false)}
                  className="px-4 py-2 border border-[#DCE5DC] rounded-xl font-semibold text-[#59645C]"
                >
                  Cancel
                </button>
                <button type="submit" className="btn-secondary px-5 py-2">
                  Publish Blog
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: ADD / EDIT CERTIFICATION */}
      {certModalOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-2xl w-full border border-[#DCE5DC] shadow-2xl p-6 sm:p-8 max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center pb-3 border-b border-[#DCE5DC] mb-5">
              <div>
                <h3 className="text-xl font-black text-[#26352C]">
                  {editingCert ? 'Edit Certification / Registration' : 'Add Certification / Registration'}
                </h3>
                <p className="text-xs text-[#59645C]">
                  Appears in the Homepage Marquee Slider and the Certifications Page.
                </p>
              </div>
              <button onClick={() => setCertModalOpen(false)} className="text-gray-400 hover:text-gray-700 font-bold">
                ✕
              </button>
            </div>

            <form onSubmit={handleSaveCert} className="space-y-4 text-xs sm:text-sm">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-[#26352C] mb-1">Certificate Title *</label>
                  <input
                    type="text"
                    required
                    value={certForm.title}
                    onChange={(e) => setCertForm({ ...certForm, title: e.target.value })}
                    className="w-full px-3 py-2 border border-[#DCE5DC] rounded-xl focus:outline-none focus:border-[#1F6848]"
                    placeholder="e.g. APEDA Registered Exporter"
                  />
                </div>
                <div>
                  <label className="block font-bold text-[#26352C] mb-1">Short Seal Code (for Emblem)</label>
                  <input
                    type="text"
                    value={certForm.shortCode}
                    onChange={(e) => setCertForm({ ...certForm, shortCode: e.target.value })}
                    className="w-full px-3 py-2 border border-[#DCE5DC] rounded-xl focus:outline-none focus:border-[#1F6848]"
                    placeholder="e.g. APEDA, FSSAI, ISO 22000"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-[#26352C] mb-1">Issuing Authority</label>
                  <input
                    type="text"
                    value={certForm.authority}
                    onChange={(e) => setCertForm({ ...certForm, authority: e.target.value })}
                    className="w-full px-3 py-2 border border-[#DCE5DC] rounded-xl focus:outline-none focus:border-[#1F6848]"
                    placeholder="e.g. Ministry of Commerce, Govt of India"
                  />
                </div>
                <div>
                  <label className="block font-bold text-[#26352C] mb-1">Badge Label</label>
                  <input
                    type="text"
                    value={certForm.badge}
                    onChange={(e) => setCertForm({ ...certForm, badge: e.target.value })}
                    className="w-full px-3 py-2 border border-[#DCE5DC] rounded-xl focus:outline-none focus:border-[#1F6848]"
                    placeholder="e.g. Mandatory Export Apex"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-[#26352C] mb-1">Registration / License Number</label>
                  <input
                    type="text"
                    value={certForm.regNumber}
                    onChange={(e) => setCertForm({ ...certForm, regNumber: e.target.value })}
                    className="w-full px-3 py-2 border border-[#DCE5DC] rounded-xl focus:outline-none focus:border-[#1F6848]"
                    placeholder="e.g. RCMC / APEDA / 2026"
                  />
                </div>
                <div>
                  <label className="block font-bold text-[#26352C] mb-1">Display Order</label>
                  <input
                    type="number"
                    value={certForm.order}
                    onChange={(e) => setCertForm({ ...certForm, order: e.target.value })}
                    className="w-full px-3 py-2 border border-[#DCE5DC] rounded-xl focus:outline-none focus:border-[#1F6848]"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-[#26352C] mb-1">
                  Logo Image URL (Optional — Leave blank for official seal emblem)
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={certForm.logoUrl}
                    onChange={(e) => setCertForm({ ...certForm, logoUrl: e.target.value })}
                    className="flex-1 px-3 py-2 border border-[#DCE5DC] rounded-xl focus:outline-none focus:border-[#1F6848]"
                    placeholder="https://... or upload below"
                  />
                  <label className="inline-flex items-center gap-1.5 px-3 py-2 bg-[#E5EDE5] text-[#123D2B] font-bold rounded-xl cursor-pointer hover:bg-[#d5e3d5] transition text-xs shrink-0">
                    <Upload className="w-3.5 h-3.5" />
                    <span>Upload</span>
                    <input type="file" accept="image/*" onChange={handleCertLogoUpload} className="hidden" />
                  </label>
                </div>
              </div>

              <div>
                <label className="block font-bold text-[#26352C] mb-1">Scope</label>
                <input
                  type="text"
                  value={certForm.scope}
                  onChange={(e) => setCertForm({ ...certForm, scope: e.target.value })}
                  className="w-full px-3 py-2 border border-[#DCE5DC] rounded-xl focus:outline-none focus:border-[#1F6848]"
                  placeholder="e.g. Basmati Rice, Wheat, Millets & Grains"
                />
              </div>

              <div>
                <label className="block font-bold text-[#26352C] mb-1">Description</label>
                <textarea
                  rows={2}
                  value={certForm.description}
                  onChange={(e) => setCertForm({ ...certForm, description: e.target.value })}
                  className="w-full px-3 py-2 border border-[#DCE5DC] rounded-xl focus:outline-none focus:border-[#1F6848]"
                />
              </div>

              <div>
                <label className="block font-bold text-[#26352C] mb-1">Highlights (comma-separated)</label>
                <input
                  type="text"
                  value={certForm.highlights}
                  onChange={(e) => setCertForm({ ...certForm, highlights: e.target.value })}
                  className="w-full px-3 py-2 border border-[#DCE5DC] rounded-xl focus:outline-none focus:border-[#1F6848]"
                  placeholder="Authorized Exporter, Batch Traceability, Direct Port Clearance"
                />
              </div>

              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  id="certActiveCheck"
                  checked={certForm.isActive}
                  onChange={(e) => setCertForm({ ...certForm, isActive: e.target.checked })}
                  className="w-4 h-4 text-[#1F6848] rounded"
                />
                <label htmlFor="certActiveCheck" className="font-bold text-[#26352C] text-xs cursor-pointer">
                  Active (Show on Homepage Marquee & Certificates Page)
                </label>
              </div>

              <div className="pt-4 border-t border-[#DCE5DC] flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setCertModalOpen(false)}
                  className="px-4 py-2 border border-[#DCE5DC] rounded-xl font-semibold text-[#59645C]"
                >
                  Cancel
                </button>
                <button type="submit" className="btn-secondary px-5 py-2">
                  Save Certificate
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: ADD / EDIT CUSTOM SCHEMA (MONKEYLINK / SATHYA INFOTECH STYLE) */}
      {customSchemaModalOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-2xl w-full border border-[#DCE5DC] shadow-2xl p-6 sm:p-8 max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center pb-3 border-b border-[#DCE5DC] mb-5">
              <div>
                <h3 className="text-xl font-black text-[#26352C]">
                  {editingCustomSchema ? 'Edit Custom JSON-LD Schema' : 'Inject Custom Schema Live'}
                </h3>
                <p className="text-xs text-[#59645C]">Real-time schema injection directly to client head.</p>
              </div>
              <button onClick={() => setCustomSchemaModalOpen(false)} className="text-gray-400 hover:text-gray-700 font-bold">
                ✕
              </button>
            </div>

            <form onSubmit={handleSaveCustomSchema} className="space-y-4 text-xs sm:text-sm">
              <div>
                <label className="block font-bold text-[#26352C] mb-1">Schema Title / Name *</label>
                <input
                  type="text"
                  required
                  value={customSchemaForm.title}
                  onChange={(e) => setCustomSchemaForm({ ...customSchemaForm, title: e.target.value })}
                  className="w-full px-3 py-2 border border-[#DCE5DC] rounded-xl focus:outline-none focus:border-[#1F6848]"
                  placeholder="e.g. Grain Export FAQ Schema"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-[#26352C] mb-1">Schema Type</label>
                  <select
                    value={customSchemaForm.schemaType}
                    onChange={(e) => setCustomSchemaForm({ ...customSchemaForm, schemaType: e.target.value })}
                    className="w-full px-3 py-2 border border-[#DCE5DC] rounded-xl focus:outline-none focus:border-[#1F6848] bg-white"
                  >
                    <option value="Organization">Organization</option>
                    <option value="Product">Product</option>
                    <option value="FAQPage">FAQPage</option>
                    <option value="Article">Article</option>
                    <option value="BreadcrumbList">BreadcrumbList</option>
                    <option value="Custom">Custom / LocalBusiness</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-[#26352C] mb-1">Target Page Route *</label>
                  <select
                    value={customSchemaForm.targetPage}
                    onChange={(e) => setCustomSchemaForm({ ...customSchemaForm, targetPage: e.target.value })}
                    className="w-full px-3 py-2 border border-[#DCE5DC] rounded-xl focus:outline-none focus:border-[#1F6848] bg-white font-semibold"
                  >
                    <option value="all">All Pages (Global)</option>
                    <option value="home">Home Page Only</option>
                    <option value="products">Products Page Only</option>
                    <option value="single-product">Single Product Details</option>
                    <option value="blogs">Blogs Page</option>
                    <option value="single-blog">Single Blog Reading Page</option>
                    <option value="contact">Contact & RFQ Page</option>
                    <option value="about">About Page</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-bold text-[#26352C] mb-1">Raw JSON-LD Code *</label>
                <textarea
                  rows={8}
                  required
                  value={customSchemaForm.rawJsonLd}
                  onChange={(e) => setCustomSchemaForm({ ...customSchemaForm, rawJsonLd: e.target.value })}
                  className="w-full px-3 py-2 border border-[#DCE5DC] rounded-xl font-mono text-xs focus:outline-none focus:border-[#1F6848] bg-gray-50 text-[#26352C]"
                  placeholder='{\n  "@context": "https://schema.org",\n  "@type": "Product",\n  "name": "1121 Basmati Rice"\n}'
                />
              </div>

              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  id="schemaActiveCheck"
                  checked={customSchemaForm.isActive}
                  onChange={(e) => setCustomSchemaForm({ ...customSchemaForm, isActive: e.target.checked })}
                  className="w-4 h-4 text-[#1F6848] rounded"
                />
                <label htmlFor="schemaActiveCheck" className="font-bold text-[#26352C] text-xs cursor-pointer">
                  Activate Live in Front-End &lt;head&gt;
                </label>
              </div>

              <div className="pt-4 border-t border-[#DCE5DC] flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setCustomSchemaModalOpen(false)}
                  className="px-4 py-2 border border-[#DCE5DC] rounded-xl font-semibold text-[#59645C]"
                >
                  Cancel
                </button>
                <button type="submit" className="btn-secondary px-5 py-2">
                  Save & Inject Live
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: ADD / EDIT CTA BANNER */}
      {ctaModalOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-2xl w-full border border-[#DCE5DC] shadow-2xl p-6 sm:p-8 max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center pb-3 border-b border-[#DCE5DC] mb-5">
              <div>
                <h3 className="text-xl font-black text-[#26352C]">
                  {editingCta ? 'Edit CTA Banner' : 'Create New CTA Banner'}
                </h3>
                <p className="text-xs text-[#59645C]">
                  Displayed right above the Footer across the selected page or entire website.
                </p>
              </div>
              <button onClick={() => setCtaModalOpen(false)} className="text-gray-400 hover:text-gray-700 font-bold">
                ✕
              </button>
            </div>

            <form onSubmit={handleSaveCta} className="space-y-4 text-xs sm:text-sm">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-[#26352C] mb-1">Target Page *</label>
                  <select
                    value={ctaForm.targetPage}
                    onChange={(e) => setCtaForm({ ...ctaForm, targetPage: e.target.value })}
                    className="w-full px-3 py-2 border border-[#DCE5DC] rounded-xl focus:outline-none focus:border-[#1F6848] bg-white font-semibold"
                  >
                    <option value="all">All Pages (Global Fallback)</option>
                    <option value="home">Home Page</option>
                    <option value="products">Products Catalog Page</option>
                    <option value="single-product">Single Product Detail Page</option>
                    <option value="categories">Categories Pages</option>
                    <option value="blogs">Blogs Listing Page</option>
                    <option value="single-blog">Single Blog Page</option>
                    <option value="about">About Page</option>
                    <option value="certifications">Certifications Page</option>
                    <option value="contact">Contact Page</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-[#26352C] mb-1">Theme Variant</label>
                  <select
                    value={ctaForm.themeVariant}
                    onChange={(e) => setCtaForm({ ...ctaForm, themeVariant: e.target.value })}
                    className="w-full px-3 py-2 border border-[#DCE5DC] rounded-xl focus:outline-none focus:border-[#1F6848] bg-white font-semibold"
                  >
                    <option value="forest">Forest Green (#123D2B)</option>
                    <option value="sage">Soft Sage (#E5EDE5)</option>
                    <option value="sand">Sand Beige (#F3EBDD)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-bold text-[#26352C] mb-1">Top Badge Text</label>
                <input
                  type="text"
                  value={ctaForm.badge}
                  onChange={(e) => setCtaForm({ ...ctaForm, badge: e.target.value })}
                  className="w-full px-3 py-2 border border-[#DCE5DC] rounded-xl focus:outline-none focus:border-[#1F6848]"
                  placeholder="e.g. Immediate Proforma & CIF Rates"
                />
              </div>

              <div>
                <label className="block font-bold text-[#26352C] mb-1">CTA Heading Title *</label>
                <input
                  type="text"
                  required
                  value={ctaForm.title}
                  onChange={(e) => setCtaForm({ ...ctaForm, title: e.target.value })}
                  className="w-full px-3 py-2 border border-[#DCE5DC] rounded-xl focus:outline-none focus:border-[#1F6848]"
                  placeholder="e.g. Ready to Source Premium Indian Grains for Your Market?"
                />
              </div>

              <div>
                <label className="block font-bold text-[#26352C] mb-1">CTA Subtitle / Description</label>
                <textarea
                  rows={2}
                  value={ctaForm.subtitle}
                  onChange={(e) => setCtaForm({ ...ctaForm, subtitle: e.target.value })}
                  className="w-full px-3 py-2 border border-[#DCE5DC] rounded-xl focus:outline-none focus:border-[#1F6848]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-[#26352C] mb-1">Primary Button Text</label>
                  <input
                    type="text"
                    value={ctaForm.primaryButtonText}
                    onChange={(e) => setCtaForm({ ...ctaForm, primaryButtonText: e.target.value })}
                    className="w-full px-3 py-2 border border-[#DCE5DC] rounded-xl focus:outline-none focus:border-[#1F6848]"
                  />
                </div>
                <div>
                  <label className="block font-bold text-[#26352C] mb-1">Primary Button Link</label>
                  <input
                    type="text"
                    value={ctaForm.primaryButtonLink}
                    onChange={(e) => setCtaForm({ ...ctaForm, primaryButtonLink: e.target.value })}
                    className="w-full px-3 py-2 border border-[#DCE5DC] rounded-xl focus:outline-none focus:border-[#1F6848]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-[#26352C] mb-1">Secondary Button Text</label>
                  <input
                    type="text"
                    value={ctaForm.secondaryButtonText}
                    onChange={(e) => setCtaForm({ ...ctaForm, secondaryButtonText: e.target.value })}
                    className="w-full px-3 py-2 border border-[#DCE5DC] rounded-xl focus:outline-none focus:border-[#1F6848]"
                  />
                </div>
                <div>
                  <label className="block font-bold text-[#26352C] mb-1">Secondary Button Link</label>
                  <input
                    type="text"
                    value={ctaForm.secondaryButtonLink}
                    onChange={(e) => setCtaForm({ ...ctaForm, secondaryButtonLink: e.target.value })}
                    className="w-full px-3 py-2 border border-[#DCE5DC] rounded-xl focus:outline-none focus:border-[#1F6848]"
                  />
                </div>
              </div>

              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  id="ctaActiveCheck"
                  checked={ctaForm.isActive}
                  onChange={(e) => setCtaForm({ ...ctaForm, isActive: e.target.checked })}
                  className="w-4 h-4 text-[#1F6848] rounded"
                />
                <label htmlFor="ctaActiveCheck" className="font-bold text-[#26352C] text-xs cursor-pointer">
                  Active (Display Live Above Footer)
                </label>
              </div>

              <div className="pt-4 border-t border-[#DCE5DC] flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setCtaModalOpen(false)}
                  className="px-4 py-2 border border-[#DCE5DC] rounded-xl font-semibold text-[#59645C]"
                >
                  Cancel
                </button>
                <button type="submit" className="btn-secondary px-5 py-2">
                  Save CTA Banner
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
