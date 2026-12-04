import React from 'react';
import { Link } from 'react-router-dom';
import { Wheat, Mail, Phone, MapPin, Globe, ShieldCheck, ArrowRight, ExternalLink } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-[#123D2B] text-[#E5EDE5] border-t-4 border-[#1F6848]">
      {/* Top Banner / Export Assurance */}
      <div className="border-b border-[#1b4b35] py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-3">
              <div className="w-10 h-10 rounded-lg bg-[#1F6848] flex items-center justify-center text-[#F3EBDD]">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-white text-sm">Sortex Clean Quality</h4>
                <p className="text-xs text-[#b8c7b8]">99.8% purity guaranteed</p>
              </div>
            </div>

            <div className="flex items-center justify-center md:justify-start gap-3">
              <div className="w-10 h-10 rounded-lg bg-[#1F6848] flex items-center justify-center text-[#F3EBDD]">
                <Globe className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-white text-sm">Global Port Delivery</h4>
                <p className="text-xs text-[#b8c7b8]">Mundra & Nhava Sheva ports</p>
              </div>
            </div>

            <div className="flex items-center justify-center md:justify-start gap-3">
              <div className="w-10 h-10 rounded-lg bg-[#1F6848] flex items-center justify-center text-[#F3EBDD]">
                <Wheat className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-white text-sm">Direct Farm Sourcing</h4>
                <p className="text-xs text-[#b8c7b8]">Punjab, MP & Gujarat belts</p>
              </div>
            </div>

            <div className="flex items-center justify-center md:justify-start gap-3">
              <div className="w-10 h-10 rounded-lg bg-[#1F6848] flex items-center justify-center text-[#F3EBDD]">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-white text-sm">Pre-Shipment Lab SGS</h4>
                <p className="text-xs text-[#b8c7b8]">Complete batch traceability</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <Link to="/" className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-[#1F6848] border border-[#F3EBDD]/20 flex items-center justify-center text-[#F3EBDD]">
                <Wheat className="w-6 h-6" />
              </div>
              <span className="text-2xl font-black tracking-tight text-white font-serif">
                FREELAX <span className="text-[#F3EBDD]">INTERNATIONAL</span>
              </span>
            </Link>
            <p className="text-sm text-[#ccd8cc] leading-relaxed max-w-sm">
              Recognized Indian Agro Commodity Export House specializing in premium Basmati Rice, Sharbati Wheat, Bajra, Millets, Pulses, and Oilseeds to Gulf, European, and Asian markets.
            </p>
            <div className="pt-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#F3EBDD] block mb-2">Export Registrations</span>
              <div className="flex flex-wrap gap-2 text-xs font-medium">
                <span className="bg-[#1b4b35] text-[#F3EBDD] px-2.5 py-1 rounded">APEDA Certified</span>
                <span className="bg-[#1b4b35] text-[#F3EBDD] px-2.5 py-1 rounded">FSSAI Lic.</span>
                <span className="bg-[#1b4b35] text-[#F3EBDD] px-2.5 py-1 rounded">Spice Board</span>
                <span className="bg-[#1b4b35] text-[#F3EBDD] px-2.5 py-1 rounded">IEC Compliant</span>
              </div>
            </div>
          </div>

          {/* Commodity Links */}
          <div className="space-y-3">
            <h4 className="text-white font-bold text-base tracking-wide border-b border-[#1b4b35] pb-2">Agro Commodities</h4>
            <ul className="space-y-2 text-sm text-[#ccd8cc]">
              <li>
                <Link to="/category/rice" className="hover:text-[#F3EBDD] transition flex items-center gap-1.5">
                  <ArrowRight className="w-3 h-3 text-[#1F6848]" /> Basmati Rice 1121 / 1509
                </Link>
              </li>
              <li>
                <Link to="/category/grains-wheat" className="hover:text-[#F3EBDD] transition flex items-center gap-1.5">
                  <ArrowRight className="w-3 h-3 text-[#1F6848]" /> Sharbati Golden Wheat
                </Link>
              </li>
              <li>
                <Link to="/category/millets" className="hover:text-[#F3EBDD] transition flex items-center gap-1.5">
                  <ArrowRight className="w-3 h-3 text-[#1F6848]" /> Green Pearl Millet (Bajra)
                </Link>
              </li>
              <li>
                <Link to="/category/pulses-lentils" className="hover:text-[#F3EBDD] transition flex items-center gap-1.5">
                  <ArrowRight className="w-3 h-3 text-[#1F6848]" /> Kabuli Chickpeas & Pulses
                </Link>
              </li>
              <li>
                <Link to="/category/oil-seeds-spices" className="hover:text-[#F3EBDD] transition flex items-center gap-1.5">
                  <ArrowRight className="w-3 h-3 text-[#1F6848]" /> White Sesame Seeds & Cumin
                </Link>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="text-white font-bold text-base tracking-wide border-b border-[#1b4b35] pb-2">Quick Access</h4>
            <ul className="space-y-2 text-sm text-[#ccd8cc]">
              <li>
                <Link to="/products" className="hover:text-[#F3EBDD] transition">Complete Product Catalog</Link>
              </li>
              <li>
                <Link to="/categories" className="hover:text-[#F3EBDD] transition">Commodity Categories</Link>
              </li>
              <li>
                <Link to="/blogs" className="hover:text-[#F3EBDD] transition">Export Market Insights</Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[#F3EBDD] transition">Company Profile & Quality</Link>
              </li>
              <li>
                <Link to="/certifications" className="hover:text-[#F3EBDD] transition">Certifications & Standards</Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#F3EBDD] transition">Request Commercial RFQ</Link>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="space-y-3">
            <h4 className="text-white font-bold text-base tracking-wide border-b border-[#1b4b35] pb-2">Global Export Desk</h4>
            <div className="space-y-2.5 text-sm text-[#ccd8cc]">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#F3EBDD] mt-0.5 shrink-0" />
                <span>APMC Market Yard, Highway Road, Ahmedabad / Unjha, Gujarat, India - 384170</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#F3EBDD] shrink-0" />
                <a href="tel:+919876543210" className="hover:text-[#F3EBDD] transition">+91 98765 43210</a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#F3EBDD] shrink-0" />
                <a href="mailto:export@freelaxinternational.com" className="hover:text-[#F3EBDD] transition">export@freelaxinternational.com</a>
              </div>
              <div className="pt-2">
                <Link to="/contact" className="inline-block px-4 py-2 bg-[#F3EBDD] text-[#123D2B] font-bold text-xs rounded hover:bg-[#E5D8C4] transition">
                  Direct FOB / CIF Quote
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Credits & Copyright */}
        <div className="border-t border-[#1b4b35] mt-12 pt-6 flex flex-col sm:flex-row justify-between items-center text-xs text-[#a3b8a3] gap-4">
          <p>© {new Date().getFullYear()} Freelax International Exim. All Rights Reserved. Specializing in Grain & Agricultural Exports.</p>
          <div className="flex items-center gap-4">
            <Link to="/admin/login" className="hover:text-[#F3EBDD] transition">Admin CMS Login</Link>
            <span>•</span>
            <Link to="/contact" className="hover:text-[#F3EBDD] transition">Privacy & Compliance</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
