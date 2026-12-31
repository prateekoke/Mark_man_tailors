import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';

/**
 * Hairline 2px Antique-Gold Scroll Reading Thread tucked neatly inside the navbar pill.
 */
export const GoldScrollThread: React.FC = () => {
  const barRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    let rafId = 0;

    const update = () => {
      rafId = 0;
      if (!barRef.current) return;
      const doc = document.documentElement;
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
      const ratio = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      barRef.current.style.transform = `scaleX(${ratio.toFixed(4)})`;
    };

    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute bottom-0 left-7 right-7 h-[2px] overflow-hidden rounded-full bg-[#1A1714]/[0.06]"
    >
      <div
        ref={barRef}
        className="h-full w-full origin-left bg-gradient-to-r from-[#9B7843] via-[#C4A26B] to-[#9B7843]"
        style={{ transform: 'scaleX(0)' }}
      />
    </div>
  );
};

interface NumberTickerProps {
  value: number;
  decimals?: number;
  suffix?: string;
  durationMs?: number;
  className?: string;
}

/**
 * Smooth cubic-eased NumberTicker triggered on viewport entry.
 */
export const NumberTicker: React.FC<NumberTickerProps> = ({
  value,
  decimals = 0,
  suffix = '',
  durationMs = 1150,
  className = '',
}) => {
  const ref = useRef<HTMLSpanElement | null>(null);
  const [display, setDisplay] = useState<string>(() =>
    decimals > 0 ? value.toFixed(decimals) : String(value)
  );
  const hasAnimatedRef = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || hasAnimatedRef.current) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      hasAnimatedRef.current = true;
      return;
    }

    let rafId = 0;

    const runAnimation = () => {
      if (hasAnimatedRef.current) return;
      hasAnimatedRef.current = true;
      const start = performance.now();

      const tick = (now: number) => {
        const elapsed = now - start;
        const t = Math.min(1, elapsed / durationMs);
        const eased = 1 - Math.pow(1 - t, 3);
        const current = value * eased;
        setDisplay(decimals > 0 ? current.toFixed(decimals) : String(Math.round(current)));
        if (t < 1) {
          rafId = requestAnimationFrame(tick);
        } else {
          setDisplay(decimals > 0 ? value.toFixed(decimals) : String(value));
        }
      };

      rafId = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          runAnimation();
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [value, decimals, durationMs]);

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {display}
      {suffix}
    </span>
  );
};

interface MagneticWrapProps {
  children: React.ReactNode;
  strength?: number;
  className?: string;
}

/**
 * Quiet-luxury Magnetic pointer wrapper (±4px subtle pull on desktop hover).
 */
export const MagneticWrap: React.FC<MagneticWrapProps> = ({
  children,
  strength = 0.14,
  className = '',
}) => {
  const wrapRef = useRef<HTMLDivElement | null>(null);

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const el = wrapRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const dx = Math.max(-7, Math.min(7, (e.clientX - (rect.left + rect.width / 2)) * strength));
    const dy = Math.max(-5, Math.min(5, (e.clientY - (rect.top + rect.height / 2)) * strength));
    el.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
  };

  const handleLeave = () => {
    if (wrapRef.current) {
      wrapRef.current.style.transform = 'translate3d(0, 0, 0)';
    }
  };

  return (
    <div
      ref={wrapRef}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      className={`inline-block transition-transform duration-200 ease-out will-change-transform ${className}`}
    >
      {children}
    </div>
  );
};

interface SpotlightCardProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * Soft warm champagne radial spotlight wrapper tailored to ivory surfaces.
 */
export const SpotlightCard: React.FC<SpotlightCardProps> = ({ children, className = '' }) => {
  const cardRef = useRef<HTMLElement | null>(null);
  const glowRef = useRef<HTMLDivElement | null>(null);

  const onPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== 'mouse' || !cardRef.current || !glowRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    glowRef.current.style.opacity = '1';
    glowRef.current.style.background = `radial-gradient(360px circle at ${x}px ${y}px, rgba(196, 162, 107, 0.16), transparent 65%)`;
  };

  const onPointerLeave = () => {
    if (glowRef.current) {
      glowRef.current.style.opacity = '0';
    }
  };

  return (
    <article
      ref={cardRef}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      className={`relative overflow-hidden ${className}`}
    >
      <div
        ref={glowRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 opacity-0 transition-opacity duration-300"
      />
      <div className="relative z-10 flex flex-col justify-between h-full">{children}</div>
    </article>
  );
};

interface ClothOpticalLensProps {
  imageSrc: string;
  imageAlt?: string;
  tintHex?: string;
  tintOpacity?: number;
  brightnessFilter?: string;
  imageScale?: number;
  specular?: boolean;
  zoom?: number;
  topSafeHeight?: number;
  bottomSafeHeight?: number;
  children: React.ReactNode;
  className?: string;
}

/**
 * Pixel-Locked Real-Time 2.6x Optical Loupe Lens.
 * Clones the exact rendered image frame dimensions and scales around origin (0,0) with
 * transform translate3d(R - cursorX * zoom, R - cursorY * zoom, 0) scale(zoom), ensuring
 * true optical enlargement of the exact threads right under the pointer at 60fps.
 */
