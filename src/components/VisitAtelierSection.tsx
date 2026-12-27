import React, { useState } from 'react';
import { ArrowUpRight, Check, Copy, MapPin, Navigation } from 'lucide-react';
import { SHOP_INFO } from '../data/atelierData';
import { trackEvent } from '../utils/analytics';

export const VisitAtelierSection: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const handleCopyAddress = () => {
    navigator.clipboard?.writeText(SHOP_INFO.fullAddress);
    trackEvent('address_copied');
    setCopied(true);
    setTimeout(() => setCopied(false), 2400);
  };

  return (
    <section id="visit" className="scroll-mt-24 py-20 sm:py-28 px-4 sm:px-8 bg-[#FAF8F3]">
      <div className="mx-auto max-w-[1380px]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left Atelier Address & Hours */}
          <div className="lg:col-span-6 flex flex-col justify-between rounded-[2rem] bg-[#F3EFE6]/70 border border-[#1A1714]/10 p-7 sm:p-10">
            <div>
              <p className="font-sans-ui text-[10.5px] font-semibold uppercase tracking-[0.22em] text-[#9B7843] mb-3">
                Visit {SHOP_INFO.name} · Gumti No. 5, Kanpur
              </p>
              <h2 className="font-serif-editorial text-[2.5rem] sm:text-[3.3rem] leading-[1.04] tracking-[-0.02em] text-[#1A1714]">
                Come feel the{' '}
                <span className="italic font-light text-[#9B7843]">imported cloth.</span>
              </h2>
              <p className="mt-4 font-sans-ui text-[15px] leading-relaxed text-[#575048]">
                Step into our flagship showroom at Gumti No. 5, Darshan Purwa. Inspect over 45
                international cloth bolts in natural daylight and meet Master Cutter{' '}
                <strong className="font-semibold text-[#1A1714]">{SHOP_INFO.owner}</strong>.
              </p>

              <div className="mt-7 rounded-2xl bg-[#FAF8F3] border border-[#1A1714]/10 p-5">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#9B7843] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-sans-ui text-[11px] font-semibold uppercase tracking-[0.16em] text-[#9B7843]">
                      {SHOP_INFO.name} · Proprietor {SHOP_INFO.owner}
                    </p>
                    <p className="mt-1 font-serif-editorial text-[1.35rem] leading-snug text-[#1A1714]">
                      {SHOP_INFO.addressLine1}
                      <br />
                      {SHOP_INFO.addressLine2}, {SHOP_INFO.state}
                    </p>
                  </div>
                </div>

                <div className="mt-4 pt-4 border-t border-[#1A1714]/10 flex flex-wrap gap-2.5">
                  <a
                    href={SHOP_INFO.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackEvent('google_maps_clicked', { location: 'visit_button' })}
                    className="inline-flex items-center gap-2 rounded-full bg-[#1A1714] px-5 py-2.5 font-sans-ui text-[10.5px] font-semibold uppercase tracking-[0.15em] text-[#FAF8F3] hover:bg-[#9B7843] transition-colors"
                  >
                    <Navigation className="w-3.5 h-3.5" />
                    <span>Open in Google Maps</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyAddress}
                    className="inline-flex items-center gap-2 rounded-full border border-[#1A1714]/20 bg-[#F3EFE6] px-4 py-2.5 font-sans-ui text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#1A1714] hover:border-[#9B7843] transition-colors cursor-pointer"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-[#9B7843]" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copied ? 'Address Copied' : 'Copy Address'}</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Hours Table */}
            <div className="mt-8 divide-y divide-[#1A1714]/10 border-t border-[#1A1714]/10">
              {SHOP_INFO.hours.map((row) => (
                <div key={row.day} className="flex items-center justify-between py-3.5 font-sans-ui text-[13px]">
                  <span className="text-[#575048]">{row.day}</span>
                  <span className="font-semibold text-[#1A1714]">{row.time}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Light-Ivory Satellite Frosted Map Card */}
          <div className="lg:col-span-6 relative rounded-[2rem] bg-[#F3EFE6] border border-[#1A1714]/12 p-4 sm:p-5 overflow-hidden flex flex-col justify-between min-h-[420px]">
            <div className="group relative flex-1 rounded-[1.5rem] bg-[#EAE3D5] border border-[#1A1714]/12 overflow-hidden flex items-center justify-center">
              {/* Architectural Grid Fallback Underlay */}
              <svg
                className="absolute inset-0 w-full h-full opacity-55"
                viewBox="0 0 600 440"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <rect width="600" height="440" fill="#EAE3D5" />
                <path d="M0 90H600M0 215H600M0 340H600" stroke="#DDD4C3" strokeWidth="18" />
                <path d="M120 0V440M300 0V440M475 0V440" stroke="#DDD4C3" strokeWidth="16" />
                <path d="M0 155L600 285" stroke="#E4DCCD" strokeWidth="10" />
              </svg>

              {/* Real Google Maps Satellite + Street Backdrop (t=h hybrid satellite view) */}
              <iframe
                title="Satellite Map of Mark Man Tailors, Gumti No. 5, Darshan Purwa, Kanpur"
                src="https://maps.google.com/maps?q=Gumti%20No.%205%2C%20Darshan%20Purwa%2C%20Kanpur%2C%20Uttar%20Pradesh%20208012&t=h&z=17&ie=UTF8&iwloc=&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="pointer-events-none absolute inset-0 w-full h-full scale-[1.18] object-cover filter blur-[1.4px] saturate-[0.9] contrast-[1.03] transition-all duration-500 group-hover:blur-[0.4px] group-hover:scale-[1.12]"
              />

              {/* Luminous Frosted Ivory Veil (keeps light-base luxury aesthetic while satellite terrain shines through) */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#FAF8F3]/65 via-[#FAF8F3]/25 to-[#FAF8F3]/40 backdrop-blur-[1px] transition-opacity duration-500 group-hover:opacity-75"
              />

              {/* Top-Left Satellite Badge */}
              <div className="pointer-events-none absolute top-4 left-4 z-10 inline-flex items-center gap-2 rounded-full bg-[#FAF8F3]/92 backdrop-blur-md border border-[#1A1714]/12 px-3.5 py-1.5 shadow-sm">
                <span className="w-2 h-2 rounded-full bg-[#9B7843]" />
                <span className="font-sans-ui text-[9.5px] font-semibold uppercase tracking-[0.18em] text-[#1A1714]">
                  Kanpur Satellite View · Gumti No. 5
                </span>
              </div>

              {/* Center Interactive Pin */}
              <a
                href={SHOP_INFO.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('google_maps_clicked', { location: 'visit_satellite_card' })}
                className="relative z-10 flex flex-col items-center text-center p-6"
              >
                <span className="relative flex items-center justify-center w-16 h-16 rounded-full bg-[#FAF8F3] border-2 border-[#9B7843] shadow-xl group-hover:scale-105 transition-transform duration-300">
                  <span className="absolute inset-0 rounded-full bg-[#9B7843]/25 animate-ping" />
                  <MapPin className="w-7 h-7 text-[#9B7843]" />
                </span>

                <div className="mt-4 rounded-2xl bg-[#FAF8F3]/94 backdrop-blur-md border border-[#1A1714]/14 px-5 py-3.5 shadow-xl">
                  <p className="font-sans-ui text-[10px] font-semibold uppercase tracking-[0.2em] text-[#9B7843]">
                    Gumti No. 5 · Darshan Purwa
                  </p>
                  <p className="font-serif-editorial text-[1.4rem] font-medium text-[#1A1714] mt-0.5">
                    Mark Man Tailors · Shop No. 7
                  </p>
                  <p className="font-sans-ui text-[11px] text-[#575048] mt-1 inline-flex items-center gap-1 group-hover:text-[#9B7843] transition-colors">
                    <span>Click for live Google Maps directions</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </p>
                </div>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
