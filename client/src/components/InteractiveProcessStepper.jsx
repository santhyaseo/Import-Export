import React from 'react';
import { Link } from 'react-router-dom';
import {
  CheckCircle2,
  Clock,
  ArrowRight,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';

export const InteractiveProcessStepper = ({ title, subtitle, steps: initialSteps }) => {
  const defaultSteps = [
    {
      step: '01',
      title: 'Inquiry & Specification Alignment',
      subtitle: 'Buyer Requirement Intake',
      description:
        'You share required grain grade, crop year, moisture limit, purity percentage, packaging preference (25kg/50kg PP, BOPP, Jute), and discharge port (CIF/FOB).',
      deliverable: 'Formal Written Quotation & Specification Sheet',
      timeline: 'Within 24 Hours',
    },
    {
      step: '02',
      title: 'Physical Sample Dispatch & Lab COA',
      subtitle: 'Quality Validation',
      description:
        'We air-courier physical grain batch samples accompanied by an official Certificate of Analysis (COA) detailing physical, chemical, and moisture metrics.',
      deliverable: 'DHL/FedEx Air Sample & Lab Test Report',
      timeline: '3 - 5 Working Days',
    },
    {
      step: '03',
      title: 'Contract Signing & Commercial Terms',
      subtitle: 'Mutual Trade Confirmation',
      description:
        'Issuance of Proforma Invoice (PI) and sales contract outlining agreed Incoterms (FOB Mundra, CIF Jebel Ali, CFR Rotterdam), payment terms (LC at Sight / TT), and shipment window.',
      deliverable: 'Signed International Sales Contract',
      timeline: '1 - 2 Working Days',
    },
    {
      step: '04',
      title: 'Direct Farm Procurement & Optical Sortex',
      subtitle: 'Origin Sourcing & Processing',
      description:
        'Direct procurement from contracted farmer networks in Punjab, MP & Gujarat, processed via mechanical destoners and double-camera optical Sortex sorting (99.8% purity).',
      deliverable: 'Sortex Quality Audit & Farm Lot Traceability',
      timeline: '4 - 7 Working Days',
    },
    {
      step: '05',
      title: 'Custom Packaging & SGS Inspection',
      subtitle: 'Private Label & Independent Audit',
      description:
        'Commodities are packed into customized export bags (PP, BOPP, Non-Woven) with buyer branding, followed by independent SGS / Bureau Veritas inspection.',
      deliverable: 'Independent SGS / BV Inspection Certificate',
      timeline: '2 - 3 Working Days',
    },
    {
      step: '06',
      title: 'Phytosanitary, Customs & Ocean Dispatch',
      subtitle: 'Port Loading & Document Release',
      description:
        'Fumigation, Plant Quarantine Phytosanitary clearance, container stuffing at Mundra/Kandla/JNPT, and prompt release of Bill of Lading & bank documents.',
      deliverable: 'Original On-Board B/L, Phyto & COO Set',
      timeline: 'Vessel Departure',
    },
  ];

  const steps = initialSteps && initialSteps.length > 0 ? initialSteps : defaultSteps;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
      {/* Left Column: Sticky MonkeyLinks-Style Overview Header */}
      <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-5">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#123D2B]/10 border border-[#123D2B]/20 text-[#123D2B] text-xs font-bold uppercase tracking-wider">
          <Sparkles className="w-3.5 h-3.5 text-[#1F6848]" />
          <span>Structured B2B Export Workflow</span>
        </div>

        <h2 className="text-3xl sm:text-4xl font-black text-[#26352C] tracking-tight font-serif leading-tight">
          {title || 'Our Step-by-Step Export Process'}
        </h2>

        <p className="text-sm sm:text-base text-[#59645C] leading-relaxed">
          {subtitle ||
            'Every shipment follows a disciplined, fully auditable export protocol — eliminating surprises from farm procurement to ocean vessel discharge.'}
        </p>

        {/* Summary Highlight Box */}
        <div className="bg-white rounded-2xl p-5 border border-[#DCE5DC] shadow-soft space-y-3">
          <div className="flex items-center justify-between text-xs font-bold text-[#123D2B]">
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-[#1F6848]" />
              Complete {steps.length}-Stage Export Protocol
            </span>
            <span className="bg-[#E5EDE5] text-[#1F6848] px-2.5 py-0.5 rounded-full">
              100% Trackable
            </span>
          </div>
          <p className="text-xs text-[#59645C] leading-relaxed">
            Whether you order 1 trial container or 50+ FCL contracts, you receive written specs, lab COA, stuffing photos, and verifiable shipping documents at every step.
          </p>
          <div className="pt-1">
            <Link
              to="/contact"
              className="w-full btn-primary text-xs sm:text-sm font-bold py-3 justify-center shadow-xs"
            >
              <span>Initiate Step 01 — Request Quote</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>

      {/* Right Column: Vertical Stacked Timeline Steps (1, 2, 3... up to N steps) */}
      <div className="lg:col-span-7 relative">
        {/* Vertical Connecting Line */}
        <div
          className="hidden sm:block absolute left-6 top-8 bottom-8 w-0.5 bg-gradient-to-b from-[#123D2B] via-[#1F6848] to-[#DCE5DC]"
          aria-hidden="true"
        ></div>

        <div className="space-y-5">
          {steps.map((item, idx) => {
            const stepNumber = item.step || (idx + 1).toString().padStart(2, '0');
            return (
              <div key={idx} className="relative flex items-start gap-4 sm:gap-6 group">
                {/* Step Number Circle Node */}
                <div className="hidden sm:flex relative z-10 w-12 h-12 rounded-2xl bg-[#123D2B] text-[#F3EBDD] border-4 border-[#F7F5EC] font-black text-sm items-center justify-center shrink-0 shadow-md group-hover:bg-[#1F6848] group-hover:scale-105 transition-all">
                  {stepNumber}
                </div>

                {/* Vertical Step Card */}
                <div className="flex-1 bg-white rounded-2xl border border-[#DCE5DC] p-5 sm:p-6 shadow-soft hover:shadow-elevated hover:border-[#1F6848] transition-all relative overflow-hidden">
                  {/* Subtle Corner Watermark */}
                  <span className="absolute -bottom-3 right-3 text-6xl font-black text-[#123D2B]/[0.04] select-none font-serif pointer-events-none">
                    {stepNumber}
                  </span>

                  {/* Top Badges Row */}
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                    <div className="flex items-center gap-2">
                      <span className="sm:hidden inline-flex items-center justify-center px-2 py-0.5 rounded-md bg-[#123D2B] text-[#F3EBDD] text-[11px] font-black">
                        {stepNumber}
                      </span>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#1F6848]">
                        {item.subtitle || `Stage ${stepNumber}`}
                      </span>
                    </div>

                    {item.timeline && (
                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#123D2B] bg-[#E5EDE5] px-2.5 py-0.5 rounded-full">
                        <Clock className="w-3 h-3 text-[#1F6848]" />
                        {item.timeline}
                      </span>
                    )}
                  </div>

                  {/* Step Title */}
                  <h3 className="text-lg sm:text-xl font-bold text-[#26352C] group-hover:text-[#123D2B] transition mb-2">
                    {item.title}
                  </h3>

                  {/* Step Description */}
                  <p className="text-xs sm:text-sm text-[#59645C] leading-relaxed mb-3">
                    {item.description}
                  </p>

                  {/* Deliverable Pill */}
                  {item.deliverable && (
                    <div className="pt-3 border-t border-[#DCE5DC]/70 flex items-center gap-2 text-xs">
                      <CheckCircle2 className="w-4 h-4 text-[#1F6848] shrink-0" />
                      <span className="text-[#59645C]">Deliverable:</span>
                      <strong className="text-[#26352C]">{item.deliverable}</strong>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
