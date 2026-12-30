import React from 'react';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import { IMPORTED_FABRICS } from '../data/atelierData';
import { MagneticWrap, SpotlightCard } from './ui/LuxuryPrimitives';

interface ImportedFabricsSectionProps {
  onOpenModal: (mode: 'booking' | 'call' | 'custom' | 'swatches', prefill?: string) => void;
}

export const ImportedFabricsSection: React.FC<ImportedFabricsSectionProps> = ({ onOpenModal }) => {
  return (
    <section
      id="fabrics"
      className="scroll-mt-24 py-20 sm:py-28 px-4 sm:px-8 bg-[#F3EFE6]/55 border-b border-[#1A1714]/10"
    >
      <div className="mx-auto max-w-[1380px]">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-[#1A1714]/12">
          <div className="max-w-[600px]">
            <p className="font-sans-ui text-[10.5px] font-semibold uppercase tracking-[0.22em] text-[#9B7843] mb-3">
              Imported Cloth · Mill Direct
            </p>
            <h2 className="font-serif-editorial text-[2.6rem] sm:text-[3.5rem] leading-[1.03] tracking-[-0.02em] text-[#1A1714]">
              Sourced at the mill,{' '}
              <span className="italic font-light text-[#9B7843]">not the market.</span>
            </h2>
          </div>
          <p className="max-w-[440px] font-sans-ui text-[14.5px] leading-relaxed text-[#575048]">
            We curate bolts directly from European, British, Irish, and Japanese heritage mills.
            Every roll is inspected for weave density, breathability, and drape before reaching our
            cutting table.
          </p>
        </div>

        {/* 4 Mill Cards + 1 Luminous Champagne Concierge Card with Warm Spotlight Illumination */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-5">
          {IMPORTED_FABRICS.map((fabric) => (
            <SpotlightCard
              key={fabric.id}
              className="group flex flex-col justify-between rounded-[1.5rem] bg-[#FAF8F3] border border-[#1A1714]/10 p-5 hover:border-[#9B7843]/55 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_24px_55px_-20px_rgba(26,23,20,0.16)]"
            >
              <div>
                {/* Tactile Multi-Layer Woven Swatch Block */}
                <div
                  className="relative h-36 w-full rounded-2xl mb-5 overflow-hidden border border-[#1A1714]/12 shadow-inner"
                  style={{ backgroundColor: fabric.swatchHex }}
                >
                  <div
                    className="absolute inset-0 opacity-30 transition-transform duration-700 group-hover:scale-105"
                    style={{
                      backgroundImage:
                        fabric.id === 'harris-tweed'
                          ? 'repeating-linear-gradient(45deg, rgba(255,255,255,0.2) 0px, rgba(255,255,255,0.2) 1px, transparent 1px, transparent 6px), repeating-linear-gradient(-45deg, rgba(0,0,0,0.22) 0px, rgba(0,0,0,0.22) 1px, transparent 1px, transparent 6px)'
                          : fabric.id === 'huddersfield-barathea'
                          ? 'radial-gradient(rgba(255,255,255,0.2) 1px, transparent 1px), radial-gradient(rgba(0,0,0,0.25) 1px, transparent 1px)'
                          : 'repeating-linear-gradient(45deg, rgba(255,255,255,0.22) 0px, rgba(255,255,255,0.22) 1px, transparent 1px, transparent 5px)',
                      backgroundSize: fabric.id === 'huddersfield-barathea' ? '8px 8px' : undefined,
                    }}
                  />
                  {/* Diagonal Subtle Sheen Reflection */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-black/15 via-transparent to-white/20"
                  />
                  <span className="absolute top-3 left-3 rounded-full bg-[#FAF8F3]/94 backdrop-blur-xs px-2.5 py-1 font-sans-ui text-[9px] font-semibold uppercase tracking-[0.16em] text-[#1A1714]">
                    {fabric.tag}
                  </span>
                  <span className="absolute bottom-3 right-3 rounded-full bg-[#FAF8F3]/94 backdrop-blur-xs px-2.5 py-1 font-sans-ui text-[9px] font-semibold uppercase tracking-[0.14em] text-[#575048]">
                    {fabric.weavePattern}
                  </span>
                </div>

                <p className="font-sans-ui text-[9.5px] font-semibold uppercase tracking-[0.18em] text-[#9B7843]">
                  {fabric.origin}
                </p>
                <h3 className="mt-1.5 font-serif-editorial text-[1.45rem] font-medium text-[#1A1714] leading-snug">
                  {fabric.name}
                </h3>
                <p className="mt-2 font-sans-ui text-[13px] leading-relaxed text-[#575048]">
                  {fabric.description}
                </p>
              </div>

              <div className="mt-5 pt-3.5 border-t border-[#1A1714]/10 space-y-2.5">
                <div className="flex items-center justify-between font-sans-ui text-[11px] font-semibold text-[#575048]">
                  <span>{fabric.weight}</span>
                  <span className="text-[#9B7843]">{fabric.season}</span>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    onOpenModal(
                      'swatches',
                      `Swatch inquiry for ${fabric.name} (${fabric.origin}, ${fabric.weight})`
                    )
                  }
                  className="inline-flex items-center gap-1 font-sans-ui text-[10px] font-semibold uppercase tracking-[0.15em] text-[#1A1714] hover:text-[#9B7843] transition-colors cursor-pointer"
                >
                  <span className="border-b border-[#1A1714]/25 pb-0.5">Sample Bolt</span>
                  <ArrowUpRight className="w-3 h-3 text-[#9B7843]" />
                </button>
              </div>
            </SpotlightCard>
          ))}

          {/* Luminous Champagne Swatch Concierge Card */}
          <SpotlightCard className="flex flex-col justify-between rounded-[1.5rem] bg-gradient-to-br from-[#F7F1E3] via-[#F2E9D7] to-[#EADEC7] border border-[#9B7843]/45 p-6 shadow-[0_22px_55px_-20px_rgba(155,120,67,0.28)]">
            <div>
              <div className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#FAF8F3] border border-[#9B7843]/35 text-[#9B7843] mb-5 shadow-xs">
                <Sparkles className="w-4 h-4" />
              </div>
              <p className="font-sans-ui text-[9.5px] font-semibold uppercase tracking-[0.2em] text-[#9B7843]">
                Atelier Swatch Desk
              </p>
              <h3 className="mt-2 font-serif-editorial text-[1.7rem] font-medium text-[#1A1714] leading-[1.15]">
                Unsure which cloth drapes best for your build?
              </h3>
              <p className="mt-3 font-sans-ui text-[13px] leading-relaxed text-[#575048]">
                Tell us the season, venue, and occasion. Mahesh Gupta curates six imported cloth
                recommendations tailored to your complexion and frame.
              </p>
            </div>

            <MagneticWrap className="w-full mt-6" strength={0.1}>
              <button
                type="button"
                onClick={() => onOpenModal('swatches')}
                className="luxury-sheen w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#1A1714] px-4 py-3 font-sans-ui text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#FAF8F3] hover:bg-[#9B7843] transition-colors cursor-pointer"
              >
                <span>Request Swatches</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </MagneticWrap>
          </SpotlightCard>
        </div>
      </div>
    </section>
  );
};
