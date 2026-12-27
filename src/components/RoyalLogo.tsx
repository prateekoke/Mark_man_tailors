import React from 'react';

interface RoyalLogoProps {
  compact?: boolean;
  className?: string;
}

/**
 * Custom Royal Bespoke Crest & Wordmark for Mark Man Tailors.
 * Combines an octagonal Savile-inspired bevel frame, delicate laurel strokes,
 * intertwined "MM" serif monogram, and a fine tailor's needle axis.
 */
export const RoyalLogo: React.FC<RoyalLogoProps> = ({ compact = false, className = '' }) => {
  return (
    <div className={`inline-flex items-center gap-2 sm:gap-3 select-none ${className}`}>
      <svg
        width={compact ? 34 : 40}
        height={compact ? 34 : 40}
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className={`shrink-0 transition-transform duration-500 group-hover:scale-[1.03] ${
          compact ? 'w-[34px] h-[34px]' : 'w-8 h-8 sm:w-10 sm:h-10'
        }`}
      >
        {/* Outer octagonal architectural frame */}
        <path
          d="M15 3.5H33L44.5 15V33L33 44.5H15L3.5 33V15L15 3.5Z"
          stroke="#9B7843"
          strokeWidth="1.25"
        />
        {/* Inner hairline diamond */}
        <path
          d="M24 6.5L41.5 24L24 41.5L6.5 24L24 6.5Z"
          stroke="#1A1714"
          strokeOpacity="0.22"
          strokeWidth="0.9"
        />
        {/* Minimalist crown-crest three-point finial at top */}
        <path
          d="M19.5 12.2L21.6 9.8L24 11.7L26.4 9.8L28.5 12.2"
          stroke="#9B7843"
          strokeWidth="1.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Tailor's needle vertical accent */}
        <path
          d="M24 14.5V35.5"
          stroke="#9B7843"
          strokeOpacity="0.45"
          strokeWidth="0.9"
          strokeLinecap="round"
        />
        {/* Eye of the needle */}
        <ellipse cx="24" cy="33.8" rx="0.9" ry="1.8" stroke="#9B7843" strokeWidth="0.9" />
        {/* Intertwined royal MM monogram */}
        <path
          d="M13.5 29V18.2L19 25.4L24 18.2L29 25.4L34.5 18.2V29"
          stroke="#1A1714"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Subtle serif base feet */}
        <path
          d="M12 29H15.2M32.8 29H36"
          stroke="#1A1714"
          strokeWidth="1.25"
          strokeLinecap="round"
        />
      </svg>

      <div className="flex flex-col leading-none">
        <span className="font-serif-editorial text-[1rem] sm:text-[1.35rem] font-semibold tracking-[0.11em] sm:tracking-[0.14em] text-[#1A1714] uppercase whitespace-nowrap">
          Mark Man
        </span>
        {!compact && (
          <span className="hidden min-[360px]:block font-sans-ui text-[7.5px] sm:text-[9px] font-semibold tracking-[0.14em] sm:tracking-[0.26em] text-[#9B7843] uppercase mt-1 whitespace-nowrap">
            Tailors · Est. Kanpur
          </span>
        )}
      </div>
    </div>
  );
};
