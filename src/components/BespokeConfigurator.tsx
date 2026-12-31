import React, { useState } from 'react';
import {
  ArrowUpRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Eye,
  Layers,
  Maximize2,
  Sparkles,
} from 'lucide-react';
import {
  assetUrl,
  CONFIGURATOR_CLOTHS,
  CONFIGURATOR_LAPELS,
  CONFIGURATOR_SHADES,
  CONFIGURATOR_SILHOUETTES,
} from '../data/atelierData';
import { PictureImage } from './PictureImage';
import { ClothOpticalLens } from './ui/LuxuryPrimitives';
import { trackEvent } from '../utils/analytics';

interface BespokeConfiguratorProps {
  onSendConfigBrief: (summary: string) => void;
}

type StudioAngleId = 'front' | 'stance' | 'lapel' | 'craft' | 'macro';

const STUDIO_ANGLES: {
  id: StudioAngleId;
  code: string;
  label: string;
  caption: string;
  transformClass: string;
}[] = [
  {
    id: 'front',
    code: '01',
    label: 'Full Look',
    caption: 'Complete silhouette, shoulder balance & proportion',
    transformClass: 'scale-100 object-top',
  },
  {
    id: 'stance',
    code: '02',
    label: 'Shoulder & Stance',
    caption: 'Upper chest drape, armhole pitch & collar hug',
    transformClass: 'scale-[1.22] origin-[50%_18%]',
  },
  {
    id: 'lapel',
    code: '03',
    label: 'Collar & Lapel',
    caption: 'Neck-down focus on collar/lapel roll & button stance',
    transformClass: 'scale-[1.58] origin-[50%_26%] object-top',
  },
  {
    id: 'craft',
    code: '04',
    label: 'Tailoring Craft',
    caption: 'Hand-felled lapel edge, pick-stitching & brass shears',
    transformClass: 'scale-100 object-center',
  },
  {
    id: 'macro',
    code: '05',
    label: 'Cloth Macro & Spec',
    caption: '12× woven textile close-up & full mill specification',
    transformClass: 'scale-100 object-center',
  },
];

/**
 * Architectural SVG Silhouette Schematic for the 4 Collar / Lapel Architectures
 */
const LapelSchematic: React.FC<{ lapelId: string; shadeHex: string }> = ({
  lapelId,
  shadeHex,
}) => (
  <svg
    width="56"
    height="56"
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    className="shrink-0"
  >
    <rect
      x="1"
      y="1"
      width="62"
      height="62"
      rx="12"
      fill="#FAF8F3"
      stroke="rgba(26,23,20,0.12)"
    />
    <path d="M24 14L32 34L40 14" stroke="#9B7843" strokeWidth="1.2" />
    {lapelId === 'peak' && (
      <>
        <path
          d="M15 18L24 14L32 38L16 30L21 23L15 18Z"
          fill={shadeHex}
          fillOpacity="0.22"
          stroke="#1A1714"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
        <path
          d="M49 18L40 14L32 38L48 30L43 23L49 18Z"
          fill={shadeHex}
          fillOpacity="0.22"
          stroke="#1A1714"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
      </>
    )}
    {lapelId === 'mandarin' && (
      <>
        <path
          d="M21 15C21 12 43 12 43 15V22C43 24 21 24 21 22V15Z"
          fill={shadeHex}
          fillOpacity="0.22"
          stroke="#1A1714"
          strokeWidth="1.4"
        />
        <line x1="32" y1="23" x2="32" y2="50" stroke="#1A1714" strokeWidth="1.4" />
        <circle cx="32" cy="30" r="1.4" fill="#9B7843" />
        <circle cx="32" cy="39" r="1.4" fill="#9B7843" />
      </>
    )}
    {lapelId === 'shawl' && (
      <>
        <path
          d="M23 14C17 20 18 32 32 42C46 32 47 20 41 14"
          fill={shadeHex}
          fillOpacity="0.22"
          stroke="#1A1714"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <line x1="32" y1="42" x2="32" y2="52" stroke="#1A1714" strokeWidth="1.4" />
      </>
    )}
    {lapelId === 'notch' && (
      <>
        <path
          d="M17 17L24 14L32 38L19 32L22 26L17 23V17Z"
          fill={shadeHex}
          fillOpacity="0.22"
          stroke="#1A1714"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
        <path
          d="M47 17L40 14L32 38L45 32L42 26L47 23V17Z"
          fill={shadeHex}
          fillOpacity="0.22"
          stroke="#1A1714"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
      </>
    )}
  </svg>
);

