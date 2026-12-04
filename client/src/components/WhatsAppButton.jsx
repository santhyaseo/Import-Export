import React from 'react';

// Update this WhatsApp number (include country code without '+' or spaces) when ready
const WHATSAPP_NUMBER = '919876543210';
const DEFAULT_MESSAGE =
  'Hello Freelax International, I would like to inquire about your agro commodities for export.';

export const WhatsAppButton = () => {
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(DEFAULT_MESSAGE)}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      title="Chat on WhatsApp"
      className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-40 group flex items-center gap-2.5 focus:outline-none"
    >
      {/* Desktop Hover Pill */}
      <span className="hidden sm:inline-flex items-center px-3.5 py-2 rounded-full bg-[#123D2B] text-[#F3EBDD] text-xs font-bold shadow-lg border border-[#1F6848]/40 opacity-0 translate-x-2 pointer-events-none group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200">
        WhatsApp Export Desk
      </span>

      {/* Floating WhatsApp Button with Subtle Ping Halo */}
      <span className="relative flex items-center justify-center w-14 h-14 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white shadow-[0_8px_25px_rgba(37,211,102,0.45)] group-hover:scale-110 active:scale-95 transition-all duration-200 ring-4 ring-white/90">
        <span
          aria-hidden="true"
          className="absolute inset-0 rounded-full bg-[#25D366] opacity-30 animate-ping pointer-events-none"
        />
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 32 32"
          fill="currentColor"
          className="relative w-7 h-7"
          aria-hidden="true"
        >
          <path d="M16.004 3.2c-7.062 0-12.8 5.738-12.8 12.8 0 2.256.59 4.458 1.71 6.398L3.1 28.8l6.582-1.724a12.74 12.74 0 0 0 6.322 1.664h.005c7.06 0 12.795-5.738 12.795-12.8 0-3.419-1.331-6.633-3.748-9.051A12.72 12.72 0 0 0 16.004 3.2Zm7.456 18.144c-.314.884-1.825 1.693-2.548 1.797-.652.097-1.477.139-2.385-.15-.55-.175-1.257-.41-2.16-.8-3.8-1.64-6.283-5.474-6.473-5.727-.189-.253-1.543-2.054-1.543-3.918 0-1.863.975-2.779 1.321-3.157.346-.378.755-.472 1.007-.472.252 0 .504.002.724.013.232.012.543-.088.85.648.314.756 1.07 2.616 1.164 2.805.095.189.158.41.032.662-.126.253-.189.41-.378.63-.189.221-.397.494-.567.663-.189.188-.386.393-.166.771.221.378.981 1.618 2.106 2.62 1.448 1.292 2.669 1.693 3.047 1.882.378.189.599.158.82-.095.22-.252.944-1.102 1.196-1.48.252-.378.504-.315.85-.189.347.126 2.203 1.04 2.581 1.228.378.19.63.284.724.441.095.158.095.915-.22 1.799Z" />
        </svg>
      </span>
    </a>
  );
};
