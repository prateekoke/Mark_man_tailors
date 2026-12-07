import React, { useState } from 'react';
import { MapPin, Scissors, UserCheck } from 'lucide-react';
import { SHOP_INFO } from '../data/atelierData';
import { AtelierBookingWidget, BookingMode } from './AtelierBookingWidget';

interface BookingSectionProps {
  calendarVersion?: number;
  onBookingConfirmed?: () => void;
}

export const BookingSection: React.FC<BookingSectionProps> = ({
  calendarVersion = 0,
  onBookingConfirmed,
}) => {
  const [mode, setMode] = useState<BookingMode>('booking');

  return (
    <section
      id="book"
      className="py-20 sm:py-28 px-4 sm:px-8 bg-[#F3EFE6]/70 border-y border-[#1A1714]/10"
    >
      <div className="mx-auto max-w-[1380px]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Editorial Guide */}
          <div className="lg:col-span-5">
            <p className="font-sans-ui text-[10.5px] font-semibold uppercase tracking-[0.22em] text-[#9B7843] mb-3">
              Book With Master Cutter {SHOP_INFO.owner}
            </p>
            <h2 className="font-serif-editorial text-[2.6rem] sm:text-[3.45rem] leading-[1.03] tracking-[-0.02em] text-[#1A1714]">
              Schedule a fitting, book a call, or brief a{' '}
              <span className="italic font-light text-[#9B7843]">custom stitch.</span>
            </h2>
            <p className="mt-4 font-sans-ui text-[15px] leading-relaxed text-[#575048]">
              Every inquiry goes directly to our cutting table in Gumti No. 5—never a call centre.
              Whether you need a wedding trousseau or one custom-demanded jacket, we review cloth
              availability and timelines before a single shear touches fabric.
            </p>

            {/* Proprietor & Atelier Assurance Card */}
            <div className="mt-8 rounded-[1.5rem] bg-[#FAF8F3] border border-[#1A1714]/10 p-5 space-y-4">
              <div className="flex items-start gap-3">
                <UserCheck className="w-4 h-4 text-[#9B7843] shrink-0 mt-1" />
                <div>
                  <p className="font-sans-ui text-[13px] font-semibold text-[#1A1714]">
                    {SHOP_INFO.owner} · {SHOP_INFO.role}
                  </p>
                  <p className="font-sans-ui text-[12px] text-[#575048]">
                    Personal posture mapping & imported cloth consultation
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 pt-3 border-t border-[#1A1714]/10">
                <MapPin className="w-4 h-4 text-[#9B7843] shrink-0 mt-1" />
                <div>
                  <p className="font-sans-ui text-[13px] font-semibold text-[#1A1714]">
                    {SHOP_INFO.name}
                  </p>
                  <p className="font-sans-ui text-[12px] text-[#575048] leading-relaxed">
                    {SHOP_INFO.addressLine1}, {SHOP_INFO.addressLine2}, {SHOP_INFO.state}
                  </p>
                </div>
              </div>
            </div>

            {/* What Happens Next */}
            <div className="mt-6 rounded-[1.5rem] bg-[#FAF8F3]/80 border border-[#1A1714]/10 p-5">
              <p className="font-sans-ui text-[10px] font-semibold uppercase tracking-[0.2em] text-[#9B7843] mb-3 flex items-center gap-1.5">
                <Scissors className="w-3.5 h-3.5" />
                What Happens Next
              </p>
              <ol className="space-y-2.5 font-sans-ui text-[13px] text-[#575048]">
                <li className="flex items-baseline gap-2.5">
                  <span className="font-serif-editorial text-[1.1rem] text-[#9B7843] font-semibold">
                    01
                  </span>
                  <span>We confirm your slot or call within one working day.</span>
                </li>
                <li className="flex items-baseline gap-2.5">
                  <span className="font-serif-editorial text-[1.1rem] text-[#9B7843] font-semibold">
                    02
                  </span>
                  <span>Mahesh Gupta reviews your design brief and shortlists imported cloth bolts.</span>
                </li>
                <li className="flex items-baseline gap-2.5">
                  <span className="font-serif-editorial text-[1.1rem] text-[#9B7843] font-semibold">
                    03
                  </span>
                  <span>You receive a transparent timeline and fitting schedule before cutting begins.</span>
                </li>
              </ol>
            </div>
          </div>

          {/* Right Interactive Booking & Custom Stitch Card */}
          <div className="lg:col-span-7 rounded-[2rem] bg-[#FAF8F3] border border-[#1A1714]/12 p-5 sm:p-8 shadow-[0_24px_65px_-24px_rgba(26,23,20,0.14)]">
            <AtelierBookingWidget
              mode={mode}
              onModeChange={setMode}
              calendarVersion={calendarVersion}
              onBookingConfirmed={onBookingConfirmed}
            />
          </div>
        </div>
      </div>
    </section>
  );
};
