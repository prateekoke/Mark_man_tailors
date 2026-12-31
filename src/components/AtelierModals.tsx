import React, { Suspense, lazy, useEffect, useRef } from 'react';
import { Calendar, Clock, MapPin, PhoneCall, Scissors, Sparkles, X } from 'lucide-react';
import type { BookingMode } from './AtelierBookingWidget';
import { SHOP_INFO } from '../data/atelierData';
import { RoyalLogo } from './RoyalLogo';
import { trackEvent } from '../utils/analytics';

const loadBookingWidget = () =>
  import('./AtelierBookingWidget').then((m) => ({ default: m.AtelierBookingWidget }));

const AtelierBookingWidget = lazy(loadBookingWidget);

interface AtelierModalsProps {
  arrivalCtaOpen: boolean;
  onCloseArrivalCta: () => void;
  modalOpen: boolean;
  drawerOpen?: boolean;
  modalMode: BookingMode;
  prefillNote: string;
  onModeChange: (mode: BookingMode) => void;
  onCloseModal: () => void;
  onOpenModal: (mode: BookingMode, prefill?: string) => void;
  calendarVersion?: number;
  onBookingConfirmed?: () => void;
}

/**
 * 1. First-Load Full-Screen Booking CTA Overlay:
 *    Appears immediately on website load over a lightly blurred view of the hero
 *    so only the bespoke booking invitation stands in focus. Once cut/closed by the
 *    visitor, it never pops up again during their session.
 * 2. Full Unified Concierge Sheet Modal (lazy-loads AtelierBookingWidget cleanly)
 */
