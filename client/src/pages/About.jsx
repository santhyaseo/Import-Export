import React from 'react';
import { Link } from 'react-router-dom';
import { Wheat, ShieldCheck, Globe, Award, CheckCircle2, Ship, MapPin } from 'lucide-react';
import { SeoHelmet } from '../components/SeoHelmet';

export const About = () => {
  return (
    <div className="bg-[#F7F5EC] min-h-screen py-10 px-4 sm:px-6 lg:px-8">
      <SeoHelmet
        title="About Freelax International | Indian Grain Exporter"
        description="Learn about Freelax International, direct farm procurement in Gujarat & Punjab, quality assurance, and global export footprint."
      />

      <div className="max-w-7xl mx-auto space-y-16">
        {/* Header Hero */}
        <div className="text-center max-w-3xl mx-auto">
          <span className="text-xs font-bold uppercase tracking-widest text-[#1F6848] block mb-2">
            Company Profile & Heritage
          </span>
          <h1 className="text-3xl sm:text-5xl font-black text-[#26352C] tracking-tight font-serif">
            Freelax International Exim
          </h1>
          <p className="text-sm sm:text-base text-[#59645C] mt-3 leading-relaxed">
            Delivering India's finest agricultural harvest to global dinner tables, food manufacturers, and grain distributors with absolute transparency and rigorous quality control.
          </p>
        </div>

        {/* Narrative & Image */}
        <div className="bg-white rounded-3xl border border-[#DCE5DC] shadow-soft overflow-hidden p-6 sm:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-4 text-xs sm:text-sm text-[#59645C] leading-relaxed">
              <span className="text-xs font-bold uppercase tracking-wider text-[#1F6848] block">
                Direct Farm-to-Port Supply Chain
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#26352C] font-serif">
                Bridging Indian Agriculture with World Markets
              </h2>
              <p>
                Headquartered in Gujarat, India—the heart of international spice and grain commerce—<strong>Freelax International</strong> has established strong contract procurement alliances with certified farming networks across Punjab, Haryana, Madhya Pradesh, and Gujarat.
              </p>
              <p>
                Our modern processing facilities feature state-of-the-art dual-camera optical Sortex machines, gravity separators, and automated destoners that achieve 99.8%+ purity standards required by discerning importers in the UAE, Saudi Arabia, Europe, Southeast Asia, and North America.
              </p>
              <div className="pt-2 grid grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-[#E5EDE5] border border-[#DCE5DC]">
                  <div className="text-xl font-black text-[#123D2B]">50,000+ MT</div>
                  <div className="text-xs text-[#59645C]">Exported Annually</div>
                </div>
                <div className="p-4 rounded-xl bg-[#E5EDE5] border border-[#DCE5DC]">
                  <div className="text-xl font-black text-[#123D2B]">25+ Nations</div>
                  <div className="text-xs text-[#59645C]">Active Buyer Network</div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-2xl overflow-hidden border border-[#DCE5DC] shadow-md">
                <img
                  src="https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&w=800&q=80"
                  alt="Freelax International Farmlands"
                  className="w-full h-80 object-cover"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Core Pillars */}
        <div>
          <div className="text-center mb-10">
            <h3 className="text-2xl sm:text-3xl font-black text-[#26352C]">Our Export Principles</h3>
            <p className="text-xs sm:text-sm text-[#59645C] mt-1">Four commitments that define every ocean container we dispatch.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="bg-white p-6 rounded-2xl border border-[#DCE5DC] shadow-soft">
              <div className="w-12 h-12 rounded-xl bg-[#E5EDE5] flex items-center justify-center text-[#1F6848] mb-4">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h4 className="font-bold text-[#26352C] mb-2">Purity & Cleanliness</h4>
              <p className="text-xs text-[#59645C] leading-relaxed">
                Zero tolerance for stones, foreign seeds, or discoloration. Certified Sortex clean grade only.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-[#DCE5DC] shadow-soft">
              <div className="w-12 h-12 rounded-xl bg-[#E5EDE5] flex items-center justify-center text-[#1F6848] mb-4">
                <Globe className="w-6 h-6" />
              </div>
              <h4 className="font-bold text-[#26352C] mb-2">Moisture Compliance</h4>
              <p className="text-xs text-[#59645C] leading-relaxed">
                Precision moisture limits (under 12.5% for Basmati) guaranteeing freshness during long voyages.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-[#DCE5DC] shadow-soft">
              <div className="w-12 h-12 rounded-xl bg-[#E5EDE5] flex items-center justify-center text-[#1F6848] mb-4">
                <Ship className="w-6 h-6" />
              </div>
              <h4 className="font-bold text-[#26352C] mb-2">Reliable Ocean Shipping</h4>
              <p className="text-xs text-[#59645C] leading-relaxed">
                Direct vessel bookings with Maersk, MSC, CMA-CGM from Mundra and Nhava Sheva ports.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-[#DCE5DC] shadow-soft">
              <div className="w-12 h-12 rounded-xl bg-[#E5EDE5] flex items-center justify-center text-[#1F6848] mb-4">
                <Award className="w-6 h-6" />
              </div>
              <h4 className="font-bold text-[#26352C] mb-2">Private Label Branding</h4>
              <p className="text-xs text-[#59645C] leading-relaxed">
                Custom packaging with multi-language labels and barcode support for retail supermarket shelves.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
