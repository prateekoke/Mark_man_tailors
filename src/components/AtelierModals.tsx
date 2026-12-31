import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Calendar, PhoneCall, Scissors, Sparkles, X } from 'lucide-react';
import { AtelierBookingWidget, BookingMode } from './AtelierBookingWidget';
import { SHOP_INFO } from '../data/atelierData';
import { RoyalLogo } from './RoyalLogo';
import { trackEvent } from '../utils/analytics';
import { MagneticWrap } from './ui/LuxuryPrimitives';

interface AtelierModalsProps {
  modalOpen: boolean;
  modalMode: BookingMode;
  prefillNote: string;
  onModeChange: (mode: BookingMode) => void;
  onCloseModal: () => void;
  onOpenModal: (mode: BookingMode, prefill?: string) => void;
  calendarVersion?: number;
  onBookingConfirmed?: () => void;
}

/**
 * 1. Arrival & Scroll Luxury CTA Pop-Up:
 *    Gracefully invites visitors ~2 seconds after arriving on the website (or on
 *    early scroll), staying light, editorial, and dismissible—never spammy.
 * 2. Persistent Minimal Floating Atelier Concierge Pill
 * 3. Full Unified Concierge Sheet Modal (Vonder-inspired rounded top sheet)
 */
export const AtelierModals: React.FC<AtelierModalsProps> = ({
  modalOpen,
  modalMode,
  prefillNote,
  onModeChange,
  onCloseModal,
  onOpenModal,
  calendarVersion = 0,
  onBookingConfirmed,
}) => {
  const [ctaPopupVisible, setCtaPopupVisible] = useState(false);
  const [ctaDismissed, setCtaDismissed] = useState(false);
  const modalCloseBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (modalOpen) {
      const t = window.setTimeout(() => modalCloseBtnRef.current?.focus(), 40);
      return () => window.clearTimeout(t);
    }
  }, [modalOpen]);

  useEffect(() => {
    if (ctaDismissed || modalOpen || ctaPopupVisible) return;

    const showPopup = (trigger: 'arrival' | 'scroll') => {
      setCtaPopupVisible(true);
      trackEvent('cta_popup_shown', { trigger });
    };

    // Pop up gracefully shortly after visitor arrives at the website (~1.8s)
    const arrivalTimer = window.setTimeout(() => {
      showPopup('arrival');
    }, 1800);

    // Or appear immediately if they start scrolling down right away
    const onScroll = () => {
      if (window.scrollY > 140) {
        window.clearTimeout(arrivalTimer);
        showPopup('scroll');
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.clearTimeout(arrivalTimer);
      window.removeEventListener('scroll', onScroll);
    };
  }, [ctaDismissed, modalOpen, ctaPopupVisible]);

  const dismissPopup = () => {
    setCtaPopupVisible(false);
    setCtaDismissed(true);
  };

  return (
    <>
      {/* Appropriate Scroll-Triggered Atelier CTA Pop-Up (Light Ivory & Antique Gold Card) */}
      {ctaPopupVisible && !ctaDismissed && !modalOpen && (
        <div
          role="dialog"
          aria-label="Private Atelier Concierge Invitation"
          className="cta-popup-enter fixed bottom-20 right-4 sm:right-6 z-40 w-[calc(100%-32px)] max-w-[375px] rounded-[1.75rem] bg-[#FAF8F3] border border-[#9B7843]/50 p-5 shadow-[0_28px_70px_-14px_rgba(26,23,20,0.32)]"
        >
          <div className="flex items-start justify-between gap-3">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#F3EFE6] border border-[#9B7843]/30 px-3 py-1">
              <Sparkles className="w-3 h-3 text-[#9B7843]" />
              <span className="font-sans-ui text-[9.5px] font-semibold uppercase tracking-[0.18em] text-[#9B7843]">
                Private Atelier Concierge
              </span>
            </div>
            <button
              type="button"
              onClick={dismissPopup}
              aria-label="Dismiss invitation"
              className="w-7 h-7 rounded-full border border-[#1A1714]/15 bg-[#F3EFE6] flex items-center justify-center text-[#575048] hover:text-[#1A1714] cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>

          <h3 className="mt-3.5 font-serif-editorial text-[1.6rem] font-medium leading-[1.15] text-[#1A1714]">
            Have an upcoming wedding, farewell, or custom design in mind?
          </h3>
          <p className="mt-1.5 font-sans-ui text-[12.5px] leading-relaxed text-[#575048]">
            Reserve a 1-on-1 fitting with{' '}
            <strong className="text-[#1A1714]">{SHOP_INFO.owner}</strong> or share a reference
            photo for a custom stitch estimate.
          </p>

          <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => {
                dismissPopup();
                onOpenModal('booking');
              }}
              className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#1A1714] px-4 py-2.5 font-sans-ui text-[10px] font-semibold uppercase tracking-[0.14em] text-[#FAF8F3] hover:bg-[#9B7843] transition-colors cursor-pointer"
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>Book Fitting</span>
            </button>

            <button
              type="button"
              onClick={() => {
                dismissPopup();
                onOpenModal('custom');
              }}
              className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#9B7843]/50 bg-[#F3EFE6] px-4 py-2.5 font-sans-ui text-[10px] font-semibold uppercase tracking-[0.14em] text-[#1A1714] hover:border-[#9B7843] transition-colors cursor-pointer"
            >
              <Scissors className="w-3.5 h-3.5 text-[#9B7843]" />
              <span>Custom Brief</span>
            </button>
          </div>

          <button
            type="button"
            onClick={() => {
              dismissPopup();
              onOpenModal('call');
            }}
            className="mt-2.5 w-full inline-flex items-center justify-center gap-1.5 py-1.5 font-sans-ui text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#7B7368] hover:text-[#1A1714] cursor-pointer"
          >
            <PhoneCall className="w-3 h-3 text-[#9B7843]" />
            <span>Or request a direct call back</span>
          </button>
        </div>
      )}

      {/* Persistent Subtle Floating Quick-Concierge Pill */}
      {!modalOpen && (
        <div className="fixed bottom-4 right-4 sm:right-6 z-40">
          <MagneticWrap strength={0.1}>
            <button
              type="button"
              onClick={() => onOpenModal('booking')}
              className="luxury-sheen group inline-flex items-center gap-2.5 rounded-full bg-[#FAF8F3]/95 backdrop-blur-md border border-[#9B7843]/35 px-4 py-2.5 shadow-[0_14px_35px_-10px_rgba(26,23,20,0.22)] hover:border-[#9B7843] transition-all cursor-pointer"
            >
              <span className="w-2 h-2 rounded-full bg-[#9B7843] animate-pulse" />
              <span className="font-sans-ui text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#1A1714]">
                Book / Custom Stitch
              </span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#9B7843] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </button>
          </MagneticWrap>
        </div>
      )}

      {/* Vonder-Inspired Rounded Ivory Concierge Modal Sheet */}
      {modalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mark Man Tailors Atelier Concierge"
          className="fixed inset-0 z-[80] flex items-end sm:items-center justify-center p-0 sm:p-6"
        >
          <div
            className="absolute inset-0 bg-[#1A1714]/35 backdrop-blur-xs"
            onClick={onCloseModal}
          />
          <div
            data-lenis-prevent
            className="hero-fade-up relative z-10 w-full max-w-[780px] max-h-[90vh] overflow-y-auto overscroll-contain atelier-scroll rounded-t-[2rem] sm:rounded-[2rem] bg-[#FAF8F3] border border-[#1A1714]/12 p-5 sm:p-8 shadow-2xl"
          >
            <div className="flex items-center justify-between gap-4 pb-5 mb-6 border-b border-[#1A1714]/10">
              <RoyalLogo compact />
              <button
                ref={modalCloseBtnRef}
                type="button"
                onClick={onCloseModal}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#1A1714]/15 bg-[#F3EFE6] px-3.5 py-1.5 font-sans-ui text-[10px] font-semibold uppercase tracking-[0.16em] text-[#1A1714] hover:border-[#9B7843] transition-colors cursor-pointer"
              >
                <span>Close</span>
                <X className="w-3.5 h-3.5" />
              </button>
            </div>

            <AtelierBookingWidget
              mode={modalMode}
              onModeChange={onModeChange}
              prefillNote={prefillNote}
              calendarVersion={calendarVersion}
              onBookingConfirmed={onBookingConfirmed}
            />
          </div>
        </div>
      )}
    </>
  );
};
