import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  ShieldCheck,
  CheckCircle2,
  ArrowLeft,
} from 'lucide-react';
import { SeoHelmet } from '../components/SeoHelmet';
import { CertificationLogo } from '../components/CertificationLogo';
import { api } from '../services/api';

export const Certifications = () => {
  const [certifications, setCertifications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadCerts = async () => {
      try {
        const res = await api.getCertifications();
        if (res.success && Array.isArray(res.data)) {
          setCertifications(res.data);
        }
      } catch (err) {
        console.warn('Error loading certifications:', err);
      } finally {
        setLoading(false);
      }
    };
    loadCerts();
  }, []);

  return (
    <div className="bg-[#F7F5EC] min-h-screen py-10 px-4 sm:px-6 lg:px-8">
      <SeoHelmet
        title="Verified Indian Export Registrations & Certifications | Freelax International"
        description="Review Freelax International's verified export certifications: APEDA, FSSAI, DGFT IEC, Spices Board, ISO 22000, HACCP, Phytosanitary, and SGS Pre-Shipment Testing."
      />

      <div className="max-w-7xl mx-auto space-y-12">
        {/* Breadcrumb */}
        <div>
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1F6848] hover:text-[#123D2B] transition"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </Link>
        </div>

        {/* Page Header */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#123D2B]/10 text-[#123D2B] text-xs font-bold uppercase tracking-wider mb-3">
            <ShieldCheck className="w-4 h-4 text-[#1F6848]" />
            <span>International Compliance Framework</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-[#26352C] tracking-tight font-serif">
            Verified Indian Export Registrations & Trade Documentation
          </h1>
          <p className="text-sm sm:text-base text-[#59645C] mt-3 leading-relaxed">
            At Freelax International, quality is not a slogan—it is documented, audited, and certified by apex Indian and international regulatory authorities before any vessel sails.
          </p>
        </div>

        {/* Dynamic Certifications Grid */}
        {loading ? (
          <div className="py-16 text-center text-sm font-semibold text-[#59645C] animate-pulse">
            Loading Verified Export Certificates...
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {certifications.map((cert, idx) => (
              <div
                key={cert.id || cert._id || idx}
                className="bg-white rounded-3xl p-6 border border-[#DCE5DC] shadow-soft hover:shadow-elevated transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-3 mb-4">
                    <CertificationLogo cert={cert} size="lg" />
                    <span className="text-[10px] font-bold uppercase tracking-wider bg-[#F3EBDD] text-[#123D2B] px-2.5 py-1 rounded-md text-right">
                      {cert.badge || 'Verified'}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-[#26352C] mb-1">{cert.title}</h3>
                  <h4 className="text-xs font-semibold text-[#1F6848] mb-2">{cert.authority}</h4>

                  {cert.regNumber && (
                    <div className="text-[11px] font-mono bg-[#F7F5EC] border border-[#DCE5DC] px-2.5 py-1 rounded-md text-[#123D2B] font-bold mb-3 inline-block">
                      {cert.regNumber}
                    </div>
                  )}

                  <p className="text-xs text-[#59645C] leading-relaxed mb-4">
                    {cert.description}
                  </p>

                  {Array.isArray(cert.highlights) && cert.highlights.length > 0 && (
                    <div className="space-y-1.5 mb-4 text-[11px] text-[#26352C]">
                      {cert.highlights.map((h, i) => (
                        <div key={i} className="flex items-center gap-1.5 font-medium">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#1F6848] shrink-0" />
                          <span>{h}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {cert.scope && (
                  <div className="pt-3 border-t border-[#DCE5DC] text-[11px] text-[#59645C]">
                    Scope: <strong className="text-[#123D2B]">{cert.scope}</strong>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Laboratory Testing Parameters Table */}
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-[#DCE5DC] shadow-soft space-y-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#1F6848] block mb-1">
                Laboratory Inspection Rigor
              </span>
              <h2 className="text-2xl font-bold text-[#26352C]">
                Standard Testing Matrix for Export Consignments
              </h2>
            </div>
            <Link to="/contact" className="btn-secondary text-xs py-2 px-5">
              Request Certificate of Analysis (COA) Sample
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-[#F7F5EC] text-[#26352C] border-b border-[#DCE5DC]">
                <tr>
                  <th className="p-3.5 font-bold">Inspection Category</th>
                  <th className="p-3.5 font-bold">Tested Parameter</th>
                  <th className="p-3.5 font-bold">Freelax Quality Benchmark</th>
                  <th className="p-3.5 font-bold">Standard Testing Protocol</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#DCE5DC] text-xs">
                <tr>
                  <td className="p-3.5 font-bold text-[#123D2B]">Physical Parameters</td>
                  <td className="p-3.5 text-[#59645C]">Average Grain Length (Basmati 1121)</td>
                  <td className="p-3.5 font-bold text-[#26352C]">8.35 mm – 8.40 mm Raw</td>
                  <td className="p-3.5 text-[#59645C]">Digital Micrometer & Caliper Ratio</td>
                </tr>
                <tr>
                  <td className="p-3.5 font-bold text-[#123D2B]">Moisture Control</td>
                  <td className="p-3.5 text-[#59645C]">Moisture Percentage (Ocean Transit Safe)</td>
                  <td className="p-3.5 font-bold text-[#26352C]">Under 12.5% Max (Basmati) / 11% (Wheat)</td>
                  <td className="p-3.5 text-[#59645C]">Electric Moisture Meter (ISO 712)</td>
                </tr>
                <tr>
                  <td className="p-3.5 font-bold text-[#123D2B]">Purity & Cleanliness</td>
                  <td className="p-3.5 text-[#59645C]">Optical Sortex Cleanliness</td>
                  <td className="p-3.5 font-bold text-[#26352C]">99.8% Minimum Purity</td>
                  <td className="p-3.5 text-[#59645C]">Dual Camera CCD Sortex Inspection</td>
                </tr>
                <tr>
                  <td className="p-3.5 font-bold text-[#123D2B]">Foreign Matter</td>
                  <td className="p-3.5 text-[#59645C]">Inorganic / Stones / Immature Seeds</td>
                  <td className="p-3.5 font-bold text-[#26352C]">Under 0.1% Max (Zero Tolerant)</td>
                  <td className="p-3.5 text-[#59645C]">Mechanical Destoners & Sieve Analysis</td>
                </tr>
                <tr>
                  <td className="p-3.5 font-bold text-[#123D2B]">Chemical & Microbial</td>
                  <td className="p-3.5 text-[#59645C]">Aflatoxin & Pesticide Residue</td>
                  <td className="p-3.5 font-bold text-[#26352C]">EU MRL & US FDA Strict Compliance</td>
                  <td className="p-3.5 text-[#59645C]">LC-MS/MS & HPLC Certified Lab</td>
                </tr>
                <tr>
                  <td className="p-3.5 font-bold text-[#123D2B]">Biosecurity</td>
                  <td className="p-3.5 text-[#59645C]">Live Insects & Weevils</td>
                  <td className="p-3.5 font-bold text-[#26352C]">NIL (Certified Active Fumigation)</td>
                  <td className="p-3.5 text-[#59645C]">Plant Quarantine Board Inspection</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};
