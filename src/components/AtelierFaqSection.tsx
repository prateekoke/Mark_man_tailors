import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { ATELIER_FAQS } from '../data/atelierData';

export const AtelierFaqSection: React.FC = () => {
  const [openIdx, setOpenIdx] = useState<number>(0);

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="scroll-mt-24 py-16 sm:py-24 px-4 sm:px-8 bg-[#F3EFE6]/55 border-t border-[#1A1714]/10"
    >
      <div className="mx-auto max-w-[1040px]">
        <div className="text-center max-w-[660px] mx-auto mb-10 sm:mb-12">
          <p className="font-sans-ui text-[10.5px] font-semibold uppercase tracking-[0.22em] text-[#9B7843] mb-3">
            Mark Man Tailors · Common Questions
          </p>
          <h2
            id="faq-heading"
            className="font-serif-editorial text-[2.3rem] sm:text-[3.1rem] leading-[1.06] tracking-[-0.02em] text-[#1A1714]"
          >
            Everything you need before your{' '}
            <span className="italic font-light text-[#9B7843]">first fitting.</span>
          </h2>
        </div>

        <div className="divide-y divide-[#1A1714]/12 border-y border-[#1A1714]/12 bg-[#FAF8F3] rounded-[1.75rem] px-5 sm:px-8 border">
          {ATELIER_FAQS.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={item.q}
                className="atelier-accordion-item py-5"
                data-open={isOpen ? 'true' : 'false'}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                  className="w-full flex items-center justify-between gap-4 text-left cursor-pointer group"
                >
                  <h3 className="font-serif-editorial text-[1.35rem] sm:text-[1.5rem] font-medium text-[#1A1714] group-hover:text-[#9B7843] transition-colors">
                    {item.q}
                  </h3>
                  <span
                    className={`w-8 h-8 rounded-full border border-[#1A1714]/15 bg-[#F3EFE6] flex items-center justify-center shrink-0 transition-transform duration-300 ${
                      isOpen ? 'rotate-180 border-[#9B7843] text-[#9B7843]' : 'text-[#575048]'
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </span>
                </button>
                <div className="atelier-accordion-content">
                  <div className="atelier-accordion-inner">
                    <p className="mt-3 pr-8 font-sans-ui text-[14px] leading-relaxed text-[#575048]">
                      {item.a}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
