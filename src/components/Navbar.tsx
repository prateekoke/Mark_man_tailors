import React, { useEffect, useState } from 'react';
import { X, ArrowUpRight, MapPin, Scissors, Calendar } from 'lucide-react';
import { RoyalLogo } from './RoyalLogo';
import { assetUrl, SHOP_INFO } from '../data/atelierData';
import { PictureImage } from './PictureImage';
import { GoldScrollThread, MagneticWrap } from './ui/LuxuryPrimitives';

interface NavbarProps {
  onOpenModal: (mode: 'booking' | 'call' | 'custom' | 'swatches', prefill?: string) => void;
  onNavigate?: (href: string) => void;
  drawerOpen?: boolean;
  onDrawerOpenChange?: (open: boolean) => void;
}

const NAV_LINKS = [
  { label: 'Occasions', href: '#occasions' },
  { label: 'Atelier Studio', href: '#configurator' },
  { label: 'Craft', href: '#craft' },
  { label: 'Fabrics', href: '#fabrics' },
  { label: 'Process', href: '#process' },
  { label: 'Visit', href: '#visit' },
];

export const Navbar: React.FC<NavbarProps> = ({
  onOpenModal,
  onNavigate,
  drawerOpen: controlledDrawerOpen,
  onDrawerOpenChange,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [internalDrawerOpen, setInternalDrawerOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('occasions');

  const drawerOpen =
    controlledDrawerOpen !== undefined ? controlledDrawerOpen : internalDrawerOpen;
  const setDrawerOpen = (next: boolean) => {
    if (onDrawerOpenChange) {
      onDrawerOpenChange(next);
    } else {
      setInternalDrawerOpen(next);
    }
  };

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    let rafId = 0;

    const updateActive = () => {
      const marker = window.innerHeight * 0.42;
      let current = NAV_LINKS[0].href.slice(1);
      for (const item of NAV_LINKS) {
        const el = document.querySelector(item.href);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= marker) {
          current = el.id;
        }
      }
      setActiveSection(current);
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateActive);
    };

    updateActive();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(rafId);
    };
  }, []);

  const scrollToHref = (href: string) => {
    setDrawerOpen(false);
    if (onNavigate) {
      onNavigate(href);
      return;
    }
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? 'pt-2.5 px-3 sm:px-6' : 'pt-4 px-3 sm:px-6'
        }`}
      >
        <div
          className={`relative overflow-hidden mx-auto max-w-[1380px] rounded-full transition-all duration-300 border ${
            scrolled
              ? 'bg-[#FAF8F3]/90 backdrop-blur-xl border-[#1A1714]/12 shadow-[0_10px_34px_-12px_rgba(26,23,20,0.12)]'
              : 'bg-[#FAF8F3]/75 backdrop-blur-md border-[#1A1714]/8 shadow-[0_4px_20px_-8px_rgba(26,23,20,0.06)]'
          }`}
        >
          <GoldScrollThread />
          <div className="flex h-[62px] sm:h-[64px] items-center justify-between gap-2 px-3 sm:px-7">
            {/* Left Zone: Royal Bespoke Logo + Compact Menu Trigger on Mobile */}
            <div className="flex items-center gap-2 sm:gap-3 min-w-0">
              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                aria-label="Open Atelier Menu"
                className="lg:hidden inline-flex shrink-0 items-center justify-center w-9 h-9 rounded-full border border-[#1A1714]/15 bg-[#F3EFE6] text-[#1A1714] hover:border-[#9B7843] transition-colors cursor-pointer"
              >
                <span className="grid grid-cols-2 gap-[3px]" aria-hidden="true">
                  <span className="w-1 h-1 rounded-full bg-[#1A1714]" />
                  <span className="w-1 h-1 rounded-full bg-[#9B7843]" />
                  <span className="w-1 h-1 rounded-full bg-[#1A1714]" />
                  <span className="w-1 h-1 rounded-full bg-[#1A1714]" />
                </span>
              </button>

              <a
                href="#top"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToHref('#top');
                }}
                className="group focus:outline-none min-w-0 shrink"
                aria-label="Mark Man Tailors Home"
              >
                <RoyalLogo />
              </a>
            </div>

            {/* Center Zone: Consistent, Evenly Spaced Editorial Navigation */}
            <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-7 xl:gap-9">
              {NAV_LINKS.map((item) => {
                const isActive = `#${activeSection}` === item.href;
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToHref(item.href);
                    }}
                    className={`group relative py-1 font-sans-ui text-[11px] font-semibold uppercase tracking-[0.16em] transition-colors cursor-pointer ${
                      isActive ? 'text-[#1A1714]' : 'text-[#575048] hover:text-[#1A1714]'
                    }`}
                  >
                    <span className="word-roll">
                      <span className="word-roll-inner">
                        <span>{item.label}</span>
                        <span className="word-roll-clone text-[#9B7843]" aria-hidden="true">
                          {item.label}
                        </span>
                      </span>
                    </span>
                    <span
                      className={`absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-[#9B7843] transition-transform duration-300 origin-left ${
                        isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                      }`}
                    />
                  </a>
                );
              })}
            </nav>

            {/* Right Zone: Custom Stitch Link + Magnetic Book Fitting Pill + Desktop Atelier Menu */}
            <div className="flex items-center gap-2.5 sm:gap-4">
              <button
                type="button"
                onClick={() => onOpenModal('custom')}
                className="hidden sm:inline-flex items-center gap-1.5 font-sans-ui text-[11px] font-semibold uppercase tracking-[0.15em] text-[#575048] hover:text-[#9B7843] transition-colors cursor-pointer px-2 py-1.5"
              >
                <Scissors className="w-3.5 h-3.5 text-[#9B7843]" />
                <span>Custom Stitch</span>
              </button>

              <MagneticWrap strength={0.12}>
                <button
                  type="button"
                  onClick={() => onOpenModal('booking')}
                  className="luxury-sheen inline-flex items-center gap-1 sm:gap-2 rounded-full bg-[#1A1714] px-2.5 sm:px-5 py-2 sm:py-2.5 font-sans-ui text-[9.5px] sm:text-[11px] font-semibold uppercase tracking-[0.09em] sm:tracking-[0.15em] text-[#FAF8F3] hover:bg-[#9B7843] transition-colors duration-250 cursor-pointer shadow-sm whitespace-nowrap shrink-0"
                >
                  <span className="sm:hidden">Book Fitting</span>
                  <span className="hidden sm:inline">Book a Fitting</span>
                  <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                </button>
              </MagneticWrap>

              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                aria-label="Open Full Atelier Drawer"
                className="hidden lg:inline-flex items-center gap-2 rounded-full border border-[#1A1714]/15 bg-[#F3EFE6]/90 px-3.5 py-2 font-sans-ui text-[10px] font-semibold uppercase tracking-[0.16em] text-[#1A1714] hover:border-[#9B7843] transition-colors cursor-pointer"
              >
                <span>Menu</span>
                <span className="grid grid-cols-2 gap-[2.5px]" aria-hidden="true">
                  <span className="w-1 h-1 rounded-full bg-[#1A1714]" />
                  <span className="w-1 h-1 rounded-full bg-[#9B7843]" />
                  <span className="w-1 h-1 rounded-full bg-[#1A1714]" />
                  <span className="w-1 h-1 rounded-full bg-[#1A1714]" />
                </span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Vonder-inspired Editorial Side Drawer */}
      <div
        className={`fixed inset-0 z-[70] transition-opacity duration-300 ${
          drawerOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        aria-hidden={!drawerOpen}
      >
        <div
          className="absolute inset-0 bg-[#1A1714]/25 backdrop-blur-xs"
          onClick={() => setDrawerOpen(false)}
        />
        <aside
          data-lenis-prevent
          className={`absolute top-3 bottom-3 left-3 w-[calc(100%-24px)] max-w-[390px] rounded-3xl bg-[#F5F1EA] border border-[#1A1714]/12 shadow-2xl flex flex-col justify-between p-6 sm:p-7 overflow-y-auto overscroll-contain atelier-scroll transition-transform duration-400 ease-out ${
            drawerOpen ? 'translate-x-0' : '-translate-x-[110%]'
          }`}
        >
          <div>
            <div className="flex items-center justify-between pb-6 border-b border-[#1A1714]/10">
              <RoyalLogo compact />
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#1A1714]/15 bg-[#FAF8F3] px-3.5 py-1.5 font-sans-ui text-[10px] font-semibold uppercase tracking-[0.16em] text-[#1A1714] hover:border-[#9B7843] cursor-pointer transition-colors"
              >
                <span>Close</span>
                <X className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Dual Visual Cards inside Drawer */}
            <div className="grid grid-cols-2 gap-3 my-6">
              <button
                type="button"
                onClick={() => scrollToHref('#book')}
                className="group text-left rounded-2xl bg-[#FAF8F3] border border-[#1A1714]/10 p-2.5 hover:border-[#9B7843] transition-colors cursor-pointer"
              >
                <div className="aspect-[4/4.2] rounded-xl overflow-hidden bg-[#EAE3D5] mb-2">
                  <PictureImage
                    src={assetUrl('images/process-consultation.jpg')}
                    alt="Private Atelier Consultation & Cloth Selection"
                    loading="lazy"
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <span className="font-serif-editorial text-[16px] font-medium text-[#1A1714] block">
                  Book a Fitting
                </span>
                <span className="font-sans-ui text-[9px] uppercase tracking-[0.14em] text-[#7B7368]">
                  Consultation · Cloth
                </span>
              </button>

              <button
                type="button"
                onClick={() => scrollToHref('#configurator')}
                className="group text-left rounded-2xl bg-[#FAF8F3] border border-[#1A1714]/10 p-2.5 hover:border-[#9B7843] transition-colors cursor-pointer"
              >
                <div className="aspect-[4/4.2] rounded-xl overflow-hidden bg-[#EAE3D5] mb-2">
                  <PictureImage
                    src={assetUrl('images/craft-lapel-detail.jpg')}
                    alt="Hand-Felled Bespoke Tailoring"
                    loading="lazy"
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <span className="font-serif-editorial text-[16px] font-medium text-[#1A1714] block">
                  Suit Configurator
                </span>
                <span className="font-sans-ui text-[9px] uppercase tracking-[0.14em] text-[#7B7368]">
                  Imported Mills
                </span>
              </button>
            </div>

            {/* Navigation Links */}
            <div className="space-y-1">
              {NAV_LINKS.map((item) => {
                const isActive = `#${activeSection}` === item.href;
                return (
                  <button
                    key={item.href}
                    type="button"
                    onClick={() => scrollToHref(item.href)}
                    className="w-full flex items-center justify-between py-2.5 px-2 rounded-xl hover:bg-[#FAF8F3] transition-colors text-left cursor-pointer"
                  >
                    <span className="font-sans-ui text-[12px] font-semibold uppercase tracking-[0.16em] text-[#1A1714] flex items-center gap-2.5">
                      <span
                        className={`w-1.5 h-1.5 rounded-full ${
                          isActive ? 'bg-[#9B7843]' : 'bg-[#1A1714]/20'
                        }`}
                      />
                      {item.label}
                    </span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#7B7368]" />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Drawer Footer */}
          <div className="pt-5 mt-6 border-t border-[#1A1714]/10 space-y-3">
            <div className="flex items-start gap-2.5 text-xs text-[#575048]">
              <MapPin className="w-4 h-4 text-[#9B7843] shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-[#1A1714]">
                  {SHOP_INFO.name} · {SHOP_INFO.owner}
                </p>
                <p className="text-[11px] leading-relaxed">
                  {SHOP_INFO.addressLine1}, {SHOP_INFO.addressLine2}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => {
                  setDrawerOpen(false);
                  onOpenModal('booking');
                }}
                className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#1A1714] px-3 py-2.5 font-sans-ui text-[10px] font-semibold uppercase tracking-[0.14em] text-[#FAF8F3] hover:bg-[#9B7843] transition-colors cursor-pointer"
              >
                <Calendar className="w-3.5 h-3.5" />
                <span>Book Slot</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setDrawerOpen(false);
                  onOpenModal('custom');
                }}
                className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#1A1714]/20 bg-[#FAF8F3] px-3 py-2.5 font-sans-ui text-[10px] font-semibold uppercase tracking-[0.14em] text-[#1A1714] hover:border-[#9B7843] transition-colors cursor-pointer"
              >
                <Scissors className="w-3.5 h-3.5 text-[#9B7843]" />
                <span>Custom Stitch</span>
              </button>
            </div>
          </div>
        </aside>
      </div>
    </>
  );
};
