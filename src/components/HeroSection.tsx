import React, { useState } from 'react';
import { ArrowDown, ArrowUpRight, Calendar, PhoneCall, Star } from 'lucide-react';
import { assetUrl, SHOP_INFO } from '../data/atelierData';
import { PictureImage } from './PictureImage';
import { NumberTicker } from './ui/LuxuryPrimitives';

interface HeroSectionProps {
  onOpenModal: (mode: 'booking' | 'call' | 'custom' | 'swatches', prefill?: string) => void;
  onNavigate?: (href: string) => void;
}

const ATELIER_CHAPTERS = [
  { num: '01', label: 'Lookbook', href: '#occasions' },
  { num: '02', label: 'Suit Studio', href: '#configurator' },
  { num: '03', label: '12× Cloth Lab', href: '#fabrics' },
  { num: '04', label: 'Book Fitting', href: '#book' },
];

const HERO_PLATES = [
  {
    id: 'suiting',
    num: '01',
    shortLabel: 'Double-Breasted',
    clothCredit: 'Biella Super 150s Wool',
    image: 'images/hero-model-cutout.png',
    alt: 'Model wearing a bespoke double-breasted midnight charcoal wool suit tailored by Mark Man Tailors',
  },
  {
    id: 'bandhgala',
    num: '02',
    shortLabel: 'Royal Bandhgala',
    clothCredit: 'Huddersfield Barathea & Brass',
    image: 'images/hero-bandhgala-cutout.png',
    alt: 'Model wearing a bespoke midnight navy royal bandhgala tailored by Mark Man Tailors',
  },
] as const;

/**
 * Creative Editorial Atelier Hero:
 * - Split asymmetric sunlit sandstone studio stage with custom bespoke coat chalk-draft blueprint SVG
 * - Fine vertical antique-gold tailor's plumb thread framing the left typography grid
 * - Monumental softly blurred two-tier "MARK MAN / TAILORS" architectural wordmark behind the model
 * - Seamless borderless transparent bespoke model silhouette with instant Plate 01 / 02 showcase switch
 * - Full-visibility Mills Marquee ribbon anchored cleanly across the bottom fold
 */
