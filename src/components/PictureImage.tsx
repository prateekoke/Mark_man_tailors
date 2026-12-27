import React from 'react';

interface PictureImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  src: string;
}

const WEBP_ELIGIBLE_RE = /\.(jpe?g|png)(\?.*)?$/i;

/**
 * Serves the lightweight WebP rendition automatically when available, while
 * keeping the compressed JPEG/PNG URL as a seamless fallback.
 */
export const PictureImage: React.FC<PictureImageProps> = ({
  src,
  decoding = 'async',
  className,
  ...imgProps
}) => {
  const webpSrc = WEBP_ELIGIBLE_RE.test(src)
    ? src.replace(WEBP_ELIGIBLE_RE, '.webp$2')
    : null;

  if (!webpSrc) {
    return <img src={src} decoding={decoding} className={className} {...imgProps} />;
  }

  return (
    <picture className="contents">
      <source srcSet={webpSrc} type="image/webp" />
      <img src={src} decoding={decoding} className={className} {...imgProps} />
    </picture>
  );
};