export const ClothOpticalLens: React.FC<ClothOpticalLensProps> = ({
  imageSrc,
  imageAlt = '',
  tintHex,
  tintOpacity = 0.82,
  brightnessFilter,
  imageScale = 1,
  specular = false,
  zoom = 2.6,
  topSafeHeight = 88,
  bottomSafeHeight = 165,
  children,
  className = '',
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [box, setBox] = useState<{ w: number; h: number }>({ w: 480, h: 520 });
  const [hovering, setHovering] = useState(false);
  const [cursor, setCursor] = useState<{ x: number; y: number }>({ x: 240, y: 180 });
  const webpSrc = imageSrc.replace(/\.(jpe?g|png)(\?.*)?$/i, '.webp$2');

  const measure = useCallback(() => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width > 0 && rect.height > 0) {
      setBox({ w: rect.width, h: rect.height });
    }
  }, []);

  useLayoutEffect(() => {
    measure();
    const el = containerRef.current;
    if (!el || typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(() => measure());
    ro.observe(el);
    return () => ro.disconnect();
  }, [measure]);

  const updateCursor = useCallback(
    (clientX: number, clientY: number) => {
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      if (!rect.width || !rect.height) return;

      const x = clientX - rect.left;
      const y = clientY - rect.top;

      // Avoid covering top control buttons or readable bottom spec card
      if (
        (topSafeHeight > 0 && y < topSafeHeight) ||
        (bottomSafeHeight > 0 && y > rect.height - bottomSafeHeight)
      ) {
        setHovering(false);
        return;
      }

      setBox((prev) =>
        Math.abs(prev.w - rect.width) > 1 || Math.abs(prev.h - rect.height) > 1
          ? { w: rect.width, h: rect.height }
          : prev
      );
      setCursor({
        x: Math.max(0, Math.min(rect.width, x)),
        y: Math.max(0, Math.min(rect.height, y)),
      });
      setHovering(true);
    },
    [topSafeHeight, bottomSafeHeight]
  );

  const loupeSize = 152;
  const radius = loupeSize / 2;

  return (
    <div
      ref={containerRef}
      onPointerEnter={(e) => updateCursor(e.clientX, e.clientY)}
      onPointerMove={(e) => updateCursor(e.clientX, e.clientY)}
      onPointerLeave={() => setHovering(false)}
      className={`relative cursor-crosshair touch-pan-y ${className}`}
    >
      {children}

      {/* Real-Time Optical Brass Magnifying Loupe */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute z-30 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[#C4A26B] bg-[#FAF8F3] shadow-[0_24px_55px_-12px_rgba(26,23,20,0.55),inset_0_0_18px_rgba(26,23,20,0.18)] overflow-hidden transition-opacity duration-150 ${
          hovering ? 'opacity-100' : 'opacity-0'
        }`}
        style={{
          width: `${loupeSize}px`,
          height: `${loupeSize}px`,
          left: `${cursor.x}px`,
          top: `${cursor.y}px`,
        }}
      >
        {/* Pixel-Exact Scaled Twin Stage */}
        <div
          className="absolute left-0 top-0 pointer-events-none origin-top-left"
          style={{
            width: `${box.w}px`,
            height: `${box.h}px`,
            transform: `translate3d(${(radius - cursor.x * zoom).toFixed(2)}px, ${(
              radius -
              cursor.y * zoom
            ).toFixed(2)}px, 0) scale(${zoom})`,
          }}
        >
          <picture className="contents">
            <source srcSet={webpSrc} type="image/webp" />
            <img
              src={imageSrc}
              alt={imageAlt}
              className="w-full h-full object-cover"
              style={{
                filter: brightnessFilter,
                transform: imageScale !== 1 ? `scale(${imageScale})` : undefined,
              }}
            />
          </picture>
          {tintHex && (
            <div
              className="absolute inset-0"
              style={{
                backgroundColor: tintHex,
                opacity: tintOpacity,
                mixBlendMode: 'multiply',
              }}
            />
          )}
          {specular && (
            <div
              className="absolute inset-0"
              style={{
                background:
                  'radial-gradient(circle at 30% 25%, rgba(255,255,255,0.28), transparent 60%)',
                mixBlendMode: 'screen',
              }}
            />
          )}
        </div>

        {/* Glass Curvature Glint & Delicate Brass Reticle */}
        <div
          className="pointer-events-none absolute inset-0 rounded-full"
          style={{
            background:
              'radial-gradient(circle at 28% 24%, rgba(255,255,255,0.26) 0%, rgba(255,255,255,0.03) 45%, rgba(26,23,20,0.14) 100%)',
          }}
        />
        <span className="pointer-events-none absolute left-1/2 top-1.5 -translate-x-1/2 w-[1px] h-2 bg-[#C4A26B]/75" />
        <span className="pointer-events-none absolute left-1/2 bottom-1.5 -translate-x-1/2 w-[1px] h-2 bg-[#C4A26B]/75" />
        <span className="pointer-events-none absolute top-1/2 left-1.5 -translate-y-1/2 h-[1px] w-2 bg-[#C4A26B]/75" />
        <span className="pointer-events-none absolute top-1/2 right-1.5 -translate-y-1/2 h-[1px] w-2 bg-[#C4A26B]/75" />
        <span className="pointer-events-none absolute bottom-2 left-1/2 -translate-x-1/2 rounded-full bg-[#1A1714]/82 px-2 py-0.5 font-sans-ui text-[8px] font-semibold uppercase tracking-[0.16em] text-[#FAF8F3] whitespace-nowrap">
          {zoom.toFixed(1)}× Loupe
        </span>
      </div>
    </div>
  );
};