export const BespokeConfigurator: React.FC<BespokeConfiguratorProps> = ({ onSendConfigBrief }) => {
  const [silhouetteIdx, setSilhouetteIdx] = useState(0);
  const [clothId, setClothId] = useState(CONFIGURATOR_CLOTHS[0].id);
  const [shadeId, setShadeId] = useState(CONFIGURATOR_SHADES[0].id);
  const [lapelId, setLapelId] = useState(CONFIGURATOR_LAPELS[1].id);
  const [angleIdx, setAngleIdx] = useState(0);
  const [lensZoom, setLensZoom] = useState<number>(2.6);

  const activeSilhouette = CONFIGURATOR_SILHOUETTES[silhouetteIdx];
  const activeCloth = CONFIGURATOR_CLOTHS.find((c) => c.id === clothId) ?? CONFIGURATOR_CLOTHS[0];
  const activeShade = CONFIGURATOR_SHADES.find((s) => s.id === shadeId) ?? CONFIGURATOR_SHADES[0];
  const activeLapel = CONFIGURATOR_LAPELS.find((l) => l.id === lapelId) ?? CONFIGURATOR_LAPELS[0];
  const activeAngle = STUDIO_ANGLES[angleIdx];

  const isSilkOrVelvet = clothId === 'como-velvet' || clothId === 'banarasi-silk';

  const selectSilhouetteByIdx = (nextIdx: number) => {
    const next = CONFIGURATOR_SILHOUETTES[nextIdx];
    setSilhouetteIdx(nextIdx);
    setShadeId(next.nativeShade);
    setClothId(next.nativeCloth);
    setLapelId(next.nativeLapel);
    if (angleIdx === 3 || angleIdx === 4) setAngleIdx(0);
  };

  const cycleSilhouette = (dir: -1 | 1) => {
    const nextIdx =
      (silhouetteIdx + dir + CONFIGURATOR_SILHOUETTES.length) % CONFIGURATOR_SILHOUETTES.length;
    selectSilhouetteByIdx(nextIdx);
  };

  const handleSelectShade = (nextShadeId: string) => {
    setShadeId(nextShadeId);
    const shade = CONFIGURATOR_SHADES.find((s) => s.id === nextShadeId);
    if (shade) {
      const targetIdx = CONFIGURATOR_SILHOUETTES.findIndex((s) => s.id === shade.silhouetteId);
      if (targetIdx !== -1) {
        setSilhouetteIdx(targetIdx);
        setClothId(CONFIGURATOR_SILHOUETTES[targetIdx].nativeCloth);
        setLapelId(CONFIGURATOR_SILHOUETTES[targetIdx].nativeLapel);
      }
    }
    if (angleIdx === 3) setAngleIdx(0);
  };

  const handleSelectLapel = (nextLapelId: string) => {
    setLapelId(nextLapelId);
    const lapel = CONFIGURATOR_LAPELS.find((l) => l.id === nextLapelId);
    if (lapel) {
      const targetIdx = CONFIGURATOR_SILHOUETTES.findIndex((s) => s.id === lapel.silhouetteId);
      if (targetIdx !== -1) {
        setSilhouetteIdx(targetIdx);
        setClothId(CONFIGURATOR_SILHOUETTES[targetIdx].nativeCloth);
        setShadeId(CONFIGURATOR_SILHOUETTES[targetIdx].nativeShade);
      }
    }
    setAngleIdx(2); // Smoothly showcase Collar & Lapel angle
  };

  const cycleAngle = (dir: -1 | 1) => {
    setAngleIdx((prev) => (prev + dir + STUDIO_ANGLES.length) % STUDIO_ANGLES.length);
  };

  const handleCommission = () => {
    trackEvent('configurator_commission_brief', {
      silhouette: activeSilhouette.name,
      cloth: activeCloth.name,
      shade: activeShade.name,
      lapel: activeLapel.name,
    });
    const brief = `Custom Configuration: ${activeSilhouette.name} in ${activeCloth.name} (${activeCloth.origin}, ${activeCloth.gsm}, ${activeCloth.weave}), Colour: ${activeShade.name}, Collar/Lapel: ${activeLapel.name} (${activeLapel.width}). Estimated ${activeSilhouette.fittings} fittings / ${activeSilhouette.baseDays} days.`;
    onSendConfigBrief(brief);
  };

  return (
    <section
      id="configurator"
      className="scroll-mt-24 py-20 sm:py-28 px-4 sm:px-8 bg-[#F3EFE6]/70 border-y border-[#1A1714]/10"
    >
      <div className="mx-auto max-w-[1380px]">
        {/* Centered Header */}
        <div className="text-center max-w-[780px] mx-auto mb-12 sm:mb-14">
          <p className="font-sans-ui text-[10.5px] font-semibold uppercase tracking-[0.22em] text-[#9B7843] mb-3">
            Interactive Bespoke Studio · Authentic Lookbook & Cloth Spec
          </p>
          <h2 className="font-serif-editorial text-[2.6rem] sm:text-[3.75rem] leading-[1.03] tracking-[-0.02em] text-[#1A1714]">
            Cloth leads.{' '}
            <span className="italic font-light text-[#9B7843]">Cut completes it.</span>
          </h2>
          <p className="mt-4 font-sans-ui text-[12px] sm:text-[13px] font-semibold uppercase tracking-[0.18em] text-[#7B7368]">
            Choose Garment Colour · Inspect 5 Studio Angles · Explore Macro Cloth Texture & Specs
          </p>
        </div>

        {/* Interactive Stage */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left 5-Angle Multi-View Studio Preview Card */}
          <div className="lg:col-span-5 flex flex-col rounded-[2rem] bg-[#FAF8F3] border border-[#1A1714]/10 p-4 sm:p-5 shadow-[0_24px_60px_-24px_rgba(26,23,20,0.12)]">
            <div className="relative flex-1 min-h-[450px] rounded-[1.5rem] overflow-hidden bg-[#EAE3D5]">
              {activeAngle.id === 'macro' ? (
                /* ANGLE 05: INTERACTIVE OPTICAL LOUPE MACRO CLOTH CLOSE-UP + SPEC SHEET */
                <ClothOpticalLens
                  imageSrc={activeCloth.macroImage}
                  imageAlt={`${activeCloth.name} macro cloth texture in ${activeShade.name}`}
                  tintHex={activeShade.tintHex}
                  brightnessFilter={
                    activeShade.id === 'ivory' || activeShade.id === 'sand'
                      ? 'brightness(1.06) contrast(1.06)'
                      : 'brightness(0.95) contrast(1.12)'
                  }
                  imageScale={1.05}
                  specular={isSilkOrVelvet}
                  zoom={lensZoom}
                  bottomSafeHeight={188}
                  className="w-full h-full isolate overflow-hidden"
                >
                  <PictureImage
                    src={activeCloth.macroImage}
                    alt={`${activeCloth.name} macro cloth texture in ${activeShade.name}`}
                    loading="lazy"
                    className="w-full h-full object-cover scale-105 transition-all duration-500"
                    style={{
                      filter:
                        activeShade.id === 'ivory' || activeShade.id === 'sand'
                          ? 'brightness(1.06) contrast(1.06)'
                          : 'brightness(0.95) contrast(1.12)',
                    }}
                  />
                  <div
                    className="absolute inset-0 transition-colors duration-300"
                    style={{
                      backgroundColor: activeShade.tintHex,
                      mixBlendMode: 'multiply',
                    }}
                  />
                  {isSilkOrVelvet && (
                    <div
                      className="absolute inset-0"
                      style={{
                        background:
                          'radial-gradient(circle at 30% 25%, rgba(255,255,255,0.28), transparent 60%)',
                        mixBlendMode: 'screen',
                      }}
                    />
                  )}

                  {/* Interactive Loupe Magnification Controls + Hover Cue */}
                  <div className="absolute top-14 right-4 z-40 flex items-center gap-1.5 rounded-full bg-[#FAF8F3]/92 backdrop-blur-md border border-[#1A1714]/12 p-1 shadow-sm">
                    <span className="hidden sm:inline px-2 font-sans-ui text-[8.5px] font-semibold uppercase tracking-[0.12em] text-[#575048]">
                      Zoom
                    </span>
                    {[2.2, 2.6, 3.2].map((z) => (
                      <button
                        key={z}
                        type="button"
                        onClick={() => setLensZoom(z)}
                        className={`rounded-full px-2 py-0.5 font-sans-ui text-[9px] font-semibold transition-colors cursor-pointer ${
                          lensZoom === z
                            ? 'bg-[#1A1714] text-[#FAF8F3]'
                            : 'text-[#575048] hover:text-[#1A1714]'
                        }`}
                      >
                        {z}×
                      </button>
                    ))}
                  </div>

                  {/* Embedded Mill Specification Card Inside Close-Up */}
                  <div className="absolute inset-x-3.5 bottom-3.5 z-20 rounded-2xl bg-[#FAF8F3]/95 backdrop-blur-xl border border-[#1A1714]/15 p-4 shadow-2xl">
                    <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-[#1A1714]/10">
                      <div className="flex items-center gap-2">
                        <span
                          className="w-4 h-4 rounded-full border border-[#1A1714]/20 shrink-0"
                          style={{ backgroundColor: activeShade.hex }}
                        />
                        <span className="font-sans-ui text-[10px] font-semibold uppercase tracking-[0.18em] text-[#9B7843]">
                          {activeCloth.origin} · {activeShade.name}
                        </span>
                      </div>
                      <span className="rounded-full bg-[#1A1714] px-2.5 py-0.5 font-sans-ui text-[9.5px] font-semibold uppercase tracking-[0.14em] text-[#FAF8F3]">
                        {activeCloth.gsm}
                      </span>
                    </div>

                    <h3 className="mt-2.5 font-serif-editorial text-[1.5rem] font-medium text-[#1A1714] leading-tight">
                      {activeCloth.name}
                    </h3>

                    <div className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2 font-sans-ui text-[11px]">
                      <div>
                        <span className="block text-[9px] uppercase tracking-[0.14em] text-[#7B7368]">
                          Weave Structure
                        </span>
                        <span className="font-semibold text-[#1A1714]">{activeCloth.weave}</span>
                      </div>
                      <div>
                        <span className="block text-[9px] uppercase tracking-[0.14em] text-[#7B7368]">
                          Fiber & Yarn
                        </span>
                        <span className="font-semibold text-[#1A1714]">{activeCloth.yarn}</span>
                      </div>
                      <div>
                        <span className="block text-[9px] uppercase tracking-[0.14em] text-[#7B7368]">
                          Surface Finish
                        </span>
                        <span className="font-semibold text-[#1A1714]">{activeCloth.sheen}</span>
                      </div>
                      <div>
                        <span className="block text-[9px] uppercase tracking-[0.14em] text-[#7B7368]">
                          Recommended Season
                        </span>
                        <span className="font-semibold text-[#1A1714]">{activeCloth.season}</span>
                      </div>
                    </div>
                  </div>
                </ClothOpticalLens>
              ) : activeAngle.id === 'craft' ? (
                /* ANGLE 04: HAND-FELLED TAILORING DETAIL WITH OPTICAL LOUPE */
                <ClothOpticalLens
                  imageSrc={assetUrl('images/craft-lapel-detail.jpg')}
                  imageAlt={`Hand-felled lapel and Milanese buttonhole for ${activeSilhouette.name}`}
                  zoom={lensZoom}
                  bottomSafeHeight={115}
                  className="w-full h-full overflow-hidden"
                >
                  <PictureImage
                    src={assetUrl('images/craft-lapel-detail.jpg')}
                    alt={`Hand-felled lapel and seam finish for ${activeSilhouette.name}`}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700"
                  />
                  <div className="absolute inset-x-3.5 bottom-3.5 z-20 rounded-2xl bg-[#FAF8F3]/94 backdrop-blur-md border border-[#1A1714]/12 p-4">
                    <p className="font-sans-ui text-[9.5px] font-semibold uppercase tracking-[0.18em] text-[#9B7843]">
                      04 · Hand-Felled Construction & Seam Finish
                    </p>
                    <p className="font-serif-editorial text-[1.35rem] font-medium text-[#1A1714] mt-0.5">
                      {activeLapel.stitch} · {activeCloth.name}
                    </p>
                    <p className="font-sans-ui text-[11.5px] text-[#575048] mt-0.5">
                      {activeSilhouette.fitNote}
                    </p>
                  </div>
                </ClothOpticalLens>
              ) : (
                /* ANGLES 01–03: 100% NATURAL UNTOUCHED EDITORIAL STUDIO PHOTOGRAPHY */
                <>
                  <PictureImage
                    src={activeSilhouette.photo}
                    alt={`${activeSilhouette.name} in ${activeShade.name} — ${activeAngle.label}`}
                    loading="lazy"
                    className={`w-full h-full object-cover transition-all duration-700 ease-out ${activeAngle.transformClass}`}
                  />

                  {/* Floating Mini Macro Cloth Lens Pill */}
                  <button
                    type="button"
                    onClick={() => setAngleIdx(4)}
                    title="Inspect Close-Up Cloth Texture & Spec"
                    className="group/lens absolute bottom-24 right-3.5 z-20 flex items-center gap-2 rounded-full bg-[#FAF8F3]/95 backdrop-blur-md border border-[#1A1714]/15 p-1.5 pr-3 shadow-lg hover:border-[#9B7843] transition-all cursor-pointer"
                  >
                    <span className="relative w-9 h-9 rounded-full overflow-hidden border border-[#1A1714]/20 shrink-0 isolate">
                      <PictureImage
                        src={activeCloth.macroImage}
                        alt=""
                        loading="lazy"
                        className="w-full h-full object-cover"
                      />
                      <span
                        className="absolute inset-0"
                        style={{
                          backgroundColor: activeShade.tintHex,
                          mixBlendMode: 'multiply',
                        }}
                      />
                    </span>
                    <span className="text-left leading-tight">
                      <span className="block font-sans-ui text-[8.5px] font-semibold uppercase tracking-[0.16em] text-[#9B7843]">
                        Cloth Macro
                      </span>
                      <span className="inline-flex items-center gap-1 font-sans-ui text-[10px] font-semibold text-[#1A1714]">
                        <span>{activeCloth.gsm}</span>
                        <Maximize2 className="w-2.5 h-2.5 text-[#9B7843]" />
                      </span>
                    </span>
                  </button>

                  {/* Bottom Live Spec Bar */}
                  <div className="absolute inset-x-3 bottom-3 z-10 rounded-2xl bg-[#FAF8F3]/94 backdrop-blur-md border border-[#1A1714]/10 p-3.5 sm:p-4">
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3 min-w-0">
                        <LapelSchematic lapelId={activeLapel.id} shadeHex={activeShade.hex} />
                        <div className="min-w-0">
                          <p className="font-sans-ui text-[9px] font-semibold uppercase tracking-[0.18em] text-[#9B7843] truncate">
                            {activeAngle.code} · {activeAngle.label}
                          </p>
                          <h3 className="font-serif-editorial text-[1.35rem] font-medium text-[#1A1714] leading-tight truncate">
                            {activeSilhouette.name}
                          </h3>
                          <p className="font-sans-ui text-[11px] text-[#575048] truncate">
                            {activeShade.name} · {activeLapel.name}
                          </p>
                        </div>
                      </div>
                      <div className="text-right shrink-0">
                        <p className="font-serif-editorial text-[1.35rem] font-medium text-[#1A1714] leading-none">
                          {activeSilhouette.baseDays}d
                        </p>
                        <p className="font-sans-ui text-[9px] font-semibold uppercase tracking-[0.14em] text-[#7B7368] mt-1">
                          {activeSilhouette.fittings} Fittings
                        </p>
                      </div>
                    </div>
                  </div>
                </>
              )}

              {/* Top Overlay Badges & Quick Angle Arrows */}
              <div className="absolute top-3.5 left-3.5 right-3.5 z-20 flex items-center justify-between gap-2 pointer-events-none">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FAF8F3]/94 backdrop-blur-md border border-[#1A1714]/10 px-3 py-1.5 font-sans-ui text-[9.5px] font-semibold uppercase tracking-[0.16em] text-[#1A1714]">
                  <Sparkles className="w-3 h-3 text-[#9B7843]" />
                  {activeSilhouette.tag}
                </span>

                <div className="pointer-events-auto inline-flex items-center gap-1 rounded-full bg-[#FAF8F3]/94 backdrop-blur-md border border-[#1A1714]/12 p-1 shadow-sm">
                  <button
                    type="button"
                    onClick={() => cycleAngle(-1)}
                    aria-label="Previous angle"
                    className="w-7 h-7 rounded-full flex items-center justify-center text-[#1A1714] hover:bg-[#F3EFE6] transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-3.5 h-3.5" />
                  </button>
                  <span className="px-1.5 font-sans-ui text-[9px] font-semibold uppercase tracking-[0.14em] text-[#575048]">
                    View {angleIdx + 1}/5
                  </span>
                  <button
                    type="button"
                    onClick={() => cycleAngle(1)}
                    aria-label="Next angle"
                    className="w-7 h-7 rounded-full flex items-center justify-center text-[#1A1714] hover:bg-[#F3EFE6] transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>

            {/* 5-Angle Interactive Thumbnail Strip */}
            <div className="mt-3.5">
              <div className="flex items-center justify-between mb-2 px-1">
                <span className="inline-flex items-center gap-1.5 font-sans-ui text-[9.5px] font-semibold uppercase tracking-[0.16em] text-[#7B7368]">
                  <Eye className="w-3 h-3 text-[#9B7843]" />
                  <span>{activeAngle.caption}</span>
                </span>
                <span className="font-sans-ui text-[9.5px] font-semibold uppercase tracking-[0.14em] text-[#9B7843]">
                  {angleIdx + 1} / {STUDIO_ANGLES.length}
                </span>
              </div>

              <div className="grid grid-cols-5 gap-2">
                {STUDIO_ANGLES.map((ang, idx) => {
                  const selected = idx === angleIdx;
                  return (
                    <button
                      key={ang.id}
                      type="button"
                      onClick={() => setAngleIdx(idx)}
                      className={`group relative rounded-xl overflow-hidden border transition-all cursor-pointer text-left ${
                        selected
                          ? 'border-[#9B7843] ring-2 ring-[#9B7843]/30'
                          : 'border-[#1A1714]/12 opacity-75 hover:opacity-100 hover:border-[#1A1714]/35'
                      }`}
                    >
                      <div className="aspect-[3/3.2] w-full bg-[#EAE3D5] overflow-hidden relative isolate">
                        {ang.id === 'macro' ? (
                          <>
                            <PictureImage
                              src={activeCloth.macroImage}
                              alt={ang.label}
                              loading="lazy"
                              className="w-full h-full object-cover"
                            />
                            <div
                              className="absolute inset-0"
                              style={{
                                backgroundColor: activeShade.tintHex,
                                mixBlendMode: 'multiply',
                              }}
                            />
                          </>
                        ) : ang.id === 'craft' ? (
                          <PictureImage
                            src={assetUrl('images/craft-lapel-detail.jpg')}
                            alt={ang.label}
                            loading="lazy"
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <PictureImage
                            src={activeSilhouette.photo}
                            alt={ang.label}
                            loading="lazy"
                            className={`w-full h-full object-cover ${ang.transformClass}`}
                          />
                        )}
                      </div>
                      <div className="bg-[#FAF8F3] px-1.5 py-1 text-center border-t border-[#1A1714]/8">
                        <span
                          className={`block font-sans-ui text-[8.5px] font-semibold uppercase tracking-[0.06em] truncate ${
                            selected ? 'text-[#9B7843]' : 'text-[#575048]'
                          }`}
                        >
                          {ang.code} · {ang.label.split(' ')[0]}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Modular Bento Pill Controls */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-5">
            {/* Group 1: Silhouette Stepper + Live Colour Swatches */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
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

              {/* Cloth Tone Swatches */}
              <div className="rounded-[1.5rem] bg-[#FAF8F3] border border-[#1A1714]/10 p-5">
                <div className="flex items-center justify-between mb-3">
                  <p className="font-sans-ui text-[10px] font-semibold uppercase tracking-[0.2em] text-[#7B7368]">
                    02 · Garment Colour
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
                        onClick={() => handleSelectShade(shade.id)}
                        aria-label={`Select colour ${shade.name}`}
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

            {/* Group 2: Imported Mill Cloth Category */}
            <div className="rounded-[1.5rem] bg-[#FAF8F3] border border-[#1A1714]/10 p-5">
              <div className="flex items-center justify-between gap-2 mb-3.5">
                <p className="font-sans-ui text-[10px] font-semibold uppercase tracking-[0.2em] text-[#7B7368]">
                  03 · Imported Mill Cloth Category
                </p>
                <button
                  type="button"
                  onClick={() => setAngleIdx(4)}
                  className="inline-flex items-center gap-1.5 font-sans-ui text-[10px] font-semibold uppercase tracking-[0.14em] text-[#9B7843] hover:text-[#1A1714] transition-colors cursor-pointer"
                >
                  <Layers className="w-3.5 h-3.5" />
                  <span>View Macro Texture & Spec</span>
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                {CONFIGURATOR_CLOTHS.map((cloth) => {
                  const selected = cloth.id === clothId;
                  return (
                    <button
                      key={cloth.id}
                      type="button"
                      onClick={() => {
                        setClothId(cloth.id);
                        setAngleIdx(4);
                      }}
                      className={`text-left rounded-xl p-3 border transition-all duration-200 cursor-pointer ${
                        selected
                          ? 'bg-[#F3EFE6] border-[#9B7843] shadow-xs'
                          : 'bg-[#FAF8F3] border-[#1A1714]/10 hover:border-[#1A1714]/30'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-1">
                        <span className="font-sans-ui text-[9.5px] font-semibold uppercase tracking-[0.15em] text-[#9B7843]">
                          {cloth.origin.split(',')[0]} · {cloth.gsm}
                        </span>
                        {selected && <span className="w-1.5 h-1.5 rounded-full bg-[#9B7843]" />}
                      </div>
                      <p className="font-serif-editorial text-[1.12rem] font-medium text-[#1A1714] mt-1 leading-snug">
                        {cloth.name}
                      </p>
                      <p className="font-sans-ui text-[11px] text-[#7B7368] mt-0.5">
                        {cloth.weave}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Group 3: Collar & Lapel Architecture */}
            <div className="rounded-[1.5rem] bg-[#FAF8F3] border border-[#1A1714]/10 p-5">
              <div className="flex items-center justify-between gap-2 mb-3.5">
                <p className="font-sans-ui text-[10px] font-semibold uppercase tracking-[0.2em] text-[#7B7368]">
                  04 · Collar & Lapel Architecture
                </p>
                <span className="font-sans-ui text-[10.5px] font-semibold text-[#9B7843]">
                  {activeLapel.width} · {activeLapel.stitch}
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mb-5">
                {CONFIGURATOR_LAPELS.map((lapel) => {
                  const selected = lapel.id === lapelId;
                  return (
                    <button
                      key={lapel.id}
                      type="button"
                      onClick={() => handleSelectLapel(lapel.id)}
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
