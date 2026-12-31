import React from 'react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { assetUrl, SHOP_INFO } from '../data/atelierData';
import { PictureImage } from './PictureImage';

interface HeroSectionProps {
  onOpenModal: (mode: 'booking' | 'call' | 'custom' | 'swatches', prefill?: string) => void;
  onNavigate?: (href: string) => void;
}

/**
 * Pure Luxury Brand Flagship Hero:
 * Built on calm editorial authority, generous alabaster whitespace, classical archway architecture,
 * and poetic restraint—showcasing the stature of Mark Man Tailors without catalog grids,
 * feature menus, or hard-sell counters.
 */
export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenModal, onNavigate }) => {
  const scrollToBrandStory = () => {
    if (onNavigate) {
      onNavigate('#occasions');
      return;
    }
    const el = document.querySelector('#occasions');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  return (
    <section
      id="top"
      className="relative lg:min-h-[calc(100svh-56px)] flex items-center pt-24 pb-8 sm:pb-10 lg:pt-20 lg:pb-4 overflow-hidden bg-gradient-to-b from-[#FAF8F3] via-[#F6F1E8] to-[#FAF8F3] linen-grain"
    >
      {/* Subtle Ambient Sunlit Plaster Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute -top-24 right-[10%] w-[560px] h-[560px] rounded-full bg-[#EADBC2]/35 blur-3xl" />
        <div className="absolute bottom-0 left-[6%] w-[440px] h-[440px] rounded-full bg-[#EFE7D8]/50 blur-3xl" />
      </div>

      <div className="relative z-10 w-full mx-auto max-w-[1380px] px-4 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 xl:gap-14 items-center">
          {/* Left Column: Quiet Brand Statement, Poise & Single Dignified Invitation */}
          <div className="lg:col-span-6 relative z-20 lg:pr-4">
            {/* Minimal Kanpur House Provenance Line */}
            <div className="inline-flex items-center gap-3 mb-7 sm:mb-8">
              <span className="h-[1px] w-8 sm:w-10 bg-[#9B7843]" aria-hidden="true" />
              <span className="font-sans-ui text-[10px] sm:text-[10.5px] font-semibold uppercase tracking-[0.24em] text-[#7B7368]">
                Bespoke Atelier ·{' '}
                <strong className="font-semibold text-[#1A1714]">Kanpur</strong>
              </span>
            </div>

            {/* Monumental Brand Display Typography */}
            <h1 className="hero-fade-up font-serif-editorial text-[3.1rem] sm:text-[4.3rem] lg:text-[4.35rem] xl:text-[5.05rem] 2xl:text-[5.45rem] font-normal leading-[0.94] tracking-[-0.028em] text-[#1A1714]">
              <span className="sm:whitespace-nowrap">
                Cut for the <span className="italic font-light text-[#9B7843]">moment.</span>
              </span>
              <br />
              Stitched to{' '}
              <span className="italic font-light">outlast</span>
              <br />
              the memory.
            </h1>

            {/* Calm Poetic House Philosophy (Zero hard sell) */}
            <p className="mt-6 sm:mt-7 max-w-[475px] font-sans-ui text-[15px] sm:text-[16px] leading-[1.78] text-[#575048]">
              Imported European, British, and Japanese cloth, tailored by hand in Gumti No. 5
              around your natural posture—with quiet authority meant to be felt, not announced.
            </p>

            {/* Restrained Primary Brand Invitation + Smooth Scroll Anchor */}
            <div className="mt-8 sm:mt-10 flex flex-wrap items-center gap-5 sm:gap-7">
              <button
                type="button"
                onClick={() => onOpenModal('booking')}
                className="inline-flex items-center gap-2.5 rounded-full bg-[#1A1714] px-7 py-3.5 font-sans-ui text-[11px] font-semibold uppercase tracking-[0.16em] text-[#FAF8F3] hover:bg-[#9B7843] transition-colors duration-250 cursor-pointer shadow-[0_14px_30px_-10px_rgba(26,23,20,0.28)] whitespace-nowrap"
              >
                <span>Book a Fitting</span>
                <ArrowUpRight className="w-4 h-4 shrink-0" />
              </button>

              <button
                type="button"
                onClick={scrollToBrandStory}
                className="group inline-flex items-center gap-2 py-2 font-sans-ui text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#575048] hover:text-[#1A1714] transition-colors cursor-pointer whitespace-nowrap"
              >
                <span className="border-b border-[#1A1714]/30 pb-0.5 group-hover:border-[#9B7843]">
                  Discover Our Craft
                </span>
                <ArrowDown className="w-3.5 h-3.5 text-[#9B7843]" />
              </button>
            </div>

            {/* Subtle Fine-Art Brand Sign-Off Line (Echoing Savile House Tailoring Heritage) */}
            <div className="mt-12 sm:mt-14 pt-6 border-t border-[#1A1714]/10 flex flex-wrap items-center justify-between gap-4 max-w-[475px]">
              <p className="font-serif-editorial italic text-[1.15rem] text-[#575048]">
                Atelier {SHOP_INFO.owner}
              </p>
              <span className="font-sans-ui text-[9.5px] font-semibold uppercase tracking-[0.2em] text-[#9B7843]">
                Bespoke · Est. Kanpur
              </span>
            </div>
          </div>

          {/* Right Column: Sculpted Classical Archway Portrait Stage (Zero Pills, Banners, or Catalog Clutter) */}
          <div className="lg:col-span-6 relative z-10 flex flex-col items-center lg:items-end">
            <div className="relative w-full max-w-[430px] sm:max-w-[460px] lg:max-w-[465px] flex flex-col items-center">
              {/* Architectural Archway Frame — Seamless Warm Parchment Matting Without Rigid Boxes */}
              <div className="relative z-10 mt-1 sm:mt-2 lg:mt-2 w-full rounded-t-[260px] rounded-b-[1.75rem] bg-[#F3EFE6]/85 border border-[#9B7843]/25 p-2.5 sm:p-3 shadow-[0_30px_70px_-28px_rgba(26,23,20,0.16)]">
                <div className="relative w-full aspect-[3/3.9] lg:aspect-auto lg:h-[calc(100svh-220px)] lg:min-h-[395px] lg:max-h-[595px] rounded-t-[248px] rounded-b-[1.35rem] overflow-hidden bg-[#EAE3D5]">
                  <PictureImage
                    src={assetUrl('images/hero-bandhgala.jpg')}
                    alt="Gentleman standing in warm atelier sunlight wearing a bespoke midnight navy royal bandhgala crafted by Mark Man Tailors"
                    fetchPriority="high"
                    decoding="async"
                    className="w-full h-full object-cover object-top"
                  />

                  {/* Softly Debossed & Blurred "MARK MAN / TAILORS" Crowned Gently Across Upper Plaster Vault */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-[4.5%] sm:top-[5%] z-10 flex flex-col items-center select-none px-4"
                  >
                    <span className="font-serif-editorial font-light tracking-[0.06em] text-[clamp(1.75rem,5.2vw,2.65rem)] lg:text-[clamp(1.95rem,2.65vw,2.75rem)] leading-[0.88] text-[#1A1714]/[0.16] blur-[0.85px] whitespace-nowrap">
                      MARK MAN
                    </span>
                    <span className="mt-1 font-serif-editorial italic font-light tracking-[0.34em] text-[clamp(0.9rem,2.6vw,1.3rem)] lg:text-[clamp(0.95rem,1.25vw,1.35rem)] leading-none text-[#9B7843]/[0.34] blur-[0.65px] whitespace-nowrap">
                      TAILORS
                    </span>
                  </div>
                </div>
              </div>

              {/* Whisper-Quiet Curatorial Plate Signature Under Archway (Bare Typography, Zero Card Box) */}
              <div className="w-full flex items-center justify-between gap-4 px-2 pt-2.5 font-sans-ui text-[9px] font-semibold uppercase tracking-[0.18em] text-[#7B7368]">
                <span>Gumti No. 5 · Kanpur</span>
                <span className="font-serif-editorial italic normal-case tracking-normal text-[12px] text-[#9B7843]">
                  House Signature Silhouette
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
