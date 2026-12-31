import React from 'react';
import { PictureImage } from './PictureImage';
import { assetUrl } from '../data/atelierData';

interface RoyalLogoProps {
  compact?: boolean;
  variant?: 'header' | 'footer';
  className?: string;
}

/**
 * Primary Brand Signature Wordmark for Mark Man Tailors.
 * High-resolution transparent calligraphic script in house espresso ink (#1A1714)
 * with antique bronze rule (#9B7843), tuned for crisp Retina clarity and zero CLS.
 */
export const RoyalLogo: React.FC<RoyalLogoProps> = ({
  compact = false,
  variant = 'header',
  className = '',
}) => {
  const heightClass = compact
    ? 'h-[34px] sm:h-[38px]'
    : variant === 'footer'
      ? 'h-[48px] sm:h-[54px]'
      : 'h-[38px] sm:h-[44px]';

  return (
    <div className={`inline-flex items-center select-none shrink-0 ${className}`}>
      <PictureImage
        src={assetUrl('images/markman-script-logo.png')}
        alt="Mark Man Tailors"
        width={1208}
        height={394}
        fetchPriority="high"
        decoding="async"
        className={`${heightClass} w-auto max-w-full object-contain`}
      />
    </div>
  );
};
