import React, { useState } from 'react';
import { assetUrl, PROCESS_STEPS } from '../data/atelierData';
import { PictureImage } from './PictureImage';

export const ProcessSection: React.FC = () => {
  const [hoveredStep, setHoveredStep] = useState(0);

  return (
    <section id="process" className="scroll-mt-24 py-20 sm:py-28 px-4 sm:px-8 bg-[#FAF8F3] border-b border-[#1A1714]/10">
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
                <div className="absolute top-4 left-4 rounded-full bg-[#FAF8F3]/94 backdrop-blur-md border border-[#1A1714]/12 px-4 py-1.5">
                  <span className="font-sans-ui text-[10px] font-semibold uppercase tracking-[0.18em] text-[#1A1714]">
                    Step {PROCESS_STEPS[hoveredStep].num} of 06 · {PROCESS_STEPS[hoveredStep].timing}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Step-by-Step Architectural Table (Vonder Section 17 & 19 rhythm) */}
          <div className="lg:col-span-7 divide-y divide-[#1A1714]/12 border-t border-b border-[#1A1714]/12">
            {PROCESS_STEPS.map((step, idx) => {
              const active = idx === hoveredStep;
              return (
                <div
                  key={step.num}
                  onMouseEnter={() => setHoveredStep(idx)}
                  onClick={() => setHoveredStep(idx)}
                  className={`group py-6 sm:py-7 px-3 sm:px-5 transition-colors duration-250 cursor-pointer ${
                    active ? 'bg-[#F3EFE6]/75' : 'hover:bg-[#F3EFE6]/45'
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-baseline gap-4 sm:gap-6">
                      <span
                        className={`font-serif-editorial text-[1.6rem] sm:text-[1.9rem] transition-colors ${
                          active ? 'text-[#9B7843]' : 'text-[#7B7368]'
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
                      className={`shrink-0 rounded-full px-3 py-1 font-sans-ui text-[9.5px] font-semibold uppercase tracking-[0.16em] border ${
                        active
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
