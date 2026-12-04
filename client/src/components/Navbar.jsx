import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Menu,
  X,
  Globe,
  Phone,
  Mail,
  Wheat,
  ChevronRight,
  ChevronDown,
  ShieldCheck,
  Lock,
  Award,
  FolderTree,
  Building2,
  Home as HomeIcon,
  BookOpen,
  PhoneCall,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { api } from '../services/api';

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [categories, setCategories] = useState([]);
  const [mobileProductsOpen, setMobileProductsOpen] = useState(false);
  const [mobileAboutOpen, setMobileAboutOpen] = useState(false);

  const location = useLocation();
  const { isAuthenticated } = useAuth();

  useEffect(() => {
    const fetchCats = async () => {
      try {
        const res = await api.getCategories();
        if (res.success && Array.isArray(res.data)) {
          setCategories(res.data);
        }
      } catch (err) {
        // fail gracefully
      }
    };
    fetchCats();
  }, []);

  // Close mobile drawer automatically on route change
  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  // Lock body scroll & support Escape key when mobile side drawer is open
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setIsOpen(false);
    };

    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  const isActive = (path) => {
    if (path === '/' && location.pathname === '/') return true;
    if (path !== '/' && location.pathname.startsWith(path)) return true;
    return false;
  };

  return (
    <>
      <header className="sticky top-0 z-40 shadow-md">
        {/* Top Notification / Export Desk Bar */}
        <div className="bg-[#0e2f21] text-[11px] sm:text-xs text-[#E5EDE5] py-1.5 px-4 border-b border-[#1b4b35]">
          <div className="max-w-7xl mx-auto flex justify-between items-center gap-2">
            <div className="flex items-center gap-4 min-w-0">
              <span className="flex items-center gap-1.5 truncate">
                <Globe className="w-3.5 h-3.5 text-[#F3EBDD] shrink-0" />
                <span className="truncate">Direct Farm &amp; Ocean Freight Exporter (India)</span>
              </span>
              <span className="hidden md:inline-flex items-center gap-1 text-[#d5e2d5] shrink-0">
                <ShieldCheck className="w-3.5 h-3.5 text-[#F3EBDD]" />
                <span>APEDA • FSSAI • SGS Inspected</span>
              </span>
            </div>

            <div className="flex items-center gap-3 sm:gap-4 shrink-0">
              <a
                href="mailto:export@freelaxinternational.com"
                className="hidden sm:flex items-center gap-1 hover:text-[#F3EBDD] transition"
              >
                <Mail className="w-3 h-3 text-[#F3EBDD]" />
                <span>export@freelaxinternational.com</span>
              </a>
              <a
                href="tel:+919876543210"
                className="flex items-center gap-1 hover:text-[#F3EBDD] transition font-medium"
              >
                <Phone className="w-3 h-3 text-[#F3EBDD]" />
                <span className="hidden xs:inline sm:inline">+91 98765 43210</span>
              </a>
              {isAuthenticated ? (
                <Link
                  to="/admin"
                  className="inline-flex items-center gap-1 text-[#F3EBDD] font-semibold bg-[#1F6848] px-2 py-0.5 rounded text-[11px] hover:bg-[#165037] transition"
                >
                  <Lock className="w-3 h-3" />
                  <span className="hidden sm:inline">Admin Panel</span>
                  <span className="sm:hidden">Admin</span>
                </Link>
              ) : (
                <Link
                  to="/admin/login"
                  className="hidden sm:inline-block text-gray-300 hover:text-white text-[11px] opacity-75 hover:opacity-100 transition"
                >
                  Staff Login
                </Link>
              )}
            </div>
          </div>
        </div>

        {/* Main Navbar: Primary Forest Green (#123D2B) */}
        <nav className="bg-[#123D2B] text-white transition-all">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16 sm:h-20">
              {/* Brand Logo */}
              <Link to="/" className="flex items-center gap-2.5 sm:gap-3 group">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-[#1F6848] border border-[#F3EBDD]/20 flex items-center justify-center text-[#F3EBDD] shadow-inner group-hover:scale-105 transition-transform">
                  <Wheat className="w-6 h-6 sm:w-7 sm:h-7 text-[#F3EBDD]" />
                </div>
                <div className="flex flex-col">
                  <span className="text-xl sm:text-2xl font-black tracking-tight text-white font-serif flex items-center gap-1">
                    FREELAX
                    <span className="text-[10px] sm:text-xs tracking-widest font-sans font-semibold text-[#F3EBDD] px-1.5 py-0.5 bg-[#1F6848] rounded ml-1">
                      EXIM
                    </span>
                  </span>
                  <span className="text-[9px] sm:text-[11px] tracking-wider text-[#d2ded2] uppercase font-medium">
                    International Agro Exporter
                  </span>
                </div>
              </Link>

              {/* Streamlined Desktop Navigation Links with Hover Dropdowns */}
              <div className="hidden lg:flex items-center gap-1.5">
                {/* 1. Home */}
                <Link
                  to="/"
                  className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-all ${
                    isActive('/')
                      ? 'bg-[#1F6848] text-white font-semibold shadow-sm'
                      : 'text-[#E5EDE5] hover:text-[#F3EBDD] hover:bg-[#1b4b35]/60'
                  }`}
                >
                  Home
                </Link>

                {/* 2. Products Dropdown (Hover) */}
                <div className="relative group">
                  <Link
                    to="/products"
                    className={`inline-flex items-center gap-1 px-3.5 py-2 rounded-lg text-sm font-medium transition-all ${
                      isActive('/products') || isActive('/categories') || isActive('/category') || isActive('/product')
                        ? 'bg-[#1F6848] text-white font-semibold shadow-sm'
                        : 'text-[#E5EDE5] hover:text-[#F3EBDD] hover:bg-[#1b4b35]/60'
                    }`}
                  >
                    <span>Products</span>
                    <ChevronDown className="w-3.5 h-3.5 transition-transform duration-200 group-hover:rotate-180" />
                  </Link>

                  {/* Hover Dropdown Panel */}
                  <div className="absolute left-0 top-full pt-2 w-72 opacity-0 invisible translate-y-1 group-hover:opacity-100 group-hover:visible group-hover:translate-y-0 transition-all duration-200 z-50">
                    <div className="bg-white text-[#26352C] rounded-2xl border border-[#DCE5DC] shadow-elevated p-2 space-y-1">
                      <Link
                        to="/products"
                        className="flex items-center justify-between px-3 py-2.5 rounded-xl hover:bg-[#E5EDE5] transition font-bold text-xs text-[#123D2B]"
                      >
                        <span className="flex items-center gap-2">
                          <Wheat className="w-4 h-4 text-[#1F6848]" />
                          All Agro Products
                        </span>
                        <ChevronRight className="w-3.5 h-3.5 text-[#1F6848]" />
                      </Link>

                      <Link
                        to="/categories"
                        className="flex items-center justify-between px-3 py-2.5 rounded-xl hover:bg-[#E5EDE5] transition font-bold text-xs text-[#123D2B]"
                      >
                        <span className="flex items-center gap-2">
                          <FolderTree className="w-4 h-4 text-[#1F6848]" />
                          All Categories
                        </span>
                        <ChevronRight className="w-3.5 h-3.5 text-[#1F6848]" />
                      </Link>

                      {categories.length > 0 && (
                        <div className="pt-1.5 mt-1.5 border-t border-[#DCE5DC]">
                          <span className="px-3 py-1 block text-[10px] font-bold uppercase tracking-wider text-[#59645C]">
                            Browse By Category
                          </span>
                          {categories.map((cat) => (
                            <Link
                              key={cat.id || cat._id || cat.slug}
                              to={`/category/${cat.slug}`}
                              className="block px-3 py-2 rounded-lg text-xs font-medium text-[#26352C] hover:bg-[#F7F5EC] hover:text-[#1F6848] transition"
                            >
                              {cat.name}
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* 3. About Dropdown (Hover: Company Profile & Certifications) */}
                <div className="relative group">
                  <Link
                    to="/about"
                    className={`inline-flex items-center gap-1 px-3.5 py-2 rounded-lg text-sm font-medium transition-all ${
                      isActive('/about') || isActive('/certifications')
                        ? 'bg-[#1F6848] text-white font-semibold shadow-sm'
                        : 'text-[#E5EDE5] hover:text-[#F3EBDD] hover:bg-[#1b4b35]/60'
                    }`}
                  >
                    <span>About</span>
                    <ChevronDown className="w-3.5 h-3.5 transition-transform duration-200 group-hover:rotate-180" />
                  </Link>

                  {/* Hover Dropdown Panel */}
                  <div className="absolute left-0 top-full pt-2 w-64 opacity-0 invisible translate-y-1 group-hover:opacity-100 group-hover:visible group-hover:translate-y-0 transition-all duration-200 z-50">
                    <div className="bg-white text-[#26352C] rounded-2xl border border-[#DCE5DC] shadow-elevated p-2 space-y-1">
                      <Link
                        to="/about"
                        className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl hover:bg-[#E5EDE5] transition font-semibold text-xs text-[#26352C] hover:text-[#123D2B]"
                      >
                        <Building2 className="w-4 h-4 text-[#1F6848]" />
                        <div>
                          <div className="font-bold">Company Profile</div>
                          <div className="text-[10px] text-[#59645C]">Our farm sourcing &amp; mission</div>
                        </div>
                      </Link>
                      <Link
                        to="/certifications"
                        className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl hover:bg-[#E5EDE5] transition font-semibold text-xs text-[#26352C] hover:text-[#123D2B]"
                      >
                        <Award className="w-4 h-4 text-[#1F6848]" />
                        <div>
                          <div className="font-bold">Export Certifications</div>
                          <div className="text-[10px] text-[#59645C]">APEDA, FSSAI, ISO &amp; Lab COA</div>
                        </div>
                      </Link>
                    </div>
                  </div>
                </div>

                {/* 4. Blogs */}
                <Link
                  to="/blogs"
                  className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-all ${
                    isActive('/blogs') || isActive('/blog/')
                      ? 'bg-[#1F6848] text-white font-semibold shadow-sm'
                      : 'text-[#E5EDE5] hover:text-[#F3EBDD] hover:bg-[#1b4b35]/60'
                  }`}
                >
                  Blogs
                </Link>

                {/* 5. Contact */}
                <Link
                  to="/contact"
                  className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-all ${
                    isActive('/contact')
                      ? 'bg-[#1F6848] text-white font-semibold shadow-sm'
                      : 'text-[#E5EDE5] hover:text-[#F3EBDD] hover:bg-[#1b4b35]/60'
                  }`}
                >
                  Contact
                </Link>
              </div>

              {/* Right Actions: Desktop CTA + Mobile Quick Quote + Hamburger */}
              <div className="flex items-center gap-2.5">
                <Link
                  to="/contact"
                  className="hidden sm:inline-flex items-center gap-2 px-4 sm:px-5 py-2 sm:py-2.5 rounded-lg font-bold text-xs sm:text-sm text-[#123D2B] bg-[#F3EBDD] hover:bg-[#E5D8C4] border border-[#d6c7b0] shadow-sm transition-all active:scale-95"
                >
                  <span>Request Quote</span>
                  <ChevronRight className="w-4 h-4 text-[#123D2B]" />
                </Link>

                {/* Mobile Drawer Trigger Button */}
                <button
                  onClick={() => setIsOpen(true)}
                  className="lg:hidden inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#1F6848]/80 border border-[#F3EBDD]/20 text-[#F3EBDD] hover:bg-[#1F6848] transition active:scale-95"
                  aria-label="Open side navigation menu"
                >
                  <Menu className="w-5 h-5" />
                  <span className="text-xs font-bold tracking-wide sm:hidden">Menu</span>
                </button>
              </div>
            </div>
          </div>
        </nav>
      </header>

      {/* MOBILE SLIDE-OVER SIDE DRAWER (Slides smoothly from the Left) */}
      <div
        className={`fixed inset-0 z-50 lg:hidden transition-opacity duration-300 ${
          isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        aria-hidden={!isOpen}
      >
        {/* Backdrop Blur Overlay */}
        <div
          onClick={() => setIsOpen(false)}
          className="absolute inset-0 bg-black/60 backdrop-blur-xs transition-opacity duration-300"
        />

        {/* Side Drawer Panel */}
        <aside
          className={`relative w-[86%] max-w-[340px] h-full bg-[#123D2B] text-white shadow-2xl border-r border-[#1F6848]/60 flex flex-col transform transition-transform duration-300 ease-out ${
            isOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
        >
          {/* Drawer Header */}
          <div className="bg-[#0d2d20] px-5 py-4 border-b border-[#1b4b35] flex items-center justify-between shrink-0">
            <Link to="/" onClick={() => setIsOpen(false)} className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-xl bg-[#1F6848] border border-[#F3EBDD]/20 flex items-center justify-center text-[#F3EBDD]">
                <Wheat className="w-5 h-5 text-[#F3EBDD]" />
              </div>
              <div>
                <span className="text-lg font-black tracking-tight text-white font-serif flex items-center gap-1">
                  FREELAX
                  <span className="text-[10px] tracking-widest font-sans font-semibold text-[#F3EBDD] px-1.5 py-0.5 bg-[#1F6848] rounded">
                    EXIM
                  </span>
                </span>
                <span className="text-[10px] tracking-wider text-[#b8c7b8] uppercase block">
                  Global Agro Exporter
                </span>
              </div>
            </Link>

            <button
              onClick={() => setIsOpen(false)}
              className="w-9 h-9 rounded-xl bg-[#1b4b35]/80 hover:bg-[#1F6848] text-[#F3EBDD] flex items-center justify-center transition active:scale-95"
              aria-label="Close navigation menu"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Drawer Scrollable Navigation Links */}
          <div className="flex-1 overflow-y-auto px-4 py-5 space-y-1.5">
            {/* Home */}
            <Link
              to="/"
              onClick={() => setIsOpen(false)}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition ${
                isActive('/')
                  ? 'bg-[#1F6848] text-white shadow-sm'
                  : 'text-[#E5EDE5] hover:bg-[#1b4b35]/70'
              }`}
            >
              <HomeIcon className="w-4 h-4 text-[#F3EBDD] shrink-0" />
              <span>Home</span>
            </Link>

            {/* Products Accordion */}
            <div className="rounded-xl overflow-hidden">
              <button
                onClick={() => setMobileProductsOpen(!mobileProductsOpen)}
                className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-sm font-semibold transition ${
                  isActive('/products') || isActive('/categories') || isActive('/category') || isActive('/product')
                    ? 'bg-[#1F6848] text-white'
                    : 'text-[#E5EDE5] hover:bg-[#1b4b35]/70'
                }`}
              >
                <span className="flex items-center gap-3">
                  <Wheat className="w-4 h-4 text-[#F3EBDD] shrink-0" />
                  <span>Agro Products</span>
                </span>
                <ChevronDown
                  className={`w-4 h-4 text-[#F3EBDD] transition-transform duration-200 ${
                    mobileProductsOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {mobileProductsOpen && (
                <div className="mt-1 ml-5 pl-3 border-l-2 border-[#1F6848] space-y-1 py-1">
                  <Link
                    to="/products"
                    onClick={() => setIsOpen(false)}
                    className="flex items-center justify-between px-3 py-2 rounded-lg text-xs font-bold text-[#F3EBDD] hover:bg-[#1b4b35]/60"
                  >
                    <span>All Agro Products</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </Link>
                  <Link
                    to="/categories"
                    onClick={() => setIsOpen(false)}
                    className="flex items-center justify-between px-3 py-2 rounded-lg text-xs font-semibold text-[#E5EDE5] hover:bg-[#1b4b35]/60"
                  >
                    <span>All Categories</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </Link>
                  {categories.map((cat) => (
                    <Link
                      key={cat.id || cat._id || cat.slug}
                      to={`/category/${cat.slug}`}
                      onClick={() => setIsOpen(false)}
                      className="block px-3 py-1.5 rounded-lg text-xs text-[#ccd8cc] hover:text-white hover:bg-[#1b4b35]/40"
                    >
                      • {cat.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* About Accordion */}
            <div className="rounded-xl overflow-hidden">
              <button
                onClick={() => setMobileAboutOpen(!mobileAboutOpen)}
                className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-sm font-semibold transition ${
                  isActive('/about') || isActive('/certifications')
                    ? 'bg-[#1F6848] text-white'
                    : 'text-[#E5EDE5] hover:bg-[#1b4b35]/70'
                }`}
              >
                <span className="flex items-center gap-3">
                  <Building2 className="w-4 h-4 text-[#F3EBDD] shrink-0" />
                  <span>About &amp; Quality</span>
                </span>
                <ChevronDown
                  className={`w-4 h-4 text-[#F3EBDD] transition-transform duration-200 ${
                    mobileAboutOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {mobileAboutOpen && (
                <div className="mt-1 ml-5 pl-3 border-l-2 border-[#1F6848] space-y-1 py-1">
                  <Link
                    to="/about"
                    onClick={() => setIsOpen(false)}
                    className="block px-3 py-2 rounded-lg text-xs font-semibold text-[#E5EDE5] hover:bg-[#1b4b35]/60"
                  >
                    Company Profile
                  </Link>
                  <Link
                    to="/certifications"
                    onClick={() => setIsOpen(false)}
                    className="block px-3 py-2 rounded-lg text-xs font-semibold text-[#F3EBDD] hover:bg-[#1b4b35]/60"
                  >
                    Export Certifications
                  </Link>
                </div>
              )}
            </div>

            {/* Blogs */}
            <Link
              to="/blogs"
              onClick={() => setIsOpen(false)}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition ${
                isActive('/blogs') || isActive('/blog/')
                  ? 'bg-[#1F6848] text-white shadow-sm'
                  : 'text-[#E5EDE5] hover:bg-[#1b4b35]/70'
              }`}
            >
              <BookOpen className="w-4 h-4 text-[#F3EBDD] shrink-0" />
              <span>Blogs</span>
            </Link>

            {/* Contact */}
            <Link
              to="/contact"
              onClick={() => setIsOpen(false)}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition ${
                isActive('/contact')
                  ? 'bg-[#1F6848] text-white shadow-sm'
                  : 'text-[#E5EDE5] hover:bg-[#1b4b35]/70'
              }`}
            >
              <PhoneCall className="w-4 h-4 text-[#F3EBDD] shrink-0" />
              <span>Contact &amp; Inquiry</span>
            </Link>

            {/* Direct Contact Quick Card inside Drawer */}
            <div className="mt-6 pt-5 border-t border-[#1b4b35] space-y-2.5">
              <span className="px-1 text-[10px] font-bold uppercase tracking-widest text-[#a3b8a3] block">
                24/7 Export Desk
              </span>
              <a
                href="tel:+919876543210"
                className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-[#0d2d20] border border-[#1b4b35] text-xs text-[#E5EDE5] hover:border-[#F3EBDD]/40 transition"
              >
                <Phone className="w-4 h-4 text-[#F3EBDD] shrink-0" />
                <span>+91 98765 43210</span>
              </a>
              <a
                href="mailto:export@freelaxinternational.com"
                className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-[#0d2d20] border border-[#1b4b35] text-xs text-[#E5EDE5] hover:border-[#F3EBDD]/40 transition"
              >
                <Mail className="w-4 h-4 text-[#F3EBDD] shrink-0" />
                <span className="truncate">export@freelaxinternational.com</span>
              </a>
            </div>
          </div>

          {/* Drawer Sticky Footer CTA & Admin Link */}
          <div className="bg-[#0d2d20] p-4 border-t border-[#1b4b35] space-y-3 shrink-0">
            <Link
              to="/contact"
              onClick={() => setIsOpen(false)}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-bold text-sm text-[#123D2B] bg-[#F3EBDD] hover:bg-[#E5D8C4] shadow-md transition active:scale-[0.98]"
            >
              <span>Request Quotation / RFQ</span>
              <ChevronRight className="w-4 h-4 text-[#123D2B]" />
            </Link>

            <div className="flex items-center justify-between text-[11px] text-[#b8c7b8] px-1">
              <span className="flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-[#1F6848]" /> APEDA • FSSAI
              </span>
              <Link
                to={isAuthenticated ? '/admin' : '/admin/login'}
                onClick={() => setIsOpen(false)}
                className="inline-flex items-center gap-1 text-[#F3EBDD] font-semibold hover:underline"
              >
                <Lock className="w-3 h-3" />
                <span>{isAuthenticated ? 'Admin Panel' : 'Staff Login'}</span>
              </Link>
            </div>
          </div>
        </aside>
      </div>
    </>
  );
};