export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenModal, onNavigate }) => {
  const [activePlate, setActivePlate] = useState<'suiting' | 'bandhgala'>('suiting');

  const currentPlate = HERO_PLATES.find((p) => p.id === activePlate) ?? HERO_PLATES[0];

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
      className="relative lg:min-h-[calc(100svh-56px)] flex flex-col justify-end lg:justify-between pt-24 sm:pt-26 lg:pt-20 pb-0 overflow-hidden bg-[#FAF8F3] linen-grain"
    >
      {/* Asymmetric Feathered Sunlit Studio Gallery Wall (Zero rigid card border or hard edge) */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden lg:block absolute inset-y-0 right-0 w-[56%] z-0"
        style={{
          background:
            'radial-gradient(ellipse 85% 95% at 72% 52%, rgba(236, 224, 203, 0.72) 0%, rgba(244, 237, 224, 0.45) 54%, rgba(250, 248, 243, 0) 100%)',
        }}
      />

      {/* Diagonal Morning Window Daylight Wash + Hairline Tailor Chalk Draft Pattern SVG */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden lg:block absolute inset-y-0 right-0 w-[54%] z-0 overflow-hidden"
      >
        <div
          className="absolute inset-0 opacity-45"
          style={{
            background:
              'linear-gradient(122deg, rgba(250,248,243,0) 18%, rgba(255,253,248,0.82) 48%, rgba(250,248,243,0) 78%)',
          }}
        />

        {/* Bespoke Coat Pattern-Drafting Chalk Curves & Tailor Measure Ticks SVG */}
        <svg
          viewBox="0 0 720 820"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="absolute inset-0 w-full h-full opacity-[0.62]"
          preserveAspectRatio="xMidYMid slice"
        >
          {/* Architectural vertical drafting datum */}
          <line x1="120" y1="70" x2="120" y2="790" stroke="#9B7843" strokeOpacity="0.22" strokeWidth="0.9" />
          <line x1="70" y1="158" x2="660" y2="158" stroke="#9B7843" strokeOpacity="0.16" strokeWidth="0.8" strokeDasharray="3 7" />

          {/* Coat shoulder slope & peak lapel roll chalk path */}
          <path
            d="M210 190 C285 205, 360 225, 435 280 C475 310, 495 410, 465 530 C445 610, 465 710, 500 790"
            stroke="#9B7843"
            strokeOpacity="0.28"
            strokeWidth="1.05"
            strokeDasharray="6 6"
          />
          {/* Armhole scye draft curve */}
          <path
            d="M150 325 C205 265, 295 255, 345 315 C385 362, 375 450, 325 495"
            stroke="#9B7843"
            strokeOpacity="0.24"
            strokeWidth="0.95"
          />
          {/* Subtle pattern compass construction arc */}
          <circle cx="430" cy="400" r="245" stroke="#9B7843" strokeOpacity="0.14" strokeWidth="0.8" strokeDasharray="2 8" />

          {/* Tailor crosshairs */}
          <path d="M114 158H126M120 152V164" stroke="#9B7843" strokeOpacity="0.45" strokeWidth="1" />
          <path d="M204 190H216M210 184V196" stroke="#9B7843" strokeOpacity="0.4" strokeWidth="1" />

          {/* Outer right bespoke cutting scale ticks */}
          <line x1="686" y1="130" x2="686" y2="750" stroke="#9B7843" strokeOpacity="0.2" strokeWidth="0.8" />
          {[160, 220, 280, 340, 400, 460, 520, 580, 640, 700].map((yPos) => (
            <line
              key={yPos}
              x1={yPos % 120 === 40 ? 672 : 678}
              y1={yPos}
              x2={686}
              y2={yPos}
              stroke="#9B7843"
              strokeOpacity="0.32"
              strokeWidth="0.9"
            />
          ))}
        </svg>
      </div>

      <div className="relative z-10 w-full flex-1 flex items-end mx-auto max-w-[1380px] px-4 sm:px-8">
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-4 items-end">
          {/* Left Editorial Conversion & Craft Story Column */}
          <div className="lg:col-span-6 xl:col-span-6 relative z-20 pt-1 pb-4 lg:self-center lg:py-8">
            <div className="relative sm:pl-6">
              {/* Vertical 1px Antique-Gold Plumb Thread Connecting Narrative to Action */}
              <div
                aria-hidden="true"
                className="hidden sm:block pointer-events-none absolute left-0 top-1 bottom-2 w-[1px] bg-gradient-to-b from-[#9B7843]/75 via-[#9B7843]/28 to-transparent"
              >
                <span className="absolute -left-[2.5px] top-1.5 w-[6px] h-[6px] rounded-full bg-[#9B7843]" />
              </div>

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
              <p className="mt-4 sm:mt-5 max-w-[505px] font-sans-ui text-[14px] sm:text-[15.5px] leading-[1.68] text-[#575048]">
                Drafted from{' '}
                <strong className="font-medium text-[#1A1714]">30+ posture measurements</strong> over
                floating horsehair canvas and 45+ imported Biella, Huddersfield, Irish &amp;
                Japanese bolts—backed by a{' '}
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
              <div className="mt-7 sm:mt-8 pt-5 border-t border-[#1A1714]/12 grid grid-cols-4 gap-x-3 sm:gap-x-5 max-w-[565px]">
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

              {/* Interactive Scroll-Hook Chapter Index */}
              <div className="mt-5 sm:mt-6 pt-3.5 border-t border-[#1A1714]/8 flex flex-wrap items-center gap-x-3.5 sm:gap-x-4 gap-y-2 max-w-[600px]">
                <span className="font-sans-ui text-[9px] font-semibold uppercase tracking-[0.18em] text-[#9B7843] whitespace-nowrap">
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
          </div>

          {/* Right Creative Bespoke Atelier Showcase Stage */}
          <div className="lg:col-span-6 xl:col-span-6 relative self-end flex flex-col items-center lg:items-end">
            {/* Mobile-only clean Plate Switcher tucked above backdrop */}
            <div className="lg:hidden flex items-center justify-center gap-4 pb-3 z-30">
              {HERO_PLATES.map((plate) => {
                const isSelected = plate.id === activePlate;
                return (
                  <button
                    key={plate.id}
                    type="button"
                    onClick={() => setActivePlate(plate.id)}
                    className={`inline-flex items-center gap-1.5 pb-0.5 font-sans-ui text-[10px] uppercase tracking-[0.16em] border-b transition-colors cursor-pointer ${
                      isSelected
                        ? 'border-[#9B7843] text-[#1A1714] font-semibold'
                        : 'border-transparent text-[#7B7368] hover:text-[#1A1714]'
                    }`}
                  >
                    <span className="font-serif-editorial italic text-[12px] text-[#9B7843]">
                      {plate.num}
                    </span>
                    <span>{plate.shortLabel}</span>
                  </button>
                );
              })}
            </div>

            <div className="relative w-full max-w-[560px] lg:max-w-[650px] flex justify-center lg:justify-end items-end pt-4 lg:pt-6">
              {/* Soft Feathered Sunlit Studio Gallery Halo Behind Silhouette */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-10 lg:left-[18%] lg:right-2 top-[8%] bottom-[4%] rounded-t-[280px] bg-[radial-gradient(ellipse_at_50%_42%,rgba(255,253,249,0.92)_0%,rgba(241,232,217,0.45)_55%,transparent_80%)] blur-xl z-0"
              />

              {/* Monumental Two-Tier Blurred "MARK MAN / TAILORS" Editorial Backdrop */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-1 sm:top-0 lg:top-2 inset-x-0 lg:left-[10%] lg:right-0 z-0 flex flex-col items-center select-none"
              >
                <span className="font-serif-editorial font-light tracking-[-0.03em] text-[clamp(3rem,10.5vw,5rem)] lg:text-[clamp(3.6rem,5.9vw,6.4rem)] leading-[0.84] text-[#1A1714]/[0.115] blur-[1.5px] whitespace-nowrap">
                  MARK MAN
                </span>
                <span className="mt-1 sm:mt-1.5 font-serif-editorial italic font-light tracking-[0.3em] sm:tracking-[0.34em] text-[clamp(1.75rem,5.6vw,2.8rem)] lg:text-[clamp(2.1rem,3.45vw,3.85rem)] leading-[0.9] text-[#9B7843]/[0.24] blur-[1.2px] whitespace-nowrap">
                  TAILORS
                </span>
              </div>

              {/* Static Circular Savile House Typographic Craft Seal SVG (Pure Vector Watermark on Studio Wall) */}
              <div
                aria-hidden="true"
                className="pointer-events-none hidden xl:flex absolute left-[2%] top-[24%] z-10 flex-col items-center select-none"
              >
                <svg
                  width="92"
                  height="92"
                  viewBox="0 0 100 100"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="opacity-70"
                >
                  <defs>
                    <path
                      id="heroAtelierSealPath"
                      d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0"
                    />
                  </defs>
                  <circle cx="50" cy="50" r="45" stroke="#9B7843" strokeOpacity="0.34" strokeWidth="0.8" />
                  <circle cx="50" cy="50" r="24" stroke="#9B7843" strokeOpacity="0.26" strokeWidth="0.7" strokeDasharray="2 3" />
                  <text
                    fill="#7B7368"
                    fontSize="5.8"
                    fontWeight="600"
                    letterSpacing="1.65"
                    className="font-sans-ui uppercase"
                  >
                    <textPath href="#heroAtelierSealPath" startOffset="2%">
                      FLOATING CANVAS · HAND-FELLED · BESPOKE ·
                    </textPath>
                  </text>
                  {/* Tiny crossed tailor needle motif at center */}
                  <line x1="42" y1="58" x2="58" y2="42" stroke="#9B7843" strokeWidth="1" strokeLinecap="round" />
                  <line x1="42" y1="42" x2="58" y2="58" stroke="#1A1714" strokeOpacity="0.45" strokeWidth="0.9" strokeLinecap="round" />
                </svg>
              </div>

              {/* Desktop Minimal Bare-Typography Look Selector Tucked Cleanly in Lower-Left Studio Margin */}
              <div className="hidden lg:flex flex-col items-start gap-2.5 absolute left-0 bottom-6 z-30">
                <p className="font-sans-ui text-[8.5px] font-semibold uppercase tracking-[0.2em] text-[#9B7843]">
                  Editorial Cuts
                </p>
                <div className="flex flex-col items-start gap-2">
                  {HERO_PLATES.map((plate) => {
                    const isSelected = plate.id === activePlate;
                    return (
                      <button
                        key={plate.id}
                        type="button"
                        onClick={() => setActivePlate(plate.id)}
                        className="group text-left cursor-pointer focus:outline-none"
                      >
                        <span
                          className={`inline-flex items-center gap-2 font-sans-ui text-[10px] uppercase tracking-[0.14em] transition-colors ${
                            isSelected
                              ? 'font-semibold text-[#1A1714]'
                              : 'font-medium text-[#7B7368] group-hover:text-[#1A1714]'
                          }`}
                        >
                          <span
                            className={`w-1.5 h-1.5 rounded-full transition-colors ${
                              isSelected ? 'bg-[#9B7843]' : 'bg-[#1A1714]/20'
                            }`}
                          />
                          <span>
                            {plate.num} · {plate.shortLabel}
                          </span>
                        </span>
                        <span
                          className={`block pl-3.5 font-serif-editorial italic text-[12px] transition-colors ${
                            isSelected ? 'text-[#9B7843]' : 'text-[#7B7368]/75'
                          }`}
                        >
                          {plate.clothCredit}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Grounded Transparent Bespoke Model Cutout Stack (Seamless Opacity Dissolve, Zero Frame/Border) */}
              <div className="relative z-20 lg:pl-[14%] flex justify-center lg:justify-end items-end w-full">
                {HERO_PLATES.map((plate) => {
                  const isActive = plate.id === activePlate;
                  return (
                    <PictureImage
                      key={plate.id}
                      src={assetUrl(plate.image)}
                      alt={plate.alt}
                      fetchPriority={plate.id === 'suiting' ? 'high' : 'low'}
                      decoding="async"
                      aria-hidden={!isActive}
                      className={`w-auto max-w-full h-[420px] sm:h-[530px] lg:h-[calc(100svh-166px)] max-h-[730px] object-contain object-bottom select-none transition-opacity duration-300 ${
                        isActive
                          ? 'relative opacity-100 pointer-events-auto'
                          : 'absolute bottom-0 right-0 opacity-0 pointer-events-none'
                      }`}
                      style={{
                        maskImage:
                          'linear-gradient(to bottom, #000 0%, #000 89%, rgba(0, 0, 0, 0.56) 96%, transparent 100%)',
                        WebkitMaskImage:
                          'linear-gradient(to bottom, #000 0%, #000 89%, rgba(0, 0, 0, 0.56) 96%, transparent 100%)',
                      }}
                    />
                  );
                })}
              </div>

              {/* Ultra-Subtle Editorial Mill Attribution Line Beside Outer Right Drafting Ticks (No box/card) */}
              <div
                aria-hidden="true"
                className="pointer-events-none hidden xl:block absolute right-1 bottom-6 z-20 text-right select-none"
              >
                <p className="font-serif-editorial italic text-[12px] text-[#7B7368]">
                  {currentPlate.clothCredit}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
