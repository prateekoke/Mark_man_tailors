import React from 'react';
import { ArrowUpRight, Scissors, Star } from 'lucide-react';
import { assetUrl, SHOP_INFO } from '../data/atelierData';
import { PictureImage } from './PictureImage';
import { NumberTicker } from './ui/LuxuryPrimitives';

interface HeroSectionProps {
  onOpenModal: (mode: 'booking' | 'call' | 'custom' | 'swatches', prefill?: string) => void;
  onNavigate?: (href: string) => void;
}

/**
 * Editorial Portfolio Hero:
 * - Soft blurred monumental "MARK MAN" serif backdrop strictly clear of left headline
 * - Borderless, shadowless transparent bespoke menswear model portrait dissolving cleanly
 *   into the warm alabaster ivory canvas (no cards, borders, or order-stage boxes)
 */
export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenModal, onNavigate }) => {
  const scrollToShowcase = () => {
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
      className="relative min-h-[100svh] flex items-center pt-24 sm:pt-28 pb-12 sm:pb-16 overflow-hidden bg-gradient-to-b from-[#FAF8F3] via-[#F4EFE6] to-[#FAF8F3] linen-grain"
    >
      {/* Plane 1: Architectural Sunlit Halo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute -top-24 right-[8%] w-[540px] h-[540px] rounded-full bg-[#EADBC2]/45 blur-3xl" />
        <div className="absolute bottom-10 left-[5%] w-[420px] h-[420px] rounded-full bg-[#EFE7D8]/70 blur-3xl" />
      </div>

      <div className="relative z-10 w-full mx-auto max-w-[1380px] px-4 sm:px-8">
        {/* Plane 2: Big, softly blurred "MARK MAN" backdrop strictly clear of left headline */}
        <div
          aria-hidden="true"
          className="pointer-events-none hidden lg:flex absolute -top-4 xl:-top-6 right-0 z-0 justify-end px-4 sm:px-8 select-none"
        >
          <span className="font-serif-editorial font-light tracking-[-0.03em] text-[clamp(4.4rem,7.4vw,7.8rem)] leading-[0.84] text-[#1A1714]/[0.125] blur-[1.4px] whitespace-nowrap">
            MARK MAN
          </span>
        </div>

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6 items-center">
          {/* Left Editorial Typography Column (Plane 4 Foreground) */}
          <div className="lg:col-span-6 xl:col-span-6 relative z-20 pt-4 lg:pt-0">
            {/* Eyebrow Laurel Crest */}
            <div className="inline-flex items-center gap-2.5 rounded-full border border-[#9B7843]/30 bg-[#FAF8F3]/90 backdrop-blur-sm px-4 py-1.5 mb-7 shadow-xs">
              <span className="w-1.5 h-1.5 rounded-full bg-[#9B7843]" />
              <span className="font-sans-ui text-[10px] font-semibold uppercase tracking-[0.2em] text-[#575048]">
                <strong className="text-[#1A1714]">Mark Man Tailors</strong> · Bespoke Kanpur ·{' '}
                {SHOP_INFO.owner}
              </span>
            </div>

            {/* Architectural Editorial Entrance Line on Hero Heading */}
            <h1 className="hero-fade-up font-serif-editorial text-[3.15rem] sm:text-[4.4rem] xl:text-[5.25rem] font-normal leading-[0.98] tracking-[-0.025em] text-[#1A1714]">
              Cut for the{' '}
              <span className="italic font-light text-[#9B7843]">moment.</span>
              <br />
              Stitched to{' '}
              <span className="italic font-light">outlast</span>
              <br />
              the memory.
            </h1>

            <p className="mt-6 max-w-[510px] font-sans-ui text-[15px] sm:text-[16px] leading-[1.7] text-[#575048]">
              Hand-finished menswear for weddings, boardrooms, farewells, and every ritual in
              between—sculpted in Kanpur from imported Italian, British, Irish, and Japanese cloth.
            </p>

            {/* Primary & Secondary Static CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => onOpenModal('booking')}
                className="inline-flex items-center gap-2.5 rounded-full bg-[#1A1714] px-7 py-3.5 font-sans-ui text-[11px] font-semibold uppercase tracking-[0.16em] text-[#FAF8F3] hover:bg-[#9B7843] transition-colors duration-250 cursor-pointer shadow-[0_14px_30px_-10px_rgba(26,23,20,0.35)]"
              >
                <span>Schedule a Fitting</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => onOpenModal('custom')}
                className="inline-flex items-center gap-2 rounded-full border border-[#1A1714]/20 bg-[#FAF8F3]/90 backdrop-blur-sm px-6 py-3.5 font-sans-ui text-[11px] font-semibold uppercase tracking-[0.16em] text-[#1A1714] hover:border-[#9B7843] hover:text-[#9B7843] transition-colors duration-250 cursor-pointer"
              >
                <Scissors className="w-3.5 h-3.5 text-[#9B7843]" />
                <span>Custom Stitch Query</span>
              </button>

              <button
                type="button"
                onClick={scrollToShowcase}
                className="group inline-flex items-center gap-1.5 px-2 py-2 font-sans-ui text-[11px] font-semibold uppercase tracking-[0.16em] text-[#575048] hover:text-[#1A1714] cursor-pointer"
              >
                <span className="border-b border-[#1A1714]/30 pb-0.5 group-hover:border-[#9B7843]">
                  Explore Lookbook
                </span>
              </button>
            </div>

            {/* Architectural Telemetry Strip */}
            <div className="mt-11 pt-7 border-t border-[#1A1714]/12 grid grid-cols-2 sm:grid-cols-4 gap-6 max-w-[560px]">
              <div>
                <p className="font-serif-editorial text-[2rem] font-medium leading-none text-[#1A1714]">
                  <NumberTicker value={25} suffix="+" />
                </p>
                <p className="mt-1.5 font-sans-ui text-[9.5px] font-semibold uppercase tracking-[0.16em] text-[#7B7368]">
                  Years of Cutting
                </p>
              </div>
              <div>
                <p className="font-serif-editorial text-[2rem] font-medium leading-none text-[#1A1714]">
                  <NumberTicker value={18} suffix="k+" />
                </p>
                <p className="mt-1.5 font-sans-ui text-[9.5px] font-semibold uppercase tracking-[0.16em] text-[#7B7368]">
                  Garments Stitched
                </p>
              </div>
              <div>
                <p className="font-serif-editorial text-[2rem] font-medium leading-none text-[#1A1714]">
                  <NumberTicker value={12} />
                </p>
                <p className="mt-1.5 font-sans-ui text-[9.5px] font-semibold uppercase tracking-[0.16em] text-[#7B7368]">
                  Imported Mills
                </p>
              </div>
              <div>
                <p className="font-serif-editorial text-[2rem] font-medium leading-none text-[#1A1714] inline-flex items-center gap-1">
                  <NumberTicker value={4.9} decimals={1} />{' '}
                  <Star className="w-4 h-4 fill-[#9B7843] text-[#9B7843]" />
                </p>
                <p className="mt-1.5 font-sans-ui text-[9.5px] font-semibold uppercase tracking-[0.16em] text-[#7B7368]">
                  Client Rating
                </p>
              </div>
            </div>
          </div>

          {/* Right Seamless Blended Bespoke Model Stage (Zero rigid borders, cards, or shadows) */}
          <div className="lg:col-span-6 xl:col-span-6 relative flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[480px] lg:max-w-[520px] flex justify-center">
              {/* Soft Ambient Sunlit Radial Studio Aura */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-10 top-[14%] bottom-[12%] rounded-full bg-[#EADBC2]/40 blur-3xl z-0"
              />

              {/* Mobile/Tablet Blurred "MARK MAN" Watermark Behind Upper Model */}
              <div
                aria-hidden="true"
                className="pointer-events-none lg:hidden absolute top-2 inset-x-0 z-0 flex justify-center select-none"
              >
                <span className="font-serif-editorial font-light tracking-[-0.03em] text-[clamp(2.8rem,10vw,4.8rem)] leading-[0.84] text-[#1A1714]/[0.125] blur-[1.2px] whitespace-nowrap">
                  MARK MAN
                </span>
              </div>

              {/* Seamless Transparent Cutout Model Dissolving Naturally Into Ivory Backdrop */}
              <PictureImage
                src={assetUrl('images/hero-model-cutout.png')}
                alt="Model wearing a bespoke double-breasted midnight charcoal wool suit tailored by Mark Man Tailors"
                fetchPriority="high"
                decoding="async"
                className="relative z-20 w-auto max-w-full max-h-[540px] sm:max-h-[620px] lg:max-h-[72vh] object-contain select-none"
                style={{
                  maskImage:
                    'linear-gradient(to bottom, #000 0%, #000 78%, rgba(0, 0, 0, 0.48) 91%, transparent 100%)',
                  WebkitMaskImage:
                    'linear-gradient(to bottom, #000 0%, #000 78%, rgba(0, 0, 0, 0.48) 91%, transparent 100%)',
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
