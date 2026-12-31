import React from 'react';
import { ArrowDown, ArrowUpRight, Calendar, Compass, PhoneCall, Scissors, Star } from 'lucide-react';
import { assetUrl, SHOP_INFO } from '../data/atelierData';
import { PictureImage } from './PictureImage';
import { NumberTicker } from './ui/LuxuryPrimitives';

interface HeroSectionProps {
  onOpenModal: (mode: 'booking' | 'call' | 'custom' | 'swatches', prefill?: string) => void;
  onNavigate?: (href: string) => void;
}

const ATELIER_DOORWAYS = [
  { num: '01', label: 'Occasions', href: '#occasions' },
  { num: '02', label: 'Suit Studio', href: '#configurator' },
  { num: '03', label: '12× Cloth Lab', href: '#fabrics' },
  { num: '04', label: '6-Step Craft', href: '#process' },
];

/**
 * Architectural Bespoke Atelier Hero:
 * Unified seamlessly with the rounded parchment frames, warm-sandstone featured surfaces,
 * sunlit lifestyle photography, hairline typography rules, and embossed watermark DNA
 * shared across the entire Mark Man Tailors experience.
 */
export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenModal, onNavigate }) => {
  const scrollToHref = (href: string) => {
    if (onNavigate) {
      onNavigate(href);
      return;
    }
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  return (
    <section
      id="top"
      className="relative lg:min-h-[calc(100svh-56px)] flex items-center pt-24 pb-8 sm:pb-10 lg:pt-20 lg:pb-4 overflow-hidden bg-gradient-to-b from-[#FAF8F3] via-[#F6F1E8] to-[#FAF8F3] linen-grain"
    >
      {/* Subtle Ambient Sunlit Plaster Depth Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute -top-24 right-[10%] w-[560px] h-[560px] rounded-full bg-[#EADBC2]/35 blur-3xl" />
        <div className="absolute bottom-0 left-[6%] w-[420px] h-[420px] rounded-full bg-[#EFE7D8]/50 blur-3xl" />
      </div>

      <div className="relative z-10 w-full mx-auto max-w-[1380px] px-4 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-8 xl:gap-10 items-center">
          {/* Left Column: High-Contrast Atelier Narrative, Booking & Direct Call Funnel */}
          <div className="lg:col-span-5 relative z-20">
            {/* Kanpur Bespoke Heritage Line */}
            <div className="inline-flex items-center gap-3 mb-5">
              <span className="h-[1px] w-7 sm:w-8 bg-[#9B7843]" aria-hidden="true" />
              <span className="font-sans-ui text-[9.5px] sm:text-[10.5px] font-semibold uppercase tracking-[0.2em] text-[#7B7368]">
                Gumti No. 5, Kanpur ·{' '}
                <strong className="font-semibold text-[#1A1714]">
                  Master Cutter {SHOP_INFO.owner}
                </strong>
              </span>
            </div>

            {/* Sculpted 3-Line Editorial Display Headline */}
            <h1 className="hero-fade-up font-serif-editorial text-[2.85rem] sm:text-[3.75rem] lg:text-[3.5rem] xl:text-[4.05rem] 2xl:text-[4.3rem] font-normal leading-[0.95] tracking-[-0.028em] text-[#1A1714]">
              <span className="sm:whitespace-nowrap">
                Cut for the <span className="italic font-light text-[#9B7843]">moment.</span>
              </span>
              <br />
              Stitched to{' '}
              <span className="italic font-light">outlast</span>
              <br />
              the memory.
            </h1>

            <p className="mt-4 sm:mt-5 max-w-[445px] font-sans-ui text-[14px] sm:text-[15px] leading-[1.68] text-[#575048]">
              Drafted from{' '}
              <strong className="font-medium text-[#1A1714]">30+ posture measurements</strong> over
              floating horsehair canvas and 45+ European, British &amp; Japanese mill bolts—backed
              by our{' '}
              <strong className="font-medium text-[#1A1714]">1-year fit guarantee</strong>.
            </p>

            {/* Primary Conversion Pair + Smooth Portfolio Anchor */}
            <div className="mt-6 flex flex-wrap items-center gap-2.5 sm:gap-3">
              <button
                type="button"
                onClick={() => onOpenModal('booking')}
                className="inline-flex items-center gap-2 rounded-full bg-[#1A1714] px-5 sm:px-6 py-3 sm:py-3.5 font-sans-ui text-[10.5px] sm:text-[11px] font-semibold uppercase tracking-[0.15em] text-[#FAF8F3] hover:bg-[#9B7843] transition-colors duration-250 cursor-pointer shadow-[0_14px_30px_-10px_rgba(26,23,20,0.3)] whitespace-nowrap"
              >
                <Calendar className="w-3.5 h-3.5 text-[#C4A26B] shrink-0" />
                <span>Book Private Fitting</span>
                <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
              </button>

              <button
                type="button"
                onClick={() => onOpenModal('call')}
                className="inline-flex items-center gap-2 rounded-full border border-[#9B7843]/50 bg-[#FAF8F3]/95 px-4 sm:px-5 py-3 sm:py-3.5 font-sans-ui text-[10.5px] sm:text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1A1714] hover:border-[#1A1714] transition-colors duration-250 cursor-pointer whitespace-nowrap"
              >
                <PhoneCall className="w-3.5 h-3.5 text-[#9B7843] shrink-0" />
                <span>Book a Call</span>
              </button>
            </div>

            <div className="mt-4">
              <button
                type="button"
                onClick={() => scrollToHref('#occasions')}
                className="group inline-flex items-center gap-1.5 font-sans-ui text-[10px] font-semibold uppercase tracking-[0.16em] text-[#575048] hover:text-[#1A1714] transition-colors cursor-pointer"
              >
                <span className="border-b border-[#1A1714]/25 pb-0.5 group-hover:border-[#9B7843]">
                  Scroll Portfolio &amp; Suit Studio
                </span>
                <ArrowDown className="w-3.5 h-3.5 text-[#9B7843]" />
              </button>
            </div>

            {/* Aligned Single-Row Lining-Figure Proof Bar */}
            <div className="mt-7 pt-5 border-t border-[#1A1714]/12 grid grid-cols-4 gap-x-2.5 sm:gap-x-4 max-w-[490px]">
              <div>
                <p
                  className="font-serif-editorial text-[1.55rem] sm:text-[1.95rem] font-medium leading-none text-[#1A1714]"
                  style={{ fontFeatureSettings: '"lnum" 1, "tnum" 1' }}
                >
                  <NumberTicker value={25} suffix="+" />
                </p>
                <p className="mt-1.5 font-sans-ui text-[7.5px] sm:text-[9px] font-semibold uppercase tracking-[0.11em] sm:tracking-[0.13em] text-[#7B7368] whitespace-nowrap">
                  Years Cutting
                </p>
              </div>
              <div>
                <p
                  className="font-serif-editorial text-[1.55rem] sm:text-[1.95rem] font-medium leading-none text-[#1A1714]"
                  style={{ fontFeatureSettings: '"lnum" 1, "tnum" 1' }}
                >
                  <NumberTicker value={18} suffix="k+" />
                </p>
                <p className="mt-1.5 font-sans-ui text-[7.5px] sm:text-[9px] font-semibold uppercase tracking-[0.11em] sm:tracking-[0.13em] text-[#7B7368] whitespace-nowrap">
                  Bespoke Pieces
                </p>
              </div>
              <div>
                <p
                  className="font-serif-editorial text-[1.55rem] sm:text-[1.95rem] font-medium leading-none text-[#1A1714]"
                  style={{ fontFeatureSettings: '"lnum" 1, "tnum" 1' }}
                >
                  <NumberTicker value={12} />
                </p>
                <p className="mt-1.5 font-sans-ui text-[7.5px] sm:text-[9px] font-semibold uppercase tracking-[0.11em] sm:tracking-[0.13em] text-[#7B7368] whitespace-nowrap">
                  Imported Mills
                </p>
              </div>
              <div>
                <p
                  className="font-serif-editorial text-[1.55rem] sm:text-[1.95rem] font-medium leading-none text-[#1A1714] inline-flex items-center gap-1"
                  style={{ fontFeatureSettings: '"lnum" 1, "tnum" 1' }}
                >
                  <NumberTicker value={4.9} decimals={1} />{' '}
                  <Star className="w-3.5 h-3.5 fill-[#9B7843] text-[#9B7843]" />
                </p>
                <p className="mt-1.5 font-sans-ui text-[7.5px] sm:text-[9px] font-semibold uppercase tracking-[0.11em] sm:tracking-[0.13em] text-[#7B7368] whitespace-nowrap">
                  Client Rating
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Asymmetric Bespoke Atelier Triptych (Echoes site's parchment matte gallery) */}
          <div className="lg:col-span-7 relative z-20 lg:h-[calc(100svh-162px)] lg:min-h-[540px] lg:max-h-[660px]">
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-3.5 sm:gap-4 h-full">
              {/* Primary Tall Lookbook Frame — Sunlit Royal Navy Bandhgala */}
              <div className="sm:col-span-7 h-full min-h-0 rounded-[2rem] bg-[#F3EFE6] border border-[#1A1714]/10 p-2.5 sm:p-3 shadow-[0_24px_60px_-24px_rgba(26,23,20,0.12)] flex flex-col">
                <div className="relative flex-1 min-h-0 aspect-[3/3.6] sm:aspect-auto rounded-[1.5rem] overflow-hidden bg-[#EAE3D5]">
                  <PictureImage
                    src={assetUrl('images/hero-bandhgala.jpg')}
                    alt="Gentleman standing in warm atelier sunlight wearing a bespoke midnight navy royal bandhgala crafted by Mark Man Tailors"
                    fetchPriority="high"
                    decoding="async"
                    className="w-full h-full object-cover object-top"
                  />

                  {/* Top Frosted Editorial Tag */}
                  <div className="absolute top-3.5 left-3.5 z-10">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FAF8F3]/92 backdrop-blur-md border border-[#1A1714]/10 px-3 py-1 font-sans-ui text-[9px] font-semibold uppercase tracking-[0.18em] text-[#1A1714]">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#9B7843]" />
                      House Signature
                    </span>
                  </div>

                  {/* Bottom Frosted Portfolio Caption Bar */}
                  <div className="absolute inset-x-3 bottom-3 z-10 rounded-2xl bg-[#FAF8F3]/94 backdrop-blur-md border border-[#1A1714]/12 p-3.5 sm:p-4 flex items-end justify-between gap-2.5">
                    <div className="min-w-0">
                      <p className="font-sans-ui text-[8.5px] sm:text-[9px] font-semibold uppercase tracking-[0.16em] text-[#9B7843] whitespace-nowrap">
                        Huddersfield Worsted
                      </p>
                      <h2 className="mt-0.5 font-serif-editorial text-[1.15rem] xl:text-[1.35rem] font-medium leading-tight text-[#1A1714] whitespace-nowrap">
                        Midnight Bandhgala
                      </h2>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        onOpenModal(
                          'custom',
                          'Interested in commissioning the Midnight Bandhgala featured in the atelier lookbook.'
                        )
                      }
                      className="shrink-0 inline-flex items-center gap-1 font-sans-ui text-[9.5px] sm:text-[10px] font-semibold uppercase tracking-[0.14em] text-[#1A1714] hover:text-[#9B7843] transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <span className="border-b border-[#1A1714]/30 pb-0.5">Book Cut</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-[#9B7843]" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Companion Vertical Stack — Tailored Suit Study + Champagne Atelier Explorer Card */}
              <div className="sm:col-span-5 h-full min-h-0 flex flex-col gap-3.5 sm:gap-4">
                {/* Top Companion Portrait Frame — Warm Sunlit Double-Breasted Worsted + Blurred Studio Backdrop */}
                <div className="flex-1 min-h-0 rounded-[1.85rem] bg-[#F3EFE6] border border-[#1A1714]/10 p-2 sm:p-2.5 shadow-[0_20px_50px_-24px_rgba(26,23,20,0.1)] flex flex-col">
                  <div className="relative flex-1 min-h-[260px] sm:min-h-0 aspect-[4/3.8] sm:aspect-auto rounded-[1.35rem] overflow-hidden bg-gradient-to-br from-[#EDE4D3] via-[#F5EFE4] to-[#E2D6C1]">
                    {/* Soft Diagonal Window Light Accent Behind Suit Cutout */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0"
                      style={{
                        background:
                          'linear-gradient(125deg, rgba(255,253,248,0.68) 12%, rgba(255,253,248,0) 62%), radial-gradient(circle at 60% 35%, rgba(255,255,255,0.65), transparent 68%)',
                      }}
                    />

                    {/* Softly Blurred Architectural "MARK MAN / TAILORS" Studio Wall Behind Subject */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 top-6 z-[5] flex flex-col items-center select-none"
                    >
                      <span className="font-serif-editorial font-light tracking-[-0.02em] text-[2.35rem] sm:text-[2.1rem] xl:text-[2.55rem] leading-[0.85] text-[#1A1714]/[0.11] blur-[1.1px] whitespace-nowrap">
                        MARK MAN
                      </span>
                      <span className="mt-1 font-serif-editorial italic font-light tracking-[0.26em] text-[1.15rem] sm:text-[1rem] xl:text-[1.25rem] leading-none text-[#9B7843]/[0.24] blur-[0.9px] whitespace-nowrap">
                        TAILORS
                      </span>
                    </div>

                    <PictureImage
                      src={assetUrl('images/hero-model-cutout.png')}
                      alt="Model wearing a bespoke double-breasted charcoal Biella Super 150s wool suit crafted by Mark Man Tailors"
                      fetchPriority="high"
                      decoding="async"
                      className="relative z-10 w-full h-full object-contain object-bottom pt-6"
                    />

                    <div className="absolute top-3 left-3 z-20">
                      <span className="inline-flex items-center rounded-full bg-[#FAF8F3]/92 backdrop-blur-md border border-[#1A1714]/10 px-2.5 py-1 font-sans-ui text-[8.5px] font-semibold uppercase tracking-[0.16em] text-[#1A1714]">
                        Biella Super 150s
                      </span>
                    </div>

                    <div className="absolute inset-x-2.5 bottom-2.5 z-20 rounded-xl bg-[#FAF8F3]/92 backdrop-blur-md border border-[#1A1714]/12 px-3 py-2 flex items-center justify-between gap-2">
                      <span className="font-serif-editorial text-[1.02rem] xl:text-[1.12rem] font-medium text-[#1A1714] leading-tight whitespace-nowrap">
                        Double-Breasted
                      </span>
                      <button
                        type="button"
                        onClick={() => scrollToHref('#configurator')}
                        className="shrink-0 inline-flex items-center gap-1 font-sans-ui text-[9px] font-semibold uppercase tracking-[0.14em] text-[#9B7843] hover:text-[#1A1714] transition-colors cursor-pointer whitespace-nowrap"
                      >
                        <span>3D Studio</span>
                        <ArrowUpRight className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Bottom Champagne-Sand Featured Card — Matches Swatch Desk & Client-Demanded Card Style */}
                <div className="shrink-0 rounded-[1.85rem] bg-gradient-to-br from-[#FBF7EE] to-[#EFE5D1] border border-[#9B7843]/45 p-3.5 sm:p-4 xl:p-5 shadow-[0_20px_50px_-24px_rgba(155,120,67,0.22)]">
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <div className="flex items-center gap-2">
                      <span className="w-7 h-7 rounded-full bg-[#9B7843] text-[#FAF8F3] flex items-center justify-center shrink-0">
                        <Compass className="w-3.5 h-3.5" />
                      </span>
                      <span className="font-sans-ui text-[9.5px] font-semibold uppercase tracking-[0.18em] text-[#9B7843]">
                        Inside The Atelier
                      </span>
                    </div>
                    <Scissors className="w-3.5 h-3.5 text-[#9B7843]/75" aria-hidden="true" />
                  </div>

                  <p className="font-serif-editorial text-[1.12rem] xl:text-[1.22rem] leading-snug text-[#1A1714]">
                    Explore silhouettes, configure shades &amp; inspect 12× cloth weaves below.
                  </p>

                  {/* Static Direct-Scroll Interactive Doorway Grid */}
                  <div className="mt-3 grid grid-cols-2 gap-1.5">
                    {ATELIER_DOORWAYS.map((item) => (
                      <button
                        key={item.href}
                        type="button"
                        onClick={() => scrollToHref(item.href)}
                        className="flex items-center justify-between gap-1 rounded-xl bg-[#FAF8F3]/85 border border-[#1A1714]/10 px-2.5 py-1.5 text-left hover:border-[#9B7843] transition-colors cursor-pointer"
                      >
                        <span className="flex items-baseline gap-1 min-w-0">
                          <span className="font-serif-editorial italic text-[11px] text-[#9B7843] shrink-0">
                            {item.num}
                          </span>
                          <span className="font-sans-ui text-[9px] xl:text-[9.5px] font-semibold text-[#1A1714] whitespace-nowrap">
                            {item.label}
                          </span>
                        </span>
                        <ArrowDown className="w-2.5 h-2.5 text-[#9B7843] shrink-0" />
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