export const AtelierModals: React.FC<AtelierModalsProps> = ({
  arrivalCtaOpen,
  onCloseArrivalCta,
  modalOpen,
  drawerOpen = false,
  modalMode,
  prefillNote,
  onModeChange,
  onCloseModal,
  onOpenModal,
  calendarVersion = 0,
  onBookingConfirmed,
}) => {
  const arrivalCloseBtnRef = useRef<HTMLButtonElement | null>(null);
  const modalCloseBtnRef = useRef<HTMLButtonElement | null>(null);
  const arrivalTrackedRef = useRef(false);

  useEffect(() => {
    if (arrivalCtaOpen && !arrivalTrackedRef.current) {
      arrivalTrackedRef.current = true;
      trackEvent('cta_popup_shown', { trigger: 'initial_load' });
    }
  }, [arrivalCtaOpen]);

  // Warm the interactive booking widget bundle quietly during idle time
  useEffect(() => {
    const t = window.setTimeout(() => {
      void loadBookingWidget();
    }, 250);
    return () => window.clearTimeout(t);
  }, []);

  useEffect(() => {
    if (modalOpen) {
      const t = window.setTimeout(() => modalCloseBtnRef.current?.focus(), 40);
      return () => window.clearTimeout(t);
    }
  }, [modalOpen]);

  useEffect(() => {
    if (arrivalCtaOpen && !modalOpen && !drawerOpen) {
      const t = window.setTimeout(() => arrivalCloseBtnRef.current?.focus(), 40);
      return () => window.clearTimeout(t);
    }
  }, [arrivalCtaOpen, modalOpen, drawerOpen]);

  const handleArrivalAction = (mode: BookingMode) => {
    onCloseArrivalCta();
    onOpenModal(mode);
  };

  return (
    <>
      {/* First-Load Full-Screen Booking CTA Overlay with Subtle Background Blur */}
      {arrivalCtaOpen && !modalOpen && !drawerOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Private Atelier Booking Invitation"
          className="fixed inset-0 z-[95] flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
        >
          {/* Slight frosted backdrop keeping the Hero page softly visible */}
          <div
            className="fixed inset-0 bg-[#1A1714]/20 backdrop-blur-[3px]"
            onClick={onCloseArrivalCta}
          />

          <div
            data-lenis-prevent
            className="cta-popup-enter relative z-10 w-full max-w-[660px] max-h-[90vh] overflow-y-auto overscroll-contain atelier-scroll rounded-[2rem] bg-[#FAF8F3]/98 border border-[#9B7843]/40 p-6 sm:p-9 shadow-[0_32px_90px_-18px_rgba(26,23,20,0.34)]"
          >
            {/* Header Row with Prominent Cut/Close Control */}
            <div className="flex items-center justify-between gap-4 pb-5 border-b border-[#1A1714]/10">
              <RoyalLogo compact />
              <button
                ref={arrivalCloseBtnRef}
                type="button"
                onClick={onCloseArrivalCta}
                aria-label="Close booking popup"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#1A1714]/18 bg-[#F3EFE6] px-4 py-2 font-sans-ui text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#1A1714] hover:border-[#9B7843] transition-colors cursor-pointer"
              >
                <span>Close</span>
                <X className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="mt-6">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#F3EFE6] border border-[#9B7843]/30 px-3.5 py-1">
                <Sparkles className="w-3 h-3 text-[#9B7843]" />
                <span className="font-sans-ui text-[9.5px] font-semibold uppercase tracking-[0.18em] text-[#9B7843]">
                  Private Atelier Booking · Gumti No. 5, Kanpur
                </span>
              </div>

              <h2 className="mt-4 font-serif-editorial text-[2.1rem] sm:text-[2.75rem] font-normal leading-[1.06] tracking-[-0.02em] text-[#1A1714]">
                Schedule a fitting, book a call, or brief a{' '}
                <span className="italic font-light text-[#9B7843]">custom stitch.</span>
              </h2>

              <p className="mt-3.5 font-sans-ui text-[14px] sm:text-[15px] leading-relaxed text-[#575048]">
                Every booking goes directly to Master Cutter{' '}
                <strong className="text-[#1A1714]">{SHOP_INFO.owner}</strong>—reserve a 1-on-1
                posture mapping & imported cloth consultation before a single shear touches fabric.
              </p>

              {/* Quick Studio Assurance Info */}
              <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3 rounded-2xl bg-[#F3EFE6]/85 border border-[#1A1714]/10 p-4">
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#9B7843] shrink-0 mt-0.5" />
                  <p className="font-sans-ui text-[12px] leading-snug text-[#575048]">
                    <strong className="block text-[#1A1714] font-semibold">
                      In-Studio, Kanpur Home Visit & NRI Video
                    </strong>
                    {SHOP_INFO.addressLine1}, {SHOP_INFO.addressLine2}
                  </p>
                </div>
                <div className="flex items-start gap-2.5">
                  <Clock className="w-4 h-4 text-[#9B7843] shrink-0 mt-0.5" />
                  <p className="font-sans-ui text-[12px] leading-snug text-[#575048]">
                    <strong className="block text-[#1A1714] font-semibold">
                      Private Fitting Hours
                    </strong>
                    {SHOP_INFO.hours[0].day}: {SHOP_INFO.hours[0].time}
                    <span className="block text-[#7B7368]">
                      {SHOP_INFO.hours[1].day}: {SHOP_INFO.hours[1].time}
                    </span>
                  </p>
                </div>
              </div>

              {/* Static Primary & Secondary Actions */}
              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => handleArrivalAction('booking')}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#1A1714] px-6 py-3.5 font-sans-ui text-[11px] font-semibold uppercase tracking-[0.16em] text-[#FAF8F3] hover:bg-[#9B7843] transition-colors cursor-pointer shadow-sm"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Schedule a Fitting</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleArrivalAction('custom')}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[#9B7843]/55 bg-[#F3EFE6] px-6 py-3.5 font-sans-ui text-[11px] font-semibold uppercase tracking-[0.16em] text-[#1A1714] hover:border-[#9B7843] transition-colors cursor-pointer"
                >
                  <Scissors className="w-4 h-4 text-[#9B7843]" />
                  <span>Custom Stitch Brief</span>
                </button>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[#1A1714]/10">
                <button
                  type="button"
                  onClick={() => handleArrivalAction('call')}
                  className="inline-flex items-center gap-1.5 font-sans-ui text-[10.5px] font-semibold uppercase tracking-[0.15em] text-[#575048] hover:text-[#9B7843] transition-colors cursor-pointer"
                >
                  <PhoneCall className="w-3.5 h-3.5 text-[#9B7843]" />
                  <span>Request a Direct Call Back</span>
                </button>

                <button
                  type="button"
                  onClick={onCloseArrivalCta}
                  className="font-sans-ui text-[10.5px] font-semibold uppercase tracking-[0.15em] text-[#7B7368] hover:text-[#1A1714] underline underline-offset-4 decoration-[#1A1714]/25 cursor-pointer"
                >
                  Continue to Website
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Vonder-Inspired Rounded Ivory Concierge Modal Sheet */}
      {modalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mark Man Tailors Atelier Concierge"
          className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center p-0 sm:p-6"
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

            <Suspense
              fallback={
                <div className="py-16 text-center font-sans-ui text-[12px] uppercase tracking-[0.16em] text-[#7B7368]">
                  Loading Atelier Concierge...
                </div>
              }
            >
              <AtelierBookingWidget
                mode={modalMode}
                onModeChange={onModeChange}
                prefillNote={prefillNote}
                calendarVersion={calendarVersion}
                onBookingConfirmed={onBookingConfirmed}
              />
            </Suspense>
          </div>
        </div>
      )}
    </>
  );
};
