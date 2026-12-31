import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { assetUrl, PROCESS_STEPS } from '../data/atelierData';
import { PictureImage } from './PictureImage';

const PROCESS_STAGE_PHOTOS = [
  {
    src: assetUrl('images/process-consultation.jpg'),
    alt: 'Master Cutter Mahesh Gupta inspecting imported cloth swatches and posture ledger at the teak cutting table',
  },
  {
    src: assetUrl('images/process-basted-fitting.jpg'),
    alt: 'First basted canvas fitting with tailor white chalk marks and hand-tacked lapel seams in the mirror',
  },
  {
    src: assetUrl('images/process-final-press.jpg'),
    alt: 'Finished hand-pressed bespoke menswear presented on sculpted cedar hangers and breathable cotton bags',
  },
];

function stagePhotoIndex(stepIdx: number): number {
  if (stepIdx <= 2) return 0; // Steps 01-03: Consultation, Measure, Cloth Selection
  if (stepIdx === 3) return 1; // Step 04: First Basted Fitting
  return 2; // Steps 05-06: Hand-Finish, Press & Care Delivery
}

export const ProcessSection: React.FC = () => {
  const listRef = useRef<HTMLDivElement | null>(null);
  const spineFillRef = useRef<HTMLDivElement | null>(null);
  const dotRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const scrollStepRef = useRef(0);
  const targetRatioRef = useRef(0);
  const currentRatioRef = useRef(0);
  const animRafRef = useRef(0);

  const [scrollStep, setScrollStep] = useState(0);
  const [hoverStep, setHoverStep] = useState<number | null>(null);
  const [geometry, setGeometry] = useState<{
    trackTop: number;
    trackSpan: number;
    dotRatios: number[];
  }>({ trackTop: 34, trackSpan: 480, dotRatios: [0, 0.2, 0.4, 0.6, 0.8, 1] });

  const activeStep = hoverStep !== null ? hoverStep : scrollStep;
  const activePhotoIdx = stagePhotoIndex(activeStep);

  // Silky 60/120fps damped glide for the golden needle line (always stops squarely inside the active dot)
  const animateSpineTo = useCallback((nextTarget: number, immediate = false) => {
    targetRatioRef.current = nextTarget;

    const applyTransform = (ratio: number) => {
      if (spineFillRef.current) {
        spineFillRef.current.style.transform = `scale3d(1, ${ratio.toFixed(4)}, 1)`;
      }
    };

    if (immediate || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      if (animRafRef.current) cancelAnimationFrame(animRafRef.current);
      animRafRef.current = 0;
      currentRatioRef.current = nextTarget;
      applyTransform(nextTarget);
      return;
    }

    if (animRafRef.current) return;

    const stepFrame = () => {
      const diff = targetRatioRef.current - currentRatioRef.current;
      if (Math.abs(diff) < 0.0012) {
        currentRatioRef.current = targetRatioRef.current;
        applyTransform(targetRatioRef.current);
        animRafRef.current = 0;
        return;
      }
      currentRatioRef.current += diff * 0.22;
      applyTransform(currentRatioRef.current);
      animRafRef.current = requestAnimationFrame(stepFrame);
    };

    animRafRef.current = requestAnimationFrame(stepFrame);
  }, []);

  useEffect(() => {
    const targetRatio = geometry.dotRatios[activeStep] ?? 0;
    animateSpineTo(targetRatio);
  }, [activeStep, geometry.dotRatios, animateSpineTo]);

  useEffect(() => {
    return () => {
      if (animRafRef.current) cancelAnimationFrame(animRafRef.current);
    };
  }, []);

  const measureGeometry = useCallback(() => {
    const listEl = listRef.current;
    if (!listEl) return;
    const listRect = listEl.getBoundingClientRect();
    const offsets: number[] = [];

    for (let i = 0; i < PROCESS_STEPS.length; i++) {
      const dot = dotRefs.current[i];
      if (!dot) continue;
      const dotRect = dot.getBoundingClientRect();
      offsets.push(dotRect.top - listRect.top + dotRect.height / 2);
    }

    if (offsets.length >= 2) {
      const top = offsets[0];
      const span = Math.max(1, offsets[offsets.length - 1] - top);
      const ratios = offsets.map((y) => Math.max(0, Math.min(1, (y - top) / span)));
      setGeometry({ trackTop: top, trackSpan: span, dotRatios: ratios });
    }
  }, []);

  useLayoutEffect(() => {
    measureGeometry();
    const listEl = listRef.current;
    if (!listEl || typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(() => measureGeometry());
    ro.observe(listEl);
    return () => ro.disconnect();
  }, [measureGeometry]);

  useEffect(() => {
    let rafId = 0;
    let lastScrollY = window.scrollY;

    const updateFromScroll = () => {
      rafId = 0;
      const listEl = listRef.current;
      if (!listEl) return;

      const listRect = listEl.getBoundingClientRect();
      const focalViewportY = window.innerHeight * 0.46;

      let closestIdx = 0;
      let minDist = Infinity;

      for (let i = 0; i < PROCESS_STEPS.length; i++) {
        const dot = dotRefs.current[i];
        if (!dot) continue;
        const dotRect = dot.getBoundingClientRect();
        const dotCenterY = dotRect.top + dotRect.height * 0.5;
        const dist = Math.abs(dotCenterY - focalViewportY);
        if (dist < minDist) {
          minDist = dist;
          closestIdx = i;
        }
      }

      if (listRect.top > focalViewportY) {
        closestIdx = 0;
      }

      if (closestIdx !== scrollStepRef.current) {
        scrollStepRef.current = closestIdx;
        setScrollStep(closestIdx);
      }
    };

    const onScroll = () => {
      if (Math.abs(window.scrollY - lastScrollY) > 4) {
        lastScrollY = window.scrollY;
        setHoverStep((prev) => (prev !== null ? null : prev));
      }
      if (!rafId) rafId = requestAnimationFrame(updateFromScroll);
    };

    updateFromScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', updateFromScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', updateFromScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section
      id="process"
      className="scroll-mt-24 py-20 sm:py-28 px-4 sm:px-8 bg-[#FAF8F3] border-b border-[#1A1714]/10"
    >
      <div className="mx-auto max-w-[1380px]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Sticky Context-Authentic Atelier Process Photograph Column */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <p className="font-sans-ui text-[10.5px] font-semibold uppercase tracking-[0.22em] text-[#9B7843] mb-3">
              The Process · Atelier Rhythm
            </p>
            <h2 className="font-serif-editorial text-[2.5rem] sm:text-[3.35rem] leading-[1.04] tracking-[-0.02em] text-[#1A1714] mb-7">
              Six steps from first call to{' '}
              <span className="italic font-light text-[#9B7843]">final fitting.</span>
            </h2>

            <div className="relative rounded-[2rem] bg-[#F3EFE6] border border-[#1A1714]/10 p-3.5 shadow-[0_24px_60px_-24px_rgba(26,23,20,0.14)]">
              <div className="aspect-[3/3.4] rounded-[1.5rem] overflow-hidden bg-[#EAE3D5] relative">
                {PROCESS_STAGE_PHOTOS.map((photo, pIdx) => (
                  <div
                    key={photo.src}
                    aria-hidden={pIdx !== activePhotoIdx}
                    className={`absolute inset-0 transition-opacity duration-400 ease-out will-change-[opacity] ${
                      pIdx === activePhotoIdx ? 'opacity-100' : 'opacity-0 pointer-events-none'
                    }`}
                  >
                    <PictureImage
                      src={photo.src}
                      alt={photo.alt}
                      loading="lazy"
                      className="w-full h-full object-cover object-center"
                    />
                  </div>
                ))}

                <div className="relative z-10 pointer-events-none h-full flex flex-col justify-between p-4">
                  <div className="self-start rounded-full bg-[#FAF8F3]/95 border border-[#1A1714]/12 px-4 py-1.5 shadow-sm">
                    <span className="font-sans-ui text-[10px] font-semibold uppercase tracking-[0.18em] text-[#1A1714]">
                      Step {PROCESS_STEPS[activeStep].num} of 06 · {PROCESS_STEPS[activeStep].timing}
                    </span>
                  </div>

                  <div className="rounded-2xl bg-[#FAF8F3]/95 border border-[#1A1714]/12 p-3.5 shadow-lg">
                    <p className="font-sans-ui text-[9.5px] font-semibold uppercase tracking-[0.18em] text-[#9B7843]">
                      Current Stage · {PROCESS_STEPS[activeStep].timing}
                    </p>
                    <p className="font-serif-editorial text-[1.25rem] font-medium text-[#1A1714] mt-0.5">
                      {PROCESS_STEPS[activeStep].title}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Unbroken Dot-Snapped Timeline (z-20 spine above row background, z-30 crisp dots) */}
          <div
            ref={listRef}
            onMouseLeave={() => setHoverStep(null)}
            className="lg:col-span-7 relative border-t border-b border-[#1A1714]/12 divide-y divide-[#1A1714]/12"
          >
            {/* Unbroken Vertical Track Rendered cleanly ABOVE row hover tints (z-20) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-[13px] sm:left-[17px] z-20 w-[2px] rounded-full bg-[#1A1714]/12 overflow-hidden"
              style={{
                top: `${geometry.trackTop}px`,
                height: `${geometry.trackSpan}px`,
              }}
            >
              <div
                ref={spineFillRef}
                className="h-full w-full origin-top rounded-full bg-gradient-to-b from-[#9B7843] via-[#B48E54] to-[#9B7843] will-change-transform"
                style={{ transform: 'scale3d(1, 0, 1)' }}
              />
            </div>

            {PROCESS_STEPS.map((step, idx) => {
              const isCurrent = idx === activeStep;
              const dotPassed = idx <= activeStep;

              return (
                <div
                  key={step.num}
                  onMouseEnter={() => setHoverStep(idx)}
                  onClick={() => setHoverStep(idx)}
                  className={`group relative z-10 py-6 sm:py-7 pr-3 sm:pr-5 pl-0 transition-colors duration-200 cursor-pointer flex items-start gap-3 sm:gap-4 ${
                    isCurrent ? 'bg-[#F3EFE6]/75' : 'hover:bg-[#F3EFE6]/45'
                  }`}
                >
                  {/* Shared Spine Gutter Column (z-30 sits cleanly over the gold spine with zero white notches on passed beads) */}
                  <div className="relative z-30 w-7 sm:w-9 shrink-0 flex justify-center pt-2.5">
                    <span
                      ref={(el) => {
                        dotRefs.current[idx] = el;
                      }}
                      aria-hidden="true"
                      className={`block w-2.5 h-2.5 rounded-full transition-transform duration-250 ease-out ${
                        isCurrent
                          ? 'bg-[#9B7843] ring-2 ring-[#FAF8F3] shadow-[0_0_0_5px_rgba(155,120,67,0.22)] scale-125'
                          : dotPassed
                          ? 'bg-[#9B7843]'
                          : 'bg-[#FAF8F3] ring-2 ring-[#1A1714]/25'
                      }`}
                    />
                  </div>

                  <div className="flex-1 flex items-start justify-between gap-4">
                    <div className="flex items-baseline gap-4 sm:gap-5">
                      <span
                        className={`font-serif-editorial text-[1.6rem] sm:text-[1.9rem] transition-colors ${
                          isCurrent ? 'text-[#9B7843]' : 'text-[#7B7368]'
                        }`}
                      >
                        {step.num}
                      </span>
                      <div>
                        <h3 className="font-serif-editorial text-[1.55rem] sm:text-[1.85rem] font-medium text-[#1A1714] leading-snug">
                          {step.title}
                        </h3>
                        <p className="mt-2 font-sans-ui text-[14px] leading-relaxed text-[#575048] max-w-[540px]">
                          {step.description}
                        </p>
                      </div>
                    </div>

                    <span
                      className={`shrink-0 rounded-full px-3 py-1 font-sans-ui text-[9.5px] font-semibold uppercase tracking-[0.16em] border transition-colors ${
                        isCurrent
                          ? 'bg-[#1A1714] text-[#FAF8F3] border-[#1A1714]'
                          : 'bg-[#FAF8F3] text-[#7B7368] border-[#1A1714]/12'
                      }`}
                    >
                      {step.timing}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
