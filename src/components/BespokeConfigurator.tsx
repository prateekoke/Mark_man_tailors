import React, { useState } from 'react';
import { ArrowUpRight, Check, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';
import {
  assetUrl,
  CONFIGURATOR_CLOTHS,
  CONFIGURATOR_LAPELS,
  CONFIGURATOR_SHADES,
  CONFIGURATOR_SILHOUETTES,
} from '../data/atelierData';

interface BespokeConfiguratorProps {
  onSendConfigBrief: (summary: string) => void;
}

const SILHOUETTE_IMAGE_MAP: Record<string, string> = {
  bandhgala: assetUrl('images/hero-gentleman.jpg'),
  'double-breasted': assetUrl('images/occasion-office.jpg'),
  sherwani: assetUrl('images/occasion-wedding.jpg'),
  'three-piece': assetUrl('images/occasion-farewell.jpg'),
  'nehru-kurta': assetUrl('images/occasion-festive.jpg'),
};

/**
 * Vonder-inspired Interactive Studio Configurator ("Style leads. Tailoring completes it.")
 * Allows clients to pair silhouette, imported mill cloth, shade swatch, and collar/lapel cut
 * before sending a pre-filled brief directly to Mahesh Gupta.
 */
export const BespokeConfigurator: React.FC<BespokeConfiguratorProps> = ({ onSendConfigBrief }) => {
  const [silhouetteIdx, setSilhouetteIdx] = useState(0);
  const [clothId, setClothId] = useState(CONFIGURATOR_CLOTHS[0].id);
  const [shadeId, setShadeId] = useState(CONFIGURATOR_SHADES[0].id);
  const [lapelId, setLapelId] = useState(CONFIGURATOR_LAPELS[1].id);

  const activeSilhouette = CONFIGURATOR_SILHOUETTES[silhouetteIdx];
  const activeCloth = CONFIGURATOR_CLOTHS.find((c) => c.id === clothId) ?? CONFIGURATOR_CLOTHS[0];
  const activeShade = CONFIGURATOR_SHADES.find((s) => s.id === shadeId) ?? CONFIGURATOR_SHADES[0];
  const activeLapel = CONFIGURATOR_LAPELS.find((l) => l.id === lapelId) ?? CONFIGURATOR_LAPELS[0];

  const cycleSilhouette = (dir: -1 | 1) => {
    setSilhouetteIdx((prev) => (prev + dir + CONFIGURATOR_SILHOUETTES.length) % CONFIGURATOR_SILHOUETTES.length);
  };

  const handleCommission = () => {
    const brief = `Custom Configuration: ${activeSilhouette.name} in ${activeCloth.name} (${activeCloth.origin}, ${activeCloth.gsm}), Shade: ${activeShade.name}, Collar/Lapel: ${activeLapel.name}. Estimated ${activeSilhouette.fittings} fittings / ${activeSilhouette.baseDays} days.`;
    onSendConfigBrief(brief);
  };

  return (
    <section
      id="configurator"
      className="scroll-mt-24 py-20 sm:py-28 px-4 sm:px-8 bg-[#F3EFE6]/70 border-y border-[#1A1714]/10"
    >
      <div className="mx-auto max-w-[1380px]">
        {/* Centered Header (Vonder Section 4 discipline) */}
        <div className="text-center max-w-[740px] mx-auto mb-12 sm:mb-14">
          <p className="font-sans-ui text-[10.5px] font-semibold uppercase tracking-[0.22em] text-[#9B7843] mb-3">
            Interactive Bespoke Studio · Live Specification
          </p>
          <h2 className="font-serif-editorial text-[2.6rem] sm:text-[3.75rem] leading-[1.03] tracking-[-0.02em] text-[#1A1714]">
            Cloth leads.{' '}
            <span className="italic font-light text-[#9B7843]">Cut completes it.</span>
          </h2>
          <p className="mt-4 font-sans-ui text-[12px] sm:text-[13px] font-semibold uppercase tracking-[0.18em] text-[#7B7368]">
            Bespoke Pattern · Floating Canvas · Hand-Felled Lapels · Imported Bolts
          </p>
        </div>

        {/* Interactive Stage */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Studio Preview Card */}
          <div className="lg:col-span-5 flex flex-col rounded-[2rem] bg-[#FAF8F3] border border-[#1A1714]/10 p-4 sm:p-5 shadow-[0_24px_60px_-24px_rgba(26,23,20,0.12)]">
            <div className="relative flex-1 min-h-[380px] rounded-[1.5rem] overflow-hidden bg-[#EAE3D5]">
              <img
                src={SILHOUETTE_IMAGE_MAP[activeSilhouette.id]}
                alt={activeSilhouette.name}
                className="w-full h-full object-cover object-top transition-all duration-500"
              />
              {/* Subtle Live Swatch Tint Chip */}
              <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 rounded-full bg-[#FAF8F3]/92 backdrop-blur-md border border-[#1A1714]/10 px-3.5 py-1.5 font-sans-ui text-[10px] font-semibold uppercase tracking-[0.16em] text-[#1A1714]">
                  <Sparkles className="w-3 h-3 text-[#9B7843]" />
                  {activeSilhouette.tag}
                </span>

                <span className="inline-flex items-center gap-2 rounded-full bg-[#FAF8F3]/92 backdrop-blur-md border border-[#1A1714]/10 px-3 py-1.5 font-sans-ui text-[10px] font-semibold uppercase tracking-[0.12em] text-[#1A1714]">
                  <span
                    className="w-3 h-3 rounded-full border border-[#1A1714]/20"
                    style={{ backgroundColor: activeShade.hex }}
                  />
                  {activeShade.name}
                </span>
              </div>

              {/* Bottom Live Spec Bar */}
              <div className="absolute inset-x-3 bottom-3 rounded-2xl bg-[#FAF8F3]/94 backdrop-blur-md border border-[#1A1714]/10 p-4">
                <div className="flex items-end justify-between gap-3">
                  <div>
                    <p className="font-sans-ui text-[9.5px] font-semibold uppercase tracking-[0.18em] text-[#9B7843]">
                      Selected Specification
                    </p>
                    <h3 className="font-serif-editorial text-[1.55rem] font-medium text-[#1A1714] leading-tight">
                      {activeSilhouette.name}
                    </h3>
                    <p className="font-sans-ui text-[12px] text-[#575048] mt-0.5">
                      {activeCloth.name} · {activeLapel.name}
                    </p>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="font-serif-editorial text-[1.45rem] font-medium text-[#1A1714] leading-none">
                      {activeSilhouette.baseDays}d
                    </p>
                    <p className="font-sans-ui text-[9.5px] font-semibold uppercase tracking-[0.14em] text-[#7B7368] mt-1">
                      {activeSilhouette.fittings} Fittings
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Modular Bento Pill Controls (Vonder Section 4 Style) */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-5">
            {/* Group 1: Silhouette Stepper + Shade Swatches */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {/* Silhouette Stepper */}
              <div className="rounded-[1.5rem] bg-[#FAF8F3] border border-[#1A1714]/10 p-5">
                <p className="font-sans-ui text-[10px] font-semibold uppercase tracking-[0.2em] text-[#7B7368] mb-3">
                  01 · Silhouette Cut
                </p>
                <div className="flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => cycleSilhouette(-1)}
                    aria-label="Previous silhouette"
                    className="w-10 h-10 rounded-full border border-[#1A1714]/15 bg-[#F3EFE6] flex items-center justify-center text-[#1A1714] hover:border-[#9B7843] transition-colors cursor-pointer shrink-0"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <div className="text-center">
                    <p className="font-serif-editorial text-[1.45rem] font-medium text-[#1A1714]">
                      {activeSilhouette.name}
                    </p>
                    <p className="font-sans-ui text-[10px] uppercase tracking-[0.16em] text-[#9B7843]">
                      {silhouetteIdx + 1} of {CONFIGURATOR_SILHOUETTES.length} House Blocks
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => cycleSilhouette(1)}
                    aria-label="Next silhouette"
                    className="w-10 h-10 rounded-full border border-[#1A1714]/15 bg-[#F3EFE6] flex items-center justify-center text-[#1A1714] hover:border-[#9B7843] transition-colors cursor-pointer shrink-0"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Cloth Shade Swatches */}
              <div className="rounded-[1.5rem] bg-[#FAF8F3] border border-[#1A1714]/10 p-5">
                <div className="flex items-center justify-between mb-3">
                  <p className="font-sans-ui text-[10px] font-semibold uppercase tracking-[0.2em] text-[#7B7368]">
                    02 · Cloth Tone
                  </p>
                  <span className="font-sans-ui text-[11px] font-semibold text-[#1A1714]">
                    {activeShade.name}
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  {CONFIGURATOR_SHADES.map((shade) => {
                    const selected = shade.id === shadeId;
                    return (
                      <button
                        key={shade.id}
                        type="button"
                        onClick={() => setShadeId(shade.id)}
                        aria-label={`Select shade ${shade.name}`}
                        title={shade.name}
                        className={`relative w-9 h-9 rounded-full transition-transform duration-200 cursor-pointer flex items-center justify-center ${
                          selected
                            ? 'ring-2 ring-[#9B7843] ring-offset-2 ring-offset-[#FAF8F3] scale-105'
                            : 'hover:scale-105 border border-[#1A1714]/20'
                        }`}
                        style={{ backgroundColor: shade.hex }}
                      >
                        {selected && (
                          <Check
                            className={`w-3.5 h-3.5 ${
                              shade.id === 'ivory' || shade.id === 'sand'
                                ? 'text-[#1A1714]'
                                : 'text-[#FAF8F3]'
                            }`}
                          />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Group 2: Imported Mill Cloth Selection */}
            <div className="rounded-[1.5rem] bg-[#FAF8F3] border border-[#1A1714]/10 p-5">
              <p className="font-sans-ui text-[10px] font-semibold uppercase tracking-[0.2em] text-[#7B7368] mb-3.5">
                03 · Imported Mill Fabric
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                {CONFIGURATOR_CLOTHS.map((cloth) => {
                  const selected = cloth.id === clothId;
                  return (
                    <button
                      key={cloth.id}
                      type="button"
                      onClick={() => setClothId(cloth.id)}
                      className={`text-left rounded-xl p-3 border transition-all duration-200 cursor-pointer ${
                        selected
                          ? 'bg-[#F3EFE6] border-[#9B7843] shadow-xs'
                          : 'bg-[#FAF8F3] border-[#1A1714]/10 hover:border-[#1A1714]/30'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-1">
                        <span className="font-sans-ui text-[9.5px] font-semibold uppercase tracking-[0.15em] text-[#9B7843]">
                          {cloth.origin} · {cloth.gsm}
                        </span>
                        {selected && <span className="w-1.5 h-1.5 rounded-full bg-[#9B7843]" />}
                      </div>
                      <p className="font-serif-editorial text-[1.12rem] font-medium text-[#1A1714] mt-1 leading-snug">
                        {cloth.name}
                      </p>
                      <p className="font-sans-ui text-[11px] text-[#7B7368] mt-0.5">
                        {cloth.drape}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Group 3: Collar / Lapel & Brief Action */}
            <div className="rounded-[1.5rem] bg-[#FAF8F3] border border-[#1A1714]/10 p-5">
              <p className="font-sans-ui text-[10px] font-semibold uppercase tracking-[0.2em] text-[#7B7368] mb-3.5">
                04 · Collar & Lapel Architecture
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mb-5">
                {CONFIGURATOR_LAPELS.map((lapel) => {
                  const selected = lapel.id === lapelId;
                  return (
                    <button
                      key={lapel.id}
                      type="button"
                      onClick={() => setLapelId(lapel.id)}
                      className={`text-left rounded-xl p-3 border transition-all cursor-pointer ${
                        selected
                          ? 'bg-[#1A1714] text-[#FAF8F3] border-[#1A1714]'
                          : 'bg-[#F3EFE6]/60 text-[#1A1714] border-[#1A1714]/10 hover:border-[#9B7843]'
                      }`}
                    >
                      <p className="font-sans-ui text-[11px] font-semibold leading-snug">
                        {lapel.name}
                      </p>
                      <p
                        className={`font-sans-ui text-[10px] mt-1 ${
                          selected ? 'text-[#FAF8F3]/75' : 'text-[#7B7368]'
                        }`}
                      >
                        {lapel.note}
                      </p>
                    </button>
                  );
                })}
              </div>

              <div className="pt-4 border-t border-[#1A1714]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p className="font-sans-ui text-[12.5px] text-[#575048]">
                  Ready to reserve cloth bolts or adjust details with{' '}
                  <strong className="text-[#1A1714] font-semibold">Mahesh Gupta</strong>?
                </p>
                <button
                  type="button"
                  onClick={handleCommission}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#1A1714] px-6 py-3 font-sans-ui text-[11px] font-semibold uppercase tracking-[0.16em] text-[#FAF8F3] hover:bg-[#9B7843] transition-colors cursor-pointer shrink-0"
                >
                  <span>Brief This Configuration</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
