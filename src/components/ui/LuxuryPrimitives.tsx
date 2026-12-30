import React, { useCallback, useEffect, useRef, useState } from 'react';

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
 * Magic UI-inspired NumberTicker with IntersectionObserver & reduced-motion support.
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

interface ClothOpticalLensProps {
  imageSrc: string;
  tintHex?: string;
  brightnessFilter?: string;
  specular?: boolean;
  zoom?: number;
  children: React.ReactNode;
  className?: string;
}

/**
 * Aceternity UI-inspired interactive Optical Loupe Lens for inspecting cloth weave & stitches.
 */
export const ClothOpticalLens: React.FC<ClothOpticalLensProps> = ({
  imageSrc,
  tintHex,
  brightnessFilter,
  specular = false,
  zoom = 2.25,
  children,
  className = '',
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [hovering, setHovering] = useState(false);
  const [pos, setPos] = useState<{ x: number; y: number }>({ x: 50, y: 38 });
  const webpSrc = imageSrc.replace(/\.(jpe?g|png)(\?.*)?$/i, '.webp$2');

  const updatePos = useCallback((clientX: number, clientY: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const xPct = Math.max(8, Math.min(92, ((clientX - rect.left) / rect.width) * 100));
    const yPct = Math.max(8, Math.min(92, ((clientY - rect.top) / rect.height) * 100));
    setPos({ x: xPct, y: yPct });
  }, []);

  return (
    <div
      ref={containerRef}
      onPointerEnter={(e) => {
        setHovering(true);
        updatePos(e.clientX, e.clientY);
      }}
      onPointerMove={(e) => updatePos(e.clientX, e.clientY)}
      onPointerLeave={() => setHovering(false)}
      className={`relative cursor-crosshair ${className}`}
    >
      {children}

      {/* Floating Gold-Rimmed Magnifying Optical Loupe */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute z-10 w-28 h-28 sm:w-32 sm:h-32 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[#C4A26B] bg-[#FAF8F3] shadow-[0_20px_45px_-12px_rgba(26,23,20,0.45)] overflow-hidden transition-opacity duration-200 ${
          hovering ? 'opacity-100' : 'opacity-0'
        }`}
        style={{
          left: `${pos.x}%`,
          top: `${pos.y}%`,
        }}
      >
        <div
          className="w-full h-full relative"
          style={{
            backgroundImage: `image-set(url("${webpSrc}") type("image/webp"), url("${imageSrc}") type("image/jpeg"))`,
            backgroundSize: `${zoom * 100}%`,
            backgroundPosition: `${pos.x}% ${pos.y}%`,
            backgroundRepeat: 'no-repeat',
            filter: brightnessFilter,
          }}
        >
          {tintHex && (
            <div
              className="absolute inset-0"
              style={{ backgroundColor: tintHex, mixBlendMode: 'multiply' }}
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
        <span className="absolute bottom-1.5 left-1/2 -translate-x-1/2 rounded-full bg-[#1A1714]/80 px-2 py-0.5 font-sans-ui text-[8px] font-semibold uppercase tracking-[0.16em] text-[#FAF8F3] whitespace-nowrap">
          {zoom.toFixed(1)}× Loupe
        </span>
      </div>
    </div>
  );
};
