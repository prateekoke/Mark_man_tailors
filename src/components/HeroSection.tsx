import React from 'react';
import { ArrowDown, ArrowUpRight, Scissors, Star } from 'lucide-react';
import { assetUrl, SHOP_INFO } from '../data/atelierData';
import { PictureImage } from './PictureImage';
import { NumberTicker } from './ui/LuxuryPrimitives';

interface HeroSectionProps {
  onOpenModal: (mode: 'booking' | 'call' | 'custom' | 'swatches', prefill?: string) => void;
  onNavigate?: (href: string) => void;
}

/**
 * Editorial Portfolio Hero:
 * - Refined house-signature masthead rule & lining-figure telemetry bar
 * - Monumental softly blurred "MARK MAN" backdrop anchored strictly in the right stage
 * - Grounded, full-presence borderless bespoke model dissolving seamlessly into the marquee seam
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
      className="relative min-h-[100svh] flex flex-col justify-end lg:justify-between pt-24 sm:pt-28 lg:pt-24 pb-0 overflow-hidden bg-gradient-to-b from-[#FAF8F3] via-[#F5F0E7] to-[#FAF8F3] linen-grain"
    >
      {/* Ambient Sunlit Plaster Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute top-[12%] right-[6%] w-[560px] h-[560px] rounded-full bg-[#FBF7EE]/90 blur-3xl" />
        <div className="absolute -bottom-12 left-[6%] w-[440px] h-[440px] rounded-full bg-[#EFE7D8]/55 blur-3xl" />
      </div>

      <div className="relative z-10 w-full flex-1 flex items-end mx-auto max-w-[1380px] px-4 sm:px-8">
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-end">
          {/* Left Editorial Typography Column */}
          <div className="lg:col-span-6 xl:col-span-6 relative z-20 pt-2 pb-6 lg:self-center lg:pb-14 xl:pb-16">
            {/* Heritage House Signature Rule (Replaces generic SaaS pill) */}
            <div className="inline-flex items-center gap-3 mb-6 sm:mb-7">
              <span className="h-[1px] w-7 sm:w-9 bg-[#9B7843]" aria-hidden="true" />
              <span className="font-sans-ui text-[10px] sm:text-[10.5px] font-semibold uppercase tracking-[0.22em] text-[#7B7368]">
                Gumti No. 5, Kanpur ·{' '}
                <strong className="font-semibold text-[#1A1714]">
                  Master Cutter {SHOP_INFO.owner}
                </strong>
              </span>
            </div>

            {/* Monumental Editorial Display Headline (Stays 3 balanced lines across 1280px–1920px) */}
            <h1 className="hero-fade-up font-serif-editorial text-[3.1rem] sm:text-[4.2rem] xl:text-[4.85rem] 2xl:text-[5.4rem] font-normal leading-[0.95] tracking-[-0.028em] text-[#1A1714]">
              Cut for the{' '}
              <span className="italic font-light text-[#9B7843]">moment.</span>
              <br />
              Stitched to{' '}
              <span className="italic font-light">outlast</span>
              <br />
              the memory.
            </h1>

            <p className="mt-6 max-w-[495px] font-sans-ui text-[15px] sm:text-[16px] leading-[1.72] text-[#575048]">
              Hand-finished menswear for weddings, boardrooms, farewells, and every ritual in
              between—sculpted in Kanpur from imported Italian, British, Irish, and Japanese cloth.
            </p>

            {/* Single Balanced Horizontal Action Strip */}
            <div className="mt-8 flex flex-wrap xl:flex-nowrap items-center gap-3">
              <button
                type="button"
                onClick={() => onOpenModal('booking')}
                className="inline-flex items-center gap-2 rounded-full bg-[#1A1714] px-6 py-3.5 font-sans-ui text-[11px] font-semibold uppercase tracking-[0.15em] text-[#FAF8F3] hover:bg-[#9B7843] transition-colors duration-250 cursor-pointer shadow-[0_14px_30px_-10px_rgba(26,23,20,0.32)] whitespace-nowrap"
              >
                <span>Schedule a Fitting</span>
                <ArrowUpRight className="w-4 h-4 shrink-0" />
              </button>

              <button
                type="button"
                onClick={() => onOpenModal('custom')}
                className="inline-flex items-center gap-2 rounded-full border border-[#1A1714]/22 bg-[#FAF8F3]/85 px-5 py-3.5 font-sans-ui text-[11px] font-semibold uppercase tracking-[0.15em] text-[#1A1714] hover:border-[#9B7843] hover:text-[#9B7843] transition-colors duration-250 cursor-pointer whitespace-nowrap"
              >
                <Scissors className="w-3.5 h-3.5 text-[#9B7843] shrink-0" />
                <span>Custom Stitch</span>
              </button>

              <button
                type="button"
                onClick={scrollToShowcase}
                className="group inline-flex items-center gap-1.5 px-2 py-2.5 font-sans-ui text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#575048] hover:text-[#1A1714] transition-colors cursor-pointer whitespace-nowrap"
              >
                <span className="border-b border-[#1A1714]/30 pb-0.5 group-hover:border-[#9B7843]">
                  Explore Lookbook
                </span>
                <ArrowDown className="w-3.5 h-3.5 text-[#9B7843]" />
              </button>
            </div>

            {/* Aligned Single-Row Lining-Figure Telemetry Bar */}
            <div className="mt-10 sm:mt-11 pt-7 border-t border-[#1A1714]/12 grid grid-cols-2 sm:grid-cols-4 gap-x-5 gap-y-5 max-w-[580px]">
              <div>
                <p
                  className="font-serif-editorial text-[2.1rem] font-medium leading-none text-[#1A1714]"
                  style={{ fontFeatureSettings: '"lnum" 1, "tnum" 1' }}
                >
                  <NumberTicker value={25} suffix="+" />
                </p>
                <p className="mt-2 font-sans-ui text-[9.5px] font-semibold uppercase tracking-[0.15em] text-[#7B7368] whitespace-nowrap">
                  Years of Cutting
                </p>
              </div>
              <div>
                <p
                  className="font-serif-editorial text-[2.1rem] font-medium leading-none text-[#1A1714]"
                  style={{ fontFeatureSettings: '"lnum" 1, "tnum" 1' }}
                >
                  <NumberTicker value={18} suffix="k+" />
                </p>
                <p className="mt-2 font-sans-ui text-[9.5px] font-semibold uppercase tracking-[0.15em] text-[#7B7368] whitespace-nowrap">
                  Bespoke Pieces
                </p>
              </div>
              <div>
                <p
                  className="font-serif-editorial text-[2.1rem] font-medium leading-none text-[#1A1714]"
                  style={{ fontFeatureSettings: '"lnum" 1, "tnum" 1' }}
                >
                  <NumberTicker value={12} />
                </p>
                <p className="mt-2 font-sans-ui text-[9.5px] font-semibold uppercase tracking-[0.15em] text-[#7B7368] whitespace-nowrap">
                  Imported Mills
                </p>
              </div>
              <div>
                <p
                  className="font-serif-editorial text-[2.1rem] font-medium leading-none text-[#1A1714] inline-flex items-center gap-1"
                  style={{ fontFeatureSettings: '"lnum" 1, "tnum" 1' }}
                >
                  <NumberTicker value={4.9} decimals={1} />{' '}
                  <Star className="w-4 h-4 fill-[#9B7843] text-[#9B7843]" />
                </p>
                <p className="mt-2 font-sans-ui text-[9.5px] font-semibold uppercase tracking-[0.15em] text-[#7B7368] whitespace-nowrap">
                  Client Rating
                </p>
              </div>
            </div>
          </div>

          {/* Right Grounded Seamless Bespoke Model Stage (Zero cards, boxes, or borders) */}
          <div className="lg:col-span-6 xl:col-span-6 relative self-end flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[540px] lg:max-w-[600px] flex justify-center lg:justify-end items-end pt-8 lg:pt-12">
              {/* Soft Luminous Sunlit Alabaster Cyclorama Halo Behind Dark Suit */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-4 top-[10%] bottom-[6%] rounded-full bg-[radial-gradient(ellipse_at_55%_45%,rgba(255,254,251,0.92)_0%,rgba(243,237,225,0.28)_54%,transparent_76%)] blur-2xl z-0"
              />

              {/* Big, Softly Blurred "MARK MAN" Watermark Behind Subject Crown — Strictly Contained in Right Column */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-2 sm:top-0 lg:top-5 xl:top-6 inset-x-0 lg:inset-x-auto lg:right-0 z-0 flex justify-center lg:justify-end select-none"
              >
                <span className="font-serif-editorial font-light tracking-[-0.03em] text-[clamp(3.2rem,11vw,5.4rem)] lg:text-[clamp(4.1rem,6.6vw,7.4rem)] leading-[0.84] text-[#1A1714]/[0.115] blur-[1.6px] whitespace-nowrap">
                  MARK MAN
                </span>
              </div>

              {/* Grounded Transparent Cutout Model — Sharp Jacket & Hand, Soft Edge Melt Right Into Marquee */}
              <PictureImage
                src={assetUrl('images/hero-model-cutout.png')}
                alt="Model wearing a bespoke double-breasted midnight charcoal wool suit tailored by Mark Man Tailors"
                fetchPriority="high"
                decoding="async"
                className="relative z-20 w-auto max-w-full h-[480px] sm:h-[580px] lg:h-[81vh] xl:h-[84vh] max-h-[780px] object-contain object-bottom select-none"
                style={{
                  maskImage:
                    'linear-gradient(to bottom, #000 0%, #000 89%, rgba(0, 0, 0, 0.56) 96%, transparent 100%)',
                  WebkitMaskImage:
                    'linear-gradient(to bottom, #000 0%, #000 89%, rgba(0, 0, 0, 0.56) 96%, transparent 100%)',
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
