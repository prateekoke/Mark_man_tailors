import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ArrowUpRight, Clock, Layers } from 'lucide-react';
import { OCCASIONS, OccasionItem } from '../data/atelierData';
import { PictureImage } from './PictureImage';

interface OccasionShowcaseProps {
  onCommissionLook: (item: OccasionItem) => void;
}

const FILTERS = [
  'All',
  'Daily & Office',
  'Wedding',
  'Party',
  'Farewell',
  'Festive & Ritual',
] as const;

export const OccasionShowcase: React.FC<OccasionShowcaseProps> = ({ onCommissionLook }) => {
  const [selectedFilter, setSelectedFilter] = useState<(typeof FILTERS)[number]>('All');
  const railRef = useRef<HTMLDivElement | null>(null);
  const btnRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const [pillRect, setPillRect] = useState<{
    left: number;
    top: number;
    width: number;
    height: number;
    ready: boolean;
  }>({ left: 0, top: 0, width: 0, height: 0, ready: false });

  const syncIndicator = useCallback(() => {
    const activeBtn = btnRefs.current[selectedFilter];
    if (!activeBtn) return;
    setPillRect({
      left: activeBtn.offsetLeft,
      top: activeBtn.offsetTop,
      width: activeBtn.offsetWidth,
      height: activeBtn.offsetHeight,
      ready: true,
    });
  }, [selectedFilter]);

  useLayoutEffect(() => {
    syncIndicator();
  }, [syncIndicator]);

  useEffect(() => {
    window.addEventListener('resize', syncIndicator, { passive: true });
    return () => window.removeEventListener('resize', syncIndicator);
  }, [syncIndicator]);

  const filtered =
    selectedFilter === 'All'
      ? OCCASIONS
      : OCCASIONS.filter((item) => item.category === selectedFilter);

  return (
    <section id="occasions" className="scroll-mt-24 py-20 sm:py-28 px-4 sm:px-8 bg-[#FAF8F3]">
      <div className="mx-auto max-w-[1380px]">
        {/* Architectural Header */}
        <div className="flex flex-col xl:flex-row xl:items-end justify-between gap-6 pb-10 border-b border-[#1A1714]/12">
          <div className="max-w-[540px]">
            <p className="font-sans-ui text-[10.5px] font-semibold uppercase tracking-[0.22em] text-[#9B7843] mb-3">
              The Portfolio · Occasions & Silhouettes
            </p>
            <h2 className="font-serif-editorial text-[2.6rem] sm:text-[3.5rem] leading-[1.03] tracking-[-0.02em] text-[#1A1714]">
              Made for every occasion you{' '}
              <span className="italic font-light text-[#9B7843]">will remember.</span>
            </h2>
            <p className="mt-4 font-sans-ui text-[15px] leading-relaxed text-[#575048]">
              Every silhouette below is drafted and stitched in-house. Hover any garment to inspect
              its mill cloth, timeline, and bespoke construction notes.
            </p>
          </div>

          {/* Interactive Category Pills with Smooth Gliding Pill Indicator */}
          <div
            ref={railRef}
            role="tablist"
            aria-label="Filter garments by occasion"
            className="relative inline-flex flex-wrap gap-1 rounded-2xl xl:rounded-full bg-[#F3EFE6] border border-[#1A1714]/10 p-1.5"
          >
            {pillRect.ready && (
              <span
                aria-hidden="true"
                className="pointer-events-none absolute rounded-full bg-[#1A1714] shadow-sm transition-all duration-350 ease-[cubic-bezier(0.22,1,0.36,1)]"
                style={{
                  left: 0,
                  top: 0,
                  width: `${pillRect.width}px`,
                  height: `${pillRect.height}px`,
                  transform: `translate3d(${pillRect.left}px, ${pillRect.top}px, 0)`,
                }}
              />
            )}

            {FILTERS.map((filter) => {
              const active = selectedFilter === filter;
              return (
                <button
                  key={filter}
                  ref={(el) => {
                    btnRefs.current[filter] = el;
                  }}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => setSelectedFilter(filter)}
                  className={`relative z-10 rounded-full px-3.5 py-2 font-sans-ui text-[10.5px] font-semibold uppercase tracking-[0.11em] whitespace-nowrap transition-colors duration-200 cursor-pointer ${
                    active ? 'text-[#FAF8F3]' : 'text-[#575048] hover:text-[#1A1714]'
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </div>

        {/* 3-Column Vonder-Inspired Editorial Cards */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filtered.map((item) => (
            <article
              key={item.id}
              className="group flex flex-col rounded-[1.75rem] bg-[#F3EFE6]/75 border border-[#1A1714]/10 p-3.5 transition-all duration-300 hover:bg-[#FAF8F3] hover:border-[#9B7843]/50 hover:shadow-[0_24px_60px_-20px_rgba(26,23,20,0.16)]"
            >
              {/* Image Canvas */}
              <div className="relative aspect-[3/3.65] w-full rounded-[1.35rem] overflow-hidden bg-[#EAE3D5]">
                <PictureImage
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />

                {/* Top Floating Category Pill */}
                <div className="absolute top-3.5 left-3.5">
                  <span className="inline-flex items-center rounded-full bg-[#FAF8F3]/92 backdrop-blur-md border border-[#1A1714]/10 px-3 py-1 font-sans-ui text-[9.5px] font-semibold uppercase tracking-[0.18em] text-[#1A1714]">
                    {item.eyebrow}
                  </span>
                </div>

                {/* Hover Construction Reveal Overlay (Luminous Frosted Ivory, never dark base) */}
                <div className="pointer-events-none absolute inset-x-3 bottom-3 translate-y-3 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-350 ease-out">
                  <div className="rounded-xl bg-[#FAF8F3]/95 backdrop-blur-md border border-[#1A1714]/12 p-3.5 shadow-lg">
                    <p className="font-sans-ui text-[10px] font-semibold uppercase tracking-[0.16em] text-[#9B7843]">
                      {item.mill} · {item.cloth}
                    </p>
                    <p className="mt-1 font-sans-ui text-[12px] leading-snug text-[#1A1714]">
                      {item.detailNote}
                    </p>
                  </div>
                </div>
              </div>

              {/* Card Body */}
              <div className="flex-1 flex flex-col justify-between px-2.5 pt-5 pb-2">
                <div>
                  <h3 className="font-serif-editorial text-[1.65rem] font-medium leading-[1.15] text-[#1A1714]">
                    {item.title}
                  </h3>
                  <p className="mt-2 font-sans-ui text-[13.5px] leading-relaxed text-[#575048]">
                    {item.subtitle}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-[#1A1714]/10 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-3 text-[11px] font-sans-ui font-medium text-[#575048]">
                    <span className="inline-flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-[#9B7843]" />
                      {item.turnaround}
                    </span>
                    <span className="text-[#1A1714]/25">·</span>
                    <span className="inline-flex items-center gap-1">
                      <Layers className="w-3.5 h-3.5 text-[#9B7843]" />
                      {item.fittings}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => onCommissionLook(item)}
                    className="inline-flex items-center gap-1 font-sans-ui text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#1A1714] hover:text-[#9B7843] transition-colors cursor-pointer"
                  >
                    <span className="border-b border-[#1A1714]/30 pb-0.5">Commission</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
