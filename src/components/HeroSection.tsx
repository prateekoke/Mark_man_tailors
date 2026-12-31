import React from 'react';
import { ArrowUpRight, Scissors, Sparkles, Star } from 'lucide-react';
import { assetUrl, SHOP_INFO } from '../data/atelierData';
import { PictureImage } from './PictureImage';
import { NumberTicker } from './ui/LuxuryPrimitives';

interface HeroSectionProps {
  onOpenModal: (mode: 'booking' | 'call' | 'custom' | 'swatches', prefill?: string) => void;
  onNavigate?: (href: string) => void;
}

/**
 * 4-Plane Editorial Depth Hero (Inspired by vonder.ai's Magazine Cover Z-Stack):
 * Plane 1: Luminous alabaster plaster & woven linen light backdrop
 * Plane 2 (Behind Subject): Monumental "MARK MAN" serif masthead with reverse depth parallax
 * Plane 3 (Subject): Cutout editorial portrait overlapping the masthead in 3D space
 * Plane 4 (Foreground): Editorial serif headline, laurel seal, live atelier card, and magnetic CTAs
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
        {/* Plane 2: Monumental Behind-the-Subject Masthead Typography (Original editorial scale, confined clear of left headline) */}
        <div
          aria-hidden="true"
          className="pointer-events-none hidden lg:flex absolute -top-10 right-0 z-0 justify-end px-4 sm:px-8 select-none"
        >
          <span className="font-serif-editorial font-light tracking-[-0.03em] text-[clamp(4.6rem,7.4vw,7.8rem)] leading-[0.84] text-[#1A1714]/[0.115] whitespace-nowrap">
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

          {/* Right Depth-Layered Portrait Stage (Static editorial planes) */}
          <div className="lg:col-span-6 xl:col-span-6 relative flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[490px] aspect-[3/3.9] sm:aspect-[3/3.75]">
              {/* Mobile/Tablet Plane 2A: Subtle Behind-Arch Masthead */}
              <div
                aria-hidden="true"
                className="pointer-events-none lg:hidden absolute -top-5 inset-x-0 z-0 flex justify-center select-none"
              >
                <span className="font-serif-editorial font-light tracking-[-0.03em] text-[clamp(2.6rem,9vw,4.6rem)] leading-[0.84] text-[#1A1714]/[0.115] whitespace-nowrap">
                  MARK MAN
                </span>
              </div>

              {/* Soft Ambient Architectural Arch Frame Behind Subject */}
              <div className="absolute inset-4 sm:inset-6 z-[1] rounded-[2rem] bg-gradient-to-br from-[#EFEAE0] to-[#E5DDD0] border border-[#1A1714]/10 shadow-[0_32px_70px_-24px_rgba(26,23,20,0.18)] overflow-hidden">
                <PictureImage
                  src={assetUrl('images/hero-gentleman.jpg')}
                  alt=""
                  aria-hidden="true"
                  fetchPriority="high"
                  decoding="async"
                  className="w-full h-full object-cover object-top opacity-95 scale-[1.01]"
                />
                {/* Subtle ivory gradient fade at top & bottom for seamless editorial blend */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#1A1714]/15 via-transparent to-[#FAF8F3]/20" />
              </div>

              {/* Plane 2B: Giant Overlapping Editorial Serif "Bespoke" Inside Frame Behind Subject Cutout */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-[13%] z-10 flex justify-center overflow-hidden select-none"
              >
                <span className="font-serif-editorial italic font-normal text-[4.6rem] sm:text-[6.4rem] tracking-[-0.03em] text-[#FAF8F3] [text-shadow:0_4px_26px_rgba(26,23,20,0.36)] leading-none">
                  Bespoke
                </span>
              </div>

              {/* Plane 3: Subject Cutout Layer (Sits IN FRONT OF the "Bespoke" text so his head overlaps the letters!) */}
              <div className="pointer-events-none absolute inset-4 sm:inset-6 z-20 rounded-[2rem] overflow-hidden">
                <PictureImage
                  src={assetUrl('images/hero-gentleman-cutout.png')}
                  alt="Gentleman wearing a bespoke midnight-navy wool bandhgala tailored by Mark Man Tailors"
                  fetchPriority="high"
                  decoding="async"
                  className="w-full h-full object-cover object-top scale-[1.01]"
                />
              </div>

              {/* Plane 4A: Top-Left Floating Atelier Distinction Tag */}
              <div className="hidden sm:flex absolute -left-4 lg:-left-8 top-12 z-30 items-center gap-2.5 rounded-full bg-[#FAF8F3]/95 backdrop-blur-md border border-[#1A1714]/12 px-4 py-2 shadow-lg">
                <Sparkles className="w-3.5 h-3.5 text-[#9B7843]" />
                <span className="font-sans-ui text-[10px] font-semibold uppercase tracking-[0.16em] text-[#1A1714]">
                  Gumti No. 5 · Kanpur
                </span>
              </div>

              {/* Plane 4B: Bottom Frosted Atelier Telemetry Card */}
              <div className="absolute -bottom-2 sm:bottom-4 left-2 right-2 sm:left-auto sm:-left-6 sm:w-[325px] z-30 rounded-2xl bg-[#FAF8F3]/95 backdrop-blur-xl border border-[#9B7843]/30 p-4 shadow-[0_22px_55px_-14px_rgba(26,23,20,0.25)]">
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <span className="inline-flex items-center gap-1.5 font-sans-ui text-[9.5px] font-semibold uppercase tracking-[0.18em] text-[#9B7843]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#9B7843]" />
                    On the Cutting Table Now
                  </span>
                  <span className="font-sans-ui text-[9.5px] font-semibold uppercase tracking-[0.14em] text-[#7B7368]">
                    Stage 4 / 6
                  </span>
                </div>
                <p className="font-serif-editorial text-[1.28rem] font-medium text-[#1A1714] leading-snug">
                  Midnight Bandhgala in Super 150s
                </p>
                <p className="font-sans-ui text-[11.5px] text-[#575048] mt-0.5">
                  Biella Merino · Hand-felled lapels · Final fitting Thursday
                </p>
                <div className="mt-3 h-[3px] w-full rounded-full bg-[#EAE3D5] overflow-hidden">
                  <div className="h-full w-2/3 rounded-full bg-[#9B7843]" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
