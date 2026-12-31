import React from 'react';
import { ArrowDown, ArrowUpRight, Calendar, PhoneCall, Star } from 'lucide-react';
import { assetUrl, SHOP_INFO } from '../data/atelierData';
import { PictureImage } from './PictureImage';
import { NumberTicker } from './ui/LuxuryPrimitives';

interface HeroSectionProps {
  onOpenModal: (mode: 'booking' | 'call' | 'custom' | 'swatches', prefill?: string) => void;
  onNavigate?: (href: string) => void;
}

const ATELIER_CHAPTERS = [
  { num: '01', label: '6 Occasion Silhouettes', href: '#occasions' },
  { num: '02', label: '3D Suit Studio', href: '#configurator' },
  { num: '03', label: '12× Cloth Loupe', href: '#fabrics' },
  { num: '04', label: 'Reserve Fitting', href: '#book' },
];

/**
 * High-Converting Editorial Portfolio Hero:
 * - Softly blurred two-tier "MARK MAN TAILORS" architectural backdrop strictly in the right stage
 * - Direct primary conversion path (Book Private Fitting) + low-friction Master Cutter Call button
 * - Inline 4-chapter discovery rail + full above-the-fold Mill Marquee pull into scrolling the site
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
      className="relative lg:min-h-[calc(100svh-55px)] flex flex-col justify-end lg:justify-between pt-24 sm:pt-26 lg:pt-20 pb-0 overflow-hidden bg-gradient-to-b from-[#FAF8F3] via-[#F5F0E7] to-[#FAF8F3] linen-grain"
    >
      {/* Subtle Ambient Sunlit Plaster Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute top-[10%] right-[6%] w-[560px] h-[560px] rounded-full bg-[#FBF7EE]/90 blur-3xl" />
        <div className="absolute -bottom-12 left-[6%] w-[440px] h-[440px] rounded-full bg-[#EFE7D8]/55 blur-3xl" />
      </div>

      <div className="relative z-10 w-full flex-1 flex items-end mx-auto max-w-[1380px] px-4 sm:px-8">
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-6 items-end">
          {/* Left Editorial Conversion & Story Hook Column */}
          <div className="lg:col-span-6 xl:col-span-6 relative z-20 pt-1 pb-4 lg:self-center lg:py-8">
            {/* Heritage House Signature Rule */}
            <div className="inline-flex items-center gap-3 mb-4 sm:mb-5">
              <span className="h-[1px] w-7 sm:w-9 bg-[#9B7843]" aria-hidden="true" />
              <span className="font-sans-ui text-[9.5px] sm:text-[10.5px] font-semibold uppercase tracking-[0.2em] sm:tracking-[0.22em] text-[#7B7368]">
                Gumti No. 5, Kanpur ·{' '}
                <strong className="font-semibold text-[#1A1714]">
                  Master Cutter {SHOP_INFO.owner}
                </strong>
              </span>
            </div>

            {/* Monumental 3-Line Display Serif Headline */}
            <h1 className="hero-fade-up font-serif-editorial text-[2.85rem] sm:text-[4rem] xl:text-[4.55rem] 2xl:text-[5.15rem] font-normal leading-[0.94] tracking-[-0.028em] text-[#1A1714]">
              Cut for the{' '}
              <span className="italic font-light text-[#9B7843]">moment.</span>
              <br />
              Stitched to{' '}
              <span className="italic font-light">outlast</span>
              <br />
              the memory.
            </h1>

            {/* Craft Proof + Value Proposition Hook */}
            <p className="mt-4 sm:mt-5 max-w-[515px] font-sans-ui text-[14px] sm:text-[15.5px] leading-[1.68] text-[#575048]">
              Drafted from{' '}
              <strong className="font-medium text-[#1A1714]">30+ posture measurements</strong> over
              floating horsehair canvas and 45+ imported Biella, Huddersfield, Irish &amp; Japanese
              bolts—backed by a{' '}
              <strong className="font-medium text-[#1A1714]">1-year fit guarantee</strong>.
            </p>

            {/* Primary Conversion Row: Private Fitting + Master Cutter Call + Lookbook Hook */}
            <div className="mt-6 flex flex-wrap xl:flex-nowrap items-center gap-2.5 sm:gap-3">
              <button
                type="button"
                onClick={() => onOpenModal('booking')}
                className="inline-flex items-center gap-2 rounded-full bg-[#1A1714] px-5 sm:px-6 py-3 sm:py-3.5 font-sans-ui text-[10.5px] sm:text-[11px] font-semibold uppercase tracking-[0.15em] text-[#FAF8F3] hover:bg-[#9B7843] transition-colors duration-250 cursor-pointer shadow-[0_14px_30px_-10px_rgba(26,23,20,0.32)] whitespace-nowrap"
              >
                <Calendar className="w-3.5 h-3.5 text-[#C4A26B] shrink-0" />
                <span>Book Private Fitting</span>
                <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
              </button>

              <button
                type="button"
                onClick={() => onOpenModal('call')}
                className="inline-flex items-center gap-2 rounded-full border border-[#9B7843]/50 bg-[#FAF8F3]/90 px-4 sm:px-5 py-3 sm:py-3.5 font-sans-ui text-[10.5px] sm:text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1A1714] hover:border-[#1A1714] transition-colors duration-250 cursor-pointer whitespace-nowrap"
              >
                <PhoneCall className="w-3.5 h-3.5 text-[#9B7843] shrink-0" />
                <span>Book a Call</span>
              </button>

              <button
                type="button"
                onClick={() => scrollToHref('#occasions')}
                className="group inline-flex items-center gap-1.5 px-1.5 sm:px-2 py-2 font-sans-ui text-[10.5px] font-semibold uppercase tracking-[0.15em] text-[#575048] hover:text-[#1A1714] transition-colors cursor-pointer whitespace-nowrap"
              >
                <span className="border-b border-[#1A1714]/30 pb-0.5 group-hover:border-[#9B7843]">
                  Explore Lookbook
                </span>
                <ArrowDown className="w-3.5 h-3.5 text-[#9B7843]" />
              </button>
            </div>

            {/* Aligned Single-Row Lining-Figure Proof Strip */}
            <div className="mt-7 sm:mt-8 pt-5 border-t border-[#1A1714]/12 grid grid-cols-4 gap-x-3 sm:gap-x-5 max-w-[570px]">
              <div>
                <p
                  className="font-serif-editorial text-[1.6rem] sm:text-[2.05rem] font-medium leading-none text-[#1A1714]"
                  style={{ fontFeatureSettings: '"lnum" 1, "tnum" 1' }}
                >
                  <NumberTicker value={25} suffix="+" />
                </p>
                <p className="mt-1.5 font-sans-ui text-[8px] sm:text-[9.5px] font-semibold uppercase tracking-[0.12em] sm:tracking-[0.15em] text-[#7B7368] whitespace-nowrap">
                  Years Cutting
                </p>
              </div>
              <div>
                <p
                  className="font-serif-editorial text-[1.6rem] sm:text-[2.05rem] font-medium leading-none text-[#1A1714]"
                  style={{ fontFeatureSettings: '"lnum" 1, "tnum" 1' }}
                >
                  <NumberTicker value={18} suffix="k+" />
                </p>
                <p className="mt-1.5 font-sans-ui text-[8px] sm:text-[9.5px] font-semibold uppercase tracking-[0.12em] sm:tracking-[0.15em] text-[#7B7368] whitespace-nowrap">
                  Bespoke Pieces
                </p>
              </div>
              <div>
                <p
                  className="font-serif-editorial text-[1.6rem] sm:text-[2.05rem] font-medium leading-none text-[#1A1714]"
                  style={{ fontFeatureSettings: '"lnum" 1, "tnum" 1' }}
                >
                  <NumberTicker value={12} />
                </p>
                <p className="mt-1.5 font-sans-ui text-[8px] sm:text-[9.5px] font-semibold uppercase tracking-[0.12em] sm:tracking-[0.15em] text-[#7B7368] whitespace-nowrap">
                  Imported Mills
                </p>
              </div>
              <div>
                <p
                  className="font-serif-editorial text-[1.6rem] sm:text-[2.05rem] font-medium leading-none text-[#1A1714] inline-flex items-center gap-1"
                  style={{ fontFeatureSettings: '"lnum" 1, "tnum" 1' }}
                >
                  <NumberTicker value={4.9} decimals={1} />{' '}
                  <Star className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-[#9B7843] text-[#9B7843]" />
                </p>
                <p className="mt-1.5 font-sans-ui text-[8px] sm:text-[9.5px] font-semibold uppercase tracking-[0.12em] sm:tracking-[0.15em] text-[#7B7368] whitespace-nowrap">
                  Client Rating
                </p>
              </div>
            </div>

            {/* Interactive Scroll-Hook Chapter Index — Teases Tools Below the Fold */}
            <div className="mt-5 sm:mt-6 pt-3.5 border-t border-[#1A1714]/8 flex flex-wrap items-center gap-x-4 gap-y-2 max-w-[570px]">
              <span className="font-sans-ui text-[9px] font-semibold uppercase tracking-[0.18em] text-[#9B7843]">
                Scroll to explore
              </span>
              {ATELIER_CHAPTERS.map((chapter) => (
                <button
                  key={chapter.href}
                  type="button"
                  onClick={() => scrollToHref(chapter.href)}
                  className="inline-flex items-center gap-1.5 font-sans-ui text-[10px] font-medium text-[#575048] hover:text-[#1A1714] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span className="font-serif-editorial italic text-[12px] text-[#9B7843]">
                    {chapter.num}
                  </span>
                  <span>{chapter.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Right Grounded Seamless Bespoke Model Stage + Monumental MARK MAN TAILORS Backdrop */}
          <div className="lg:col-span-6 xl:col-span-6 relative self-end flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[540px] lg:max-w-[600px] flex justify-center lg:justify-end items-end pt-6 lg:pt-8">
              {/* Soft Luminous Sunlit Alabaster Cyclorama Halo Behind Dark Suit */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-4 top-[8%] bottom-[6%] rounded-full bg-[radial-gradient(ellipse_at_55%_45%,rgba(255,254,251,0.92)_0%,rgba(243,237,225,0.28)_54%,transparent_76%)] blur-2xl z-0"
              />

              {/* Big, Softly Blurred Two-Tier "MARK MAN TAILORS" Backdrop Behind Model Crown & Shoulders */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-1 sm:top-0 lg:top-2 xl:top-3 inset-x-0 lg:inset-x-auto lg:right-0 z-0 flex flex-col items-center lg:items-end select-none"
              >
                <span className="font-serif-editorial font-light tracking-[-0.03em] text-[clamp(3rem,10.5vw,5rem)] lg:text-[clamp(3.8rem,6.3vw,6.9rem)] leading-[0.84] text-[#1A1714]/[0.115] blur-[1.5px] whitespace-nowrap">
                  MARK MAN
                </span>
                <span className="mt-1 sm:mt-1.5 font-serif-editorial italic font-light tracking-[0.18em] sm:tracking-[0.22em] text-[clamp(1.75rem,5.8vw,2.9rem)] lg:text-[clamp(2.15rem,3.6vw,4rem)] leading-[0.9] text-[#9B7843]/[0.24] blur-[1.2px] whitespace-nowrap">
                  TAILORS
                </span>
              </div>

              {/* Grounded Transparent Cutout Model — Sharp Suit & Hand, Soft Seam Dissolve into Mill Marquee */}
              <PictureImage
                src={assetUrl('images/hero-model-cutout.png')}
                alt="Model wearing a bespoke double-breasted midnight charcoal wool suit tailored by Mark Man Tailors"
                fetchPriority="high"
                decoding="async"
                className="relative z-20 w-auto max-w-full h-[430px] sm:h-[540px] lg:h-[calc(100svh-140px)] max-h-[730px] object-contain object-bottom select-none"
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
