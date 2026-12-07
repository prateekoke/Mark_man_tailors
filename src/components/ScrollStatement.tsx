import React, { useEffect, useRef, useState } from 'react';
import { Sparkles, Scissors } from 'lucide-react';

interface ScrollStatementProps {
  onOpenModal: (mode: 'booking' | 'call' | 'custom' | 'swatches', prefill?: string) => void;
}

const STATEMENT_WORDS = [
  'Mark',
  'Man',
  'Tailors',
  'is',
  'built',
  'around',
  'one',
  'promise:',
  'imported',
  'cloth',
  'cut',
  'to',
  'your',
  'natural',
  'posture,',
  'finished',
  'with',
  'over',
  '1,100',
  'hand',
  'stitches',
  'so',
  'every',
  'garment',
  'carries',
  'quiet',
  'authority',
  'for',
  'years.',
];

/**
 * Vonder-inspired Scroll-Scrubbed Editorial Statement:
 * Words illuminate smoothly from muted stone to deep espresso ink on scroll,
 * with interactive hover triggers on key craftsmanship terms.
 */
export const ScrollStatement: React.FC<ScrollStatementProps> = ({ onOpenModal }) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const wordRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const [hoveredChip, setHoveredChip] = useState<'cloth' | 'stitches' | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      wordRefs.current.forEach((el) => {
        if (el) el.style.opacity = '1';
      });
      return;
    }

    let rafId = 0;

    const updateWords = () => {
      const container = containerRef.current;
      if (!container) return;
      const rect = container.getBoundingClientRect();
      const vh = window.innerHeight;
      // Progress 0 when section top hits 85% viewport, 1 when bottom passes 42%
      const start = vh * 0.85;
      const end = vh * 0.35;
      const raw = (start - rect.top) / (start - end + rect.height * 0.35);
      const progress = Math.max(0, Math.min(1, raw));

      const total = wordRefs.current.length;
      wordRefs.current.forEach((el, idx) => {
        if (!el) return;
        const wordStart = (idx / total) * 0.85;
        const wordProgress = Math.max(0, Math.min(1, (progress - wordStart) / 0.18));
        el.style.opacity = String(0.2 + wordProgress * 0.8);
      });
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateWords);
    };

    updateWords();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative py-20 sm:py-28 px-4 sm:px-8 bg-[#FAF8F3]"
    >
      <div className="mx-auto max-w-[920px] text-center">
        <div className="inline-flex items-center gap-2 rounded-full border border-[#9B7843]/30 bg-[#F3EFE6] px-4 py-1.5 mb-8">
          <Sparkles className="w-3.5 h-3.5 text-[#9B7843]" />
          <span className="font-sans-ui text-[10px] font-semibold uppercase tracking-[0.2em] text-[#575048]">
            Kanpur&apos;s Bespoke Menswear House · Mahesh Gupta
          </span>
        </div>

        <p
          className={`font-serif-editorial text-[1.95rem] sm:text-[2.75rem] lg:text-[3.25rem] leading-[1.22] tracking-[-0.015em] text-[#1A1714] ${
            hoveredChip ? 'statement-dimmed' : ''
          }`}
        >
          {STATEMENT_WORDS.map((word, idx) => {
            const isClothTrigger = word === 'imported' || word === 'cloth';
            const isStitchTrigger = word === '1,100' || word === 'hand' || word === 'stitches';
            const keepBright =
              (hoveredChip === 'cloth' && isClothTrigger) ||
              (hoveredChip === 'stitches' && isStitchTrigger);

            if (word === 'cloth') {
              return (
                <span
                  key={idx}
                  ref={(el) => {
                    wordRefs.current[idx] = el;
                  }}
                  onMouseEnter={() => setHoveredChip('cloth')}
                  onMouseLeave={() => setHoveredChip(null)}
                  onClick={() => onOpenModal('swatches')}
                  className={`statement-word ${keepBright ? 'statement-active' : ''} relative inline-block mx-[0.14em] italic text-[#9B7843] border-b border-[#9B7843]/60 cursor-pointer transition-opacity duration-150`}
                >
                  {word}
                  {hoveredChip === 'cloth' && (
                    <span className="flex absolute left-1/2 -translate-x-1/2 -top-14 sm:-top-16 z-30 items-center gap-2 rounded-full bg-[#FAF8F3] border border-[#1A1714]/12 px-3.5 sm:px-4 py-1.5 sm:py-2 shadow-xl whitespace-nowrap">
                      <span className="w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-full bg-[#1B2432] border border-white/60" />
                      <span className="w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-full bg-[#DFD7C8] border border-[#1A1714]/20" />
                      <span className="w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-full bg-[#5E2128] border border-white/60" />
                      <span className="font-sans-ui text-[9.5px] sm:text-[10px] font-semibold uppercase tracking-[0.14em] text-[#1A1714] ml-1">
                        Biella · Huddersfield · Como
                      </span>
                    </span>
                  )}
                </span>
              );
            }

            if (word === 'stitches') {
              return (
                <span
                  key={idx}
                  ref={(el) => {
                    wordRefs.current[idx] = el;
                  }}
                  onMouseEnter={() => setHoveredChip('stitches')}
                  onMouseLeave={() => setHoveredChip(null)}
                  onClick={() =>
                    setHoveredChip((prev) => (prev === 'stitches' ? null : 'stitches'))
                  }
                  className={`statement-word ${keepBright ? 'statement-active' : ''} relative inline-block mx-[0.14em] italic text-[#1A1714] border-b border-[#1A1714]/40 cursor-pointer transition-opacity duration-150`}
                >
                  {word}
                  {hoveredChip === 'stitches' && (
                    <span className="flex absolute left-1/2 -translate-x-1/2 -top-14 sm:-top-16 z-30 items-center gap-2 rounded-full bg-[#FAF8F3] border border-[#1A1714]/12 px-3.5 sm:px-4 py-1.5 sm:py-2 shadow-xl whitespace-nowrap">
                      <Scissors className="w-3.5 h-3.5 text-[#9B7843]" />
                      <span className="font-sans-ui text-[9.5px] sm:text-[10px] font-semibold uppercase tracking-[0.14em] text-[#1A1714]">
                        Hand-Felled Lapels & Floating Canvas
                      </span>
                    </span>
                  )}
                </span>
              );
            }

            return (
              <span
                key={idx}
                ref={(el) => {
                  wordRefs.current[idx] = el;
                }}
                className={`statement-word ${keepBright ? 'statement-active' : ''} inline-block mx-[0.13em] transition-opacity duration-150`}
              >
                {word}
              </span>
            );
          })}
        </p>

        <p className="mt-8 font-sans-ui text-[12px] tracking-[0.14em] uppercase text-[#7B7368]">
          Tap or hover highlighted words above to inspect mill origins & stitchwork ·{' '}
          <button
            type="button"
            onClick={() => onOpenModal('swatches')}
            className="text-[#9B7843] underline underline-offset-4 hover:text-[#1A1714] transition-colors cursor-pointer font-semibold"
          >
            Request Swatch Advisory
          </button>
        </p>
      </div>
    </section>
  );
};
