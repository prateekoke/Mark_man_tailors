import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { assetUrl, CRAFT_PILLARS } from '../data/atelierData';
import { PictureImage } from './PictureImage';

interface CraftsmanshipSectionProps {
  onOpenModal: (mode: 'booking' | 'call' | 'custom' | 'swatches', prefill?: string) => void;
}

/**
 * Light-Base Architectural Craftsmanship Split (Replaces the PDF's heavy black block).
 * Inspired by vonder.ai Section 11: vertical hairline gutter, 2px active indicator bar,
 * and smooth interactive pillar switching.
 */
export const CraftsmanshipSection: React.FC<CraftsmanshipSectionProps> = ({ onOpenModal }) => {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = CRAFT_PILLARS[activeIdx];

  return (
    <section
      id="craft"
      className="scroll-mt-24 py-20 sm:py-28 px-4 sm:px-8 bg-[#FAF8F3] border-b border-[#1A1714]/10"
    >
      <div className="mx-auto max-w-[1380px]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Macro Craftsmanship Stage */}
          <div className="lg:col-span-6">
            <div className="relative rounded-[2rem] bg-[#F3EFE6] border border-[#1A1714]/10 p-4 sm:p-5 shadow-[0_24px_60px_-24px_rgba(26,23,20,0.12)]">
              <div className="relative aspect-[3/3.4] rounded-[1.5rem] overflow-hidden bg-[#EAE3D5]">
                <PictureImage
                  src={assetUrl('images/craft-atelier.jpg')}
                  alt="Master tailor hands hand-felling an Italian wool lapel on a teak cutting table"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
                {/* Floating Architectural Telemetry Pill */}
                <div className="absolute bottom-4 left-4 right-4 rounded-2xl bg-[#FAF8F3]/94 backdrop-blur-md border border-[#1A1714]/12 p-4 sm:p-5">
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-sans-ui text-[10px] font-semibold uppercase tracking-[0.2em] text-[#9B7843]">
                      Pillar {current.num} · Live Inspection
                    </span>
                    <span className="font-sans-ui text-[10px] font-semibold uppercase tracking-[0.14em] text-[#7B7368]">
                      1,100+ Hand Stitches / Jacket
                    </span>
                  </div>
                  <p className="mt-1.5 font-serif-editorial text-[1.45rem] font-medium text-[#1A1714]">
                    {current.telemetry}
                  </p>
                  <p className="mt-1 font-sans-ui text-[12.5px] leading-relaxed text-[#575048]">
                    {current.detail}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Vonder-Inspired Hairline Accordion */}
          <div className="lg:col-span-6 lg:pl-6 lg:border-l lg:border-[#1A1714]/12">
            <p className="font-sans-ui text-[10.5px] font-semibold uppercase tracking-[0.22em] text-[#9B7843] mb-3">
              Under the Needle · Durability & Structure
            </p>
            <h2 className="font-serif-editorial text-[2.55rem] sm:text-[3.4rem] leading-[1.04] tracking-[-0.02em] text-[#1A1714]">
              Durability you can{' '}
              <span className="italic font-light text-[#9B7843]">see on the seam.</span>
            </h2>
            <p className="mt-4 font-sans-ui text-[15px] leading-relaxed text-[#575048]">
              A single Mark Man jacket carries over 1,100 hand stitches—most invisible from the
              outside, yet responsible for why the chest rolls naturally and holds its poise for
              years.
            </p>

            <div className="mt-8 divide-y divide-[#1A1714]/12 border-y border-[#1A1714]/12">
              {CRAFT_PILLARS.map((pillar, idx) => {
                const isActive = idx === activeIdx;
                return (
                  <button
                    key={pillar.num}
                    type="button"
                    onClick={() => setActiveIdx(idx)}
                    className="group relative w-full text-left py-5 pl-5 pr-2 transition-colors cursor-pointer"
                  >
                    {/* Crisp 2px Antique Gold Vertical Indicator Bar (Vonder Section 11 signature) */}
                    <span
                      aria-hidden="true"
                      className={`absolute left-0 top-4 bottom-4 w-[2.5px] rounded-full transition-all duration-300 ${
                        isActive ? 'bg-[#9B7843] opacity-100' : 'bg-[#1A1714]/15 opacity-40 group-hover:opacity-80'
                      }`}
                    />
                    <div className="flex items-baseline justify-between gap-4">
                      <div className="flex items-baseline gap-3.5">
                        <span
                          className={`font-sans-ui text-[11px] font-semibold tracking-[0.16em] ${
                            isActive ? 'text-[#9B7843]' : 'text-[#7B7368]'
                          }`}
                        >
                          {pillar.num}
                        </span>
                        <h3
                          className={`font-serif-editorial text-[1.55rem] sm:text-[1.75rem] transition-colors ${
                            isActive ? 'text-[#1A1714] font-medium' : 'text-[#7B7368] group-hover:text-[#1A1714]'
                          }`}
                        >
                          {pillar.title}
                        </h3>
                      </div>
                      <span className="font-sans-ui text-[10px] uppercase tracking-[0.16em] text-[#9B7843] shrink-0">
                        {isActive ? 'Active' : 'Inspect +'}
                      </span>
                    </div>

                    <div
                      className={`overflow-hidden transition-all duration-300 ${
                        isActive ? 'max-h-36 opacity-100 mt-2.5' : 'max-h-0 opacity-0'
                      }`}
                    >
                      <p className="font-sans-ui text-[13.5px] leading-relaxed text-[#575048] pl-8">
                        {pillar.summary}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="mt-7 flex items-center gap-4">
              <button
                type="button"
                onClick={() => onOpenModal('booking')}
                className="inline-flex items-center gap-2 font-sans-ui text-[11px] font-semibold uppercase tracking-[0.16em] text-[#1A1714] hover:text-[#9B7843] transition-colors cursor-pointer"
              >
                <span className="border-b border-[#1A1714]/35 pb-0.5">
                  Experience our canvas build in person
                </span>
                <ArrowUpRight className="w-4 h-4 text-[#9B7843]" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
