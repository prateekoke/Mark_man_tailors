import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { assetUrl, PROCESS_STEPS } from '../data/atelierData';
import { PictureImage } from './PictureImage';

export const ProcessSection: React.FC = () => {
  const listRef = useRef<HTMLDivElement | null>(null);
  const dotRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const stepRowRefs = useRef<(HTMLDivElement | null)[]>([]);

  const [scrollStep, setScrollStep] = useState(0);
  const [hoverStep, setHoverStep] = useState<number | null>(null);
  const [geometry, setGeometry] = useState<{
    trackTop: number;
    trackSpan: number;
    dotOffsets: number[];
  }>({ trackTop: 34, trackSpan: 480, dotOffsets: [] });
  const [scrollFillPx, setScrollFillPx] = useState(0);

  const activeStep = hoverStep !== null ? hoverStep : scrollStep;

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
      setGeometry({ trackTop: top, trackSpan: span, dotOffsets: offsets });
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

      const offsets = geometry.dotOffsets;
      if (offsets.length < 2) {
        measureGeometry();
        return;
      }

      const listRect = listEl.getBoundingClientRect();
      // Viewport focal beam sits slightly above center so steps progress naturally as you read
      const focusLocalY = window.innerHeight * 0.5 - listRect.top;
      const startY = offsets[0];
      const endY = offsets[offsets.length - 1];
      const clampedFill = Math.max(0, Math.min(endY - startY, focusLocalY - startY));
      setScrollFillPx(clampedFill);

      // Determine which step knot the scroll focal line has reached cleanly
      let nextStep = 0;
      for (let i = 0; i < offsets.length; i++) {
        const threshold = i === 0 ? startY : (offsets[i - 1] + offsets[i]) * 0.5;
        if (focusLocalY >= threshold) {
          nextStep = i;
        }
      }
      setScrollStep(nextStep);
    };

    const onScroll = () => {
      // Only clear active pointer hover if user meaningfully scrolled (> 4px)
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
  }, [geometry.dotOffsets, measureGeometry]);

  // Compute exact gold thread fill height in pixels: either up to hovered knot or continuous scroll
  const displayFillPx =
    hoverStep !== null && geometry.dotOffsets[hoverStep] !== undefined
      ? Math.max(0, geometry.dotOffsets[hoverStep] - geometry.trackTop)
      : scrollFillPx;

  return (
    <section
      id="process"
      className="scroll-mt-24 py-20 sm:py-28 px-4 sm:px-8 bg-[#FAF8F3] border-b border-[#1A1714]/10"
    >
      <div className="mx-auto max-w-[1380px]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Sticky Editorial Photograph Column */}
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
                <PictureImage
                  src={assetUrl('images/occasion-farewell.jpg')}
                  alt="Bespoke three-piece suit final fitting at Mark Man Tailors"
                  loading="lazy"
                  className="w-full h-full object-cover object-top"
                />
                <div className="absolute top-4 left-4 rounded-full bg-[#FAF8F3]/94 backdrop-blur-md border border-[#1A1714]/12 px-4 py-1.5 shadow-sm transition-all duration-300">
                  <span className="font-sans-ui text-[10px] font-semibold uppercase tracking-[0.18em] text-[#1A1714]">
                    Step {PROCESS_STEPS[activeStep].num} of 06 · {PROCESS_STEPS[activeStep].timing}
                  </span>
                </div>

                {/* Live Mini StepCaption Overlay at Bottom */}
                <div className="absolute inset-x-3.5 bottom-3.5 rounded-2xl bg-[#FAF8F3]/94 backdrop-blur-md border border-[#1A1714]/12 p-3.5 shadow-lg transition-all duration-300">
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

          {/* Right Dot-Aligned Scroll & Hover Synchronized Timeline */}
          <div
            ref={listRef}
            onMouseLeave={() => setHoverStep(null)}
            className="lg:col-span-7 relative border-t border-b border-[#1A1714]/12 divide-y divide-[#1A1714]/12"
          >
            {/* Exact Dot-Center Hairline Spine Track (left-3.5 => center 15px in 28px dot column) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-[13px] sm:left-[17px] w-[2px] rounded-full bg-[#1A1714]/10 overflow-hidden"
              style={{
                top: `${geometry.trackTop}px`,
                height: `${geometry.trackSpan}px`,
              }}
            >
              <div
                className={`w-full rounded-full bg-gradient-to-b from-[#9B7843] to-[#C4A26B] ${
                  hoverStep !== null ? 'transition-[height] duration-300 ease-out' : 'transition-none'
                }`}
                style={{ height: `${Math.min(geometry.trackSpan, Math.max(0, displayFillPx))}px` }}
              />
            </div>

            {PROCESS_STEPS.map((step, idx) => {
              const isCurrent = idx === activeStep;
              const dotPassed =
                geometry.dotOffsets[idx] !== undefined
                  ? displayFillPx >= geometry.dotOffsets[idx] - geometry.trackTop - 2
                  : idx <= activeStep;

              return (
                <div
                  key={step.num}
                  ref={(el) => {
                    stepRowRefs.current[idx] = el;
                  }}
                  onMouseEnter={() => setHoverStep(idx)}
                  onPointerMove={() => setHoverStep(idx)}
                  onClick={() => setHoverStep(idx)}
                  className={`group relative py-6 sm:py-7 pr-3 sm:pr-5 pl-0 transition-colors duration-250 cursor-pointer flex items-start gap-3 sm:gap-4 ${
                    isCurrent ? 'bg-[#F3EFE6]/75' : 'hover:bg-[#F3EFE6]/45'
                  }`}
                >
                  {/* Shared Aligned Spine Gutter Column */}
                  <div className="relative z-10 w-7 sm:w-9 shrink-0 flex justify-center pt-2.5">
                    <span
                      ref={(el) => {
                        dotRefs.current[idx] = el;
                      }}
                      aria-hidden="true"
                      className={`block w-3 h-3 rounded-full border-2 transition-all duration-250 ${
                        isCurrent
                          ? 'bg-[#9B7843] border-[#FAF8F3] ring-4 ring-[#9B7843]/25 scale-115'
                          : dotPassed
                          ? 'bg-[#9B7843] border-[#FAF8F3]'
                          : 'bg-[#FAF8F3] border-[#1A1714]/25'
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
