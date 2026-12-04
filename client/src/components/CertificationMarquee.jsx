import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, ShieldCheck } from 'lucide-react';
import { CertificationLogo } from './CertificationLogo';

export const CertificationMarquee = ({ sectionMeta, certifications = [] }) => {
  if (!certifications || certifications.length === 0) return null;

  // Duplicate list for seamless infinite CSS marquee scroll
  const trackItems = [...certifications, ...certifications];

  return (
    <section className="section-alternate py-14 border-y border-[#DCE5DC] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#123D2B]/10 text-[#123D2B] text-xs font-bold uppercase tracking-wider mb-2">
              <ShieldCheck className="w-3.5 h-3.5 text-[#1F6848]" />
              <span>Export Compliance & Registrations</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-black text-[#26352C] tracking-tight font-serif">
              {sectionMeta?.title || 'Verified Indian Export Registrations & Trade Documentation'}
            </h2>
            <p className="text-xs sm:text-sm text-[#59645C] mt-1.5">
              {sectionMeta?.subtitle ||
                'Registered, audited, and certified by apex Government of India export authorities and international food safety councils.'}
            </p>
          </div>

          <Link
            to="/certifications"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold text-[#123D2B] bg-[#F3EBDD] hover:bg-[#E5D8C4] border border-[#d6c7b0] transition shadow-xs shrink-0"
          >
            <span>View All Certificates</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>

      {/* Single-Row Continuous Infinite Marquee (like HTML <marquee>, smooth CSS, pauses on hover) */}
      <div className="marquee-wrapper py-2">
        <div className="marquee-track gap-5 px-3">
          {trackItems.map((cert, idx) => (
            <Link
              key={`${cert.id || cert._id || cert.title}-${idx}`}
              to="/certifications"
              className="flex items-center gap-4 bg-white border border-[#DCE5DC] hover:border-[#1F6848] rounded-2xl px-5 py-4 shadow-soft hover:shadow-elevated transition-all min-w-[290px] sm:min-w-[320px] max-w-[340px] group shrink-0"
            >
              <CertificationLogo cert={cert} />

              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-1.5 mb-0.5">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#1F6848] bg-[#E5EDE5] px-2 py-0.5 rounded">
                    {cert.badge || 'Verified'}
                  </span>
                </div>
                <h3 className="text-sm font-bold text-[#26352C] group-hover:text-[#123D2B] truncate">
                  {cert.title}
                </h3>
                <p className="text-[11px] text-[#59645C] truncate">
                  {cert.authority || 'Govt. Authorized Registration'}
                </p>
                {cert.regNumber && (
                  <div className="flex items-center gap-1 text-[10px] font-mono text-[#1F6848] font-semibold mt-1 truncate">
                    <CheckCircle2 className="w-3 h-3 shrink-0" />
                    <span className="truncate">{cert.regNumber}</span>
                  </div>
                )}
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};
