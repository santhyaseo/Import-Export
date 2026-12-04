import React from 'react';
import { Award, ShieldCheck } from 'lucide-react';

/**
 * Renders either the custom uploaded/URL logo image or a crisp vector certification seal emblem.
 */
export const CertificationLogo = ({ cert, size = 'md' }) => {
  if (cert?.logoUrl) {
    return (
      <img
        src={cert.logoUrl}
        alt={cert.title}
        className={`${size === 'lg' ? 'w-16 h-16' : 'w-14 h-14'} object-contain rounded-xl bg-white p-1 border border-[#DCE5DC]`}
        loading="lazy"
      />
    );
  }

  const code = (cert?.shortCode || cert?.title || 'CERT').toUpperCase();

  // Tailored official color accents matching Indian Export Bodies while harmonizing with Freelax theme
  const getEmblemStyle = () => {
    if (code.includes('APEDA')) return { bg: '#123D2B', accent: '#F3EBDD', ring: '#1F6848', text: 'APEDA' };
    if (code.includes('FSSAI')) return { bg: '#1F6848', accent: '#FFFFFF', ring: '#123D2B', text: 'FSSAI' };
    if (code.includes('DGFT') || code.includes('IEC')) return { bg: '#26352C', accent: '#F3EBDD', ring: '#1F6848', text: 'DGFT IEC' };
    if (code.includes('SPICE')) return { bg: '#184f38', accent: '#F3EBDD', ring: '#E5D8C4', text: 'SPICES' };
    if (code.includes('ISO')) return { bg: '#123D2B', accent: '#FFFFFF', ring: '#E5EDE5', text: 'ISO 22000' };
    if (code.includes('HACCP')) return { bg: '#1F6848', accent: '#F3EBDD', ring: '#123D2B', text: 'HACCP' };
    if (code.includes('PHYTO')) return { bg: '#0d2d20', accent: '#E5EDE5', ring: '#1F6848', text: 'PHYTO' };
    if (code.includes('SGS')) return { bg: '#26352C', accent: '#F3EBDD', ring: '#1F6848', text: 'SGS COA' };
    if (code.includes('HALAL')) return { bg: '#123D2B', accent: '#FFFFFF', ring: '#1F6848', text: 'HALAL' };
    return { bg: '#123D2B', accent: '#F3EBDD', ring: '#1F6848', text: code.slice(0, 7) };
  };

  const style = getEmblemStyle();
  const dims = size === 'lg' ? 'w-16 h-16' : 'w-14 h-14';

  return (
    <div
      className={`${dims} rounded-2xl flex flex-col items-center justify-center relative shadow-sm border-2 shrink-0 select-none`}
      style={{ backgroundColor: style.bg, borderColor: style.ring }}
    >
      {/* Inner Seal Dashed Ring */}
      <div
        className="absolute inset-1 rounded-xl border border-dashed opacity-40 pointer-events-none"
        style={{ borderColor: style.accent }}
      ></div>
      <ShieldCheck className="w-4 h-4 mb-0.5 opacity-90" style={{ color: style.accent }} />
      <span
        className="text-[9px] font-black tracking-wider text-center leading-tight px-1"
        style={{ color: style.accent }}
      >
        {style.text}
      </span>
    </div>
  );
};
