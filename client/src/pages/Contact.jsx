import React, { useState } from 'react';
import { Mail, Phone, MapPin, Globe, Send, CheckCircle2, ShieldCheck, Clock, Ship } from 'lucide-react';
import { SeoHelmet } from '../components/SeoHelmet';
import { api } from '../services/api';

export const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    country: '',
    productInquired: 'General Agro Commodities Inquiry',
    quantityNeeded: '1x20ft Container (approx 25 MT)',
    targetPort: '',
    message: '',
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const res = await api.submitInquiry(formData);
      if (res.success) {
        setSuccess(true);
      } else {
        setError(res.message || 'Submission failed. Please try again.');
      }
    } catch (err) {
      setError('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-[#F7F5EC] min-h-screen py-10 px-4 sm:px-6 lg:px-8">
      <SeoHelmet
        title="Contact Commercial Export Desk | Freelax International"
        description="Submit commercial RFQ for Basmati rice, wheat, millets, pulses, and oilseeds. Prompt CIF & FOB quotes from Indian ports."
      />

      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-[#1F6848] block mb-1">
            Global Trade Inquiries & RFQ
          </span>
          <h1 className="text-3xl sm:text-4xl font-black text-[#26352C] tracking-tight">
            Connect With Our Export Desk
          </h1>
          <p className="text-sm text-[#59645C] mt-2">
            Submit your container requirements. Every lead is logged directly into our central commercial desk with a 24-hour response guarantee.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left: Contact Info & Port Logistical Details */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#DCE5DC] shadow-soft space-y-6">
              <h3 className="text-xl font-bold text-[#26352C]">Registered Export Office</h3>

              <div className="space-y-4 text-xs sm:text-sm text-[#59645C]">
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-[#E5EDE5] flex items-center justify-center text-[#1F6848] shrink-0 mt-0.5">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-[#26352C]">Headquarters & Packing Facility</h4>
                    <p className="mt-0.5">APMC Market Yard, Highway Road, Ahmedabad / Unjha, Gujarat, India - 384170</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-[#E5EDE5] flex items-center justify-center text-[#1F6848] shrink-0 mt-0.5">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-[#26352C]">Commercial Desk Email</h4>
                    <a href="mailto:export@freelaxinternational.com" className="text-[#1F6848] font-semibold hover:underline block mt-0.5">
                      export@freelaxinternational.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-[#E5EDE5] flex items-center justify-center text-[#1F6848] shrink-0 mt-0.5">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-[#26352C]">WhatsApp / Phone</h4>
                    <a href="tel:+919876543210" className="text-[#1F6848] font-semibold hover:underline block mt-0.5">
                      +91 98765 43210
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-[#E5EDE5] flex items-center justify-center text-[#1F6848] shrink-0 mt-0.5">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-[#26352C]">Working Hours</h4>
                    <p className="mt-0.5">Monday – Saturday: 9:00 AM – 7:30 PM (IST / GMT+5:30)</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Maritime Port Logistics Box */}
            <div className="bg-[#123D2B] text-white rounded-3xl p-6 sm:p-8 border border-[#1b4b35] shadow-elevated space-y-4">
              <span className="text-xs uppercase font-bold tracking-wider text-[#F3EBDD] block">
                Primary Sea Ports of Loading
              </span>
              <h4 className="text-lg font-bold">Western Sea Board of India</h4>
              <p className="text-xs text-[#ccd8cc] leading-relaxed">
                Direct container stuffing and custom clearing at <strong>Mundra Port (INMUN)</strong>, <strong>Kandla Port (INIXY)</strong>, and <strong>Nhava Sheva Port (INNSA)</strong>.
              </p>
              <div className="pt-2 flex flex-wrap gap-2 text-xs">
                <span className="bg-[#1F6848] text-[#F3EBDD] px-2.5 py-1 rounded">20ft / 40ft FCL</span>
                <span className="bg-[#1F6848] text-[#F3EBDD] px-2.5 py-1 rounded">Dry Bulk Liner</span>
                <span className="bg-[#1F6848] text-[#F3EBDD] px-2.5 py-1 rounded">Palletized Stuffing</span>
              </div>
            </div>
          </div>

          {/* Right: Lead Capture RFQ Form */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-3xl p-6 sm:p-10 border border-[#DCE5DC] shadow-soft">
              {success ? (
                <div className="py-12 text-center space-y-4">
                  <div className="w-16 h-16 rounded-full bg-[#E5EDE5] text-[#1F6848] mx-auto flex items-center justify-center">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>
                  <h3 className="text-2xl font-bold text-[#26352C]">Inquiry Successfully Dispatched!</h3>
                  <p className="text-xs sm:text-sm text-[#59645C] max-w-md mx-auto leading-relaxed">
                    Thank you, <strong className="text-[#123D2B]">{formData.name}</strong>. Your commercial RFQ has been logged into our central CRM. Our export manager will email the official Proforma and CIF quote to <strong className="text-[#123D2B]">{formData.email}</strong> within 24 hours.
                  </p>
                  <button
                    onClick={() => {
                      setSuccess(false);
                      setFormData({
                        name: '',
                        email: '',
                        phone: '',
                        company: '',
                        country: '',
                        productInquired: 'General Agro Commodities Inquiry',
                        quantityNeeded: '1x20ft Container (approx 25 MT)',
                        targetPort: '',
                        message: '',
                      });
                    }}
                    className="btn-primary text-xs py-2.5 px-6 mt-4"
                  >
                    Send Another Inquiry
                  </button>
                </div>
              ) : (
                <div>
                  <div className="mb-6">
                    <h3 className="text-2xl font-black text-[#26352C]">Request Commercial RFQ</h3>
                    <p className="text-xs text-[#59645C] mt-1">
                      Complete the details below for customized commodity grades, private packaging, and FOB/CIF rates.
                    </p>
                  </div>

                  {error && (
                    <div className="mb-4 p-3 rounded-lg bg-red-50 text-red-700 text-xs font-medium border border-red-200">
                      {error}
                    </div>
                  )}

                  <form onSubmit={handleSubmit} className="space-y-4 text-xs sm:text-sm">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block font-bold text-[#26352C] mb-1">Your Full Name *</label>
                        <input
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          className="w-full px-3.5 py-2.5 border border-[#DCE5DC] rounded-xl focus:outline-none focus:border-[#1F6848] text-[#26352C]"
                          placeholder="e.g. Tariq Al-Hashimi"
                        />
                      </div>
                      <div>
                        <label className="block font-bold text-[#26352C] mb-1">Business Email *</label>
                        <input
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className="w-full px-3.5 py-2.5 border border-[#DCE5DC] rounded-xl focus:outline-none focus:border-[#1F6848] text-[#26352C]"
                          placeholder="procurement@buyer.com"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block font-bold text-[#26352C] mb-1">Phone / WhatsApp</label>
                        <input
                          type="text"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          className="w-full px-3.5 py-2.5 border border-[#DCE5DC] rounded-xl focus:outline-none focus:border-[#1F6848] text-[#26352C]"
                          placeholder="+966 50 xxx xxxx"
                        />
                      </div>
                      <div>
                        <label className="block font-bold text-[#26352C] mb-1">Company & Country *</label>
                        <input
                          type="text"
                          required
                          value={formData.company}
                          onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                          className="w-full px-3.5 py-2.5 border border-[#DCE5DC] rounded-xl focus:outline-none focus:border-[#1F6848] text-[#26352C]"
                          placeholder="Al-Barakah Foods, Saudi Arabia"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block font-bold text-[#26352C] mb-1">Product of Interest</label>
                        <select
                          value={formData.productInquired}
                          onChange={(e) => setFormData({ ...formData, productInquired: e.target.value })}
                          className="w-full px-3.5 py-2.5 border border-[#DCE5DC] rounded-xl focus:outline-none focus:border-[#1F6848] bg-white text-[#26352C]"
                        >
                          <option value="1121 Steam Basmati Rice">1121 Steam Basmati Rice</option>
                          <option value="Sharbati Golden Wheat">Sharbati Golden Wheat</option>
                          <option value="Green Pearl Millet (Bajra)">Green Pearl Millet (Bajra)</option>
                          <option value="Yellow Maize / Corn">Yellow Maize / Corn</option>
                          <option value="Kabuli Chickpeas">Kabuli Chickpeas (42-44 count)</option>
                          <option value="White Sesame Seeds">Natural / Hulled White Sesame Seeds</option>
                          <option value="General Agro Commodities Inquiry">General Agro Commodities Inquiry</option>
                        </select>
                      </div>

                      <div>
                        <label className="block font-bold text-[#26352C] mb-1">Quantity Needed</label>
                        <input
                          type="text"
                          value={formData.quantityNeeded}
                          onChange={(e) => setFormData({ ...formData, quantityNeeded: e.target.value })}
                          className="w-full px-3.5 py-2.5 border border-[#DCE5DC] rounded-xl focus:outline-none focus:border-[#1F6848] text-[#26352C]"
                          placeholder="e.g. 2x20ft FCL (50 MT)"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block font-bold text-[#26352C] mb-1">Destination Sea Port (CIF Terms)</label>
                      <input
                        type="text"
                        value={formData.targetPort}
                        onChange={(e) => setFormData({ ...formData, targetPort: e.target.value })}
                        className="w-full px-3.5 py-2.5 border border-[#DCE5DC] rounded-xl focus:outline-none focus:border-[#1F6848] text-[#26352C]"
                        placeholder="e.g. Jebel Ali, Dammam, Jeddah, Rotterdam, Felixstowe"
                      />
                    </div>

                    <div>
                      <label className="block font-bold text-[#26352C] mb-1">
                        Detailed Specifications, Packing Type & Payment Terms *
                      </label>
                      <textarea
                        rows={4}
                        required
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        className="w-full px-3.5 py-2.5 border border-[#DCE5DC] rounded-xl focus:outline-none focus:border-[#1F6848] text-[#26352C]"
                        placeholder="Please specify preferred packaging (25kg PP, Jute, private branding), grain specifications, desired payment terms (LC at sight / TT)..."
                      />
                    </div>

                    <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4">
                      <span className="text-xs text-[#59645C] flex items-center gap-1.5">
                        <ShieldCheck className="w-4 h-4 text-[#1F6848]" />
                        Official Quotation with Lab Specs & COA
                      </span>
                      <button
                        type="submit"
                        disabled={loading}
                        className="w-full sm:w-auto btn-secondary text-sm font-bold py-3 px-8 shadow-md"
                      >
                        <Send className="w-4 h-4" />
                        <span>{loading ? 'Submitting...' : 'Dispatch RFQ'}</span>
                      </button>
                    </div>
                  </form>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
