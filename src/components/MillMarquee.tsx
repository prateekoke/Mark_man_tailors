import React from 'react';
import { IMPORTED_MILLS } from '../data/atelierData';

export const MillMarquee: React.FC = () => {
  const repeated = [...IMPORTED_MILLS, ...IMPORTED_MILLS];

  return (
    <section
      aria-label="Imported Cloth Mills"
      className="relative border-y border-[#1A1714]/10 bg-[#F3EFE6]/85 py-3.5 overflow-hidden select-none"
    >
      {/* Left & Right Luminous Edge Fade Masks */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-28 z-10 bg-gradient-to-r from-[#F3EFE6] to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-28 z-10 bg-gradient-to-l from-[#F3EFE6] to-transparent"
      />

      <div className="animate-marquee items-center">
        {repeated.map((mill, idx) => (
          <div key={`${mill.city}-${idx}`} className="inline-flex items-center gap-6 px-6">
            <div className="flex items-baseline gap-2.5">
              <span className="font-serif-editorial italic text-[17px] text-[#1A1714]">
                {mill.city}, {mill.country}
              </span>
              <span className="font-sans-ui text-[10px] uppercase tracking-[0.16em] text-[#7B7368]">
                {mill.specialty}
              </span>
            </div>
            <span className="w-1 h-1 rounded-full bg-[#9B7843]" aria-hidden="true" />
          </div>
        ))}
      </div>
    </section>
  );
};
