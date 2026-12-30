import React, { useState } from 'react';
import { ArrowUpRight, MoveHorizontal } from 'lucide-react';
import { assetUrl, CRAFT_PILLARS } from '../data/atelierData';
import { PictureImage } from './PictureImage';

interface CraftsmanshipSectionProps {
  onOpenModal: (mode: 'booking' | 'call' | 'custom' | 'swatches', prefill?: string) => void;
}

/**
 * Light-Base Architectural Craftsmanship Split with Interactive Horsehair Canvas Compare Slider.
 */
export const CraftsmanshipSection: React.FC<CraftsmanshipSectionProps> = ({ onOpenModal }) => {
  const [activeIdx, setActiveIdx] = useState(0);
  const [compareView, setCompareView] = useState(true);
  const [splitPct, setSplitPct] = useState(46);
  const current = CRAFT_PILLARS[activeIdx];

  return (
    <section
      id="craft"
      className="scroll-mt-24 py-20 sm:py-28 px-4 sm:px-8 bg-[#FAF8F3] border-b border-[#1A1714]/10"
    >
      <div className="mx-auto max-w-[1380px]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Macro Craftsmanship Stage + Aceternity-Inspired Split Compare */}
          <div className="lg:col-span-6">
            <div className="relative rounded-[2rem] bg-[#F3EFE6] border border-[#1A1714]/10 p-4 sm:p-5 shadow-[0_24px_60px_-24px_rgba(26,23,20,0.12)]">
              <div className="relative aspect-[3/3.4] rounded-[1.5rem] overflow-hidden bg-[#EAE3D5] select-none">
                {/* Base Layer: Real Hand-Felled Atelier Craft Photograph */}
                <PictureImage
                  src={assetUrl('images/craft-atelier.jpg')}
                  alt="Master tailor hands hand-felling an Italian wool lapel on a teak cutting table"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />

                {/* Compare Layer: Internal Horsehair Canvas Architecture */}
                {compareView && (
                  <>
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#FBF8F1] via-[#F3ECE0] to-[#EAE0CD] px-6 pt-16 pb-40 flex flex-col justify-between"
                      style={{ clipPath: `inset(0 ${100 - splitPct}% 0 0)` }}
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div className="max-w-[230px]">
                          <p className="font-sans-ui text-[9.5px] font-semibold uppercase tracking-[0.2em] text-[#9B7843]">
                            Internal Architecture
                          </p>
                          <h3 className="mt-1 font-serif-editorial text-[1.75rem] leading-[1.08] font-medium text-[#1A1714]">
                            Floating Horsehair Canvas
                          </h3>
                          <p className="mt-2 font-sans-ui text-[12px] leading-relaxed text-[#575048]">
                            Hand pad-stitched lapel roll &amp; suspended chest interlining — zero stiff
                            chemical glue.
                          </p>
                        </div>
                      </div>

                      {/* Tailored Canvas Blueprint Diagram */}
                      <div className="my-auto flex items-center justify-start pl-2">
                        <svg
                          viewBox="0 0 260 220"
                          className="w-full max-w-[245px] h-auto"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            d="M42 28 L98 14 L126 112 L154 14 L210 28 L234 198 H18 L42 28Z"
                            stroke="#1A1714"
                            strokeWidth="1.4"
                            strokeDasharray="5 4"
                          />
                          <path
                            d="M54 58 C92 84, 158 84, 200 58"
                            stroke="#9B7843"
                            strokeWidth="1.5"
                          />
                          <path
                            d="M48 86 C94 114, 162 114, 206 86"
                            stroke="#9B7843"
                            strokeWidth="1.5"
                          />
                          <path
                            d="M50 116 C96 142, 160 142, 204 116"
                            stroke="#9B7843"
                            strokeWidth="1.2"
                            strokeOpacity="0.65"
                          />
                          <path
                            d="M98 14 L126 112 L74 88 Z"
                            fill="#9B7843"
                            fillOpacity="0.14"
                            stroke="#1A1714"
                            strokeWidth="1.4"
                          />
                          <path
                            d="M154 14 L126 112 L178 88 Z"
                            fill="#9B7843"
                            fillOpacity="0.14"
                            stroke="#1A1714"
                            strokeWidth="1.4"
                          />
                          <text
                            x="18"
                            y="214"
                            fill="#575048"
                            fontSize="9"
                            fontFamily="sans-serif"
                            letterSpacing="1.5"
                          >
                            340+ HAND PAD STITCHES PER LAPEL
                          </text>
                        </svg>
                      </div>
                    </div>

                    {/* Vertical Gold Split Divider + Grabber */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute top-0 bottom-0 z-10 w-[2px] bg-[#9B7843]"
                      style={{ left: `${splitPct}%` }}
                    >
                      <div className="absolute top-[36%] -translate-x-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-[#FAF8F3] border-2 border-[#9B7843] shadow-lg flex items-center justify-center text-[#1A1714]">
                        <MoveHorizontal className="w-4 h-4 text-[#9B7843]" />
                      </div>
                    </div>

                    <input
                      type="range"
                      min={12}
                      max={88}
                      value={splitPct}
                      onChange={(e) => setSplitPct(Number(e.target.value))}
                      aria-label="Drag to compare internal floating horsehair canvas anatomy and hand-felled cloth"
                      className="absolute inset-x-0 top-14 bottom-40 z-10 w-full opacity-0 cursor-ew-resize"
                    />
                  </>
                )}

                {/* Top View Toggle Pill */}
                <div className="absolute top-3.5 left-3.5 right-3.5 z-20 flex items-center justify-between gap-2 pointer-events-none">
                  <div className="pointer-events-auto inline-flex items-center rounded-full bg-[#FAF8F3]/94 backdrop-blur-md border border-[#1A1714]/12 p-1 shadow-sm">
                    <button
                      type="button"
                      onClick={() => setCompareView(true)}
                      className={`rounded-full px-3 py-1 font-sans-ui text-[9.5px] font-semibold uppercase tracking-[0.14em] transition-colors cursor-pointer ${
                        compareView
                          ? 'bg-[#1A1714] text-[#FAF8F3]'
                          : 'text-[#575048] hover:text-[#1A1714]'
                      }`}
                    >
                      Split Anatomy
                    </button>
                    <button
                      type="button"
                      onClick={() => setCompareView(false)}
                      className={`rounded-full px-3 py-1 font-sans-ui text-[9.5px] font-semibold uppercase tracking-[0.14em] transition-colors cursor-pointer ${
                        !compareView
                          ? 'bg-[#1A1714] text-[#FAF8F3]'
                          : 'text-[#575048] hover:text-[#1A1714]'
                      }`}
                    >
                      Full Photo
                    </button>
                  </div>

                  {compareView && (
                    <span className="hidden sm:inline-flex items-center rounded-full bg-[#FAF8F3]/92 backdrop-blur-md border border-[#1A1714]/10 px-3 py-1 font-sans-ui text-[9.5px] font-semibold uppercase tracking-[0.14em] text-[#575048]">
                      Drag Divider ↔
                    </span>
                  )}
                </div>

                {/* Floating Architectural Telemetry Pill */}
                <div className="pointer-events-auto absolute bottom-4 left-4 right-4 z-20 rounded-2xl bg-[#FAF8F3]/96 backdrop-blur-md border border-[#1A1714]/12 p-4 sm:p-5 shadow-md">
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
