import React from 'react';
import { Quote, Star } from 'lucide-react';
import { CLIENT_NOTES } from '../data/atelierData';
import { SpotlightCard } from './ui/LuxuryPrimitives';

export const ClientNotesSection: React.FC = () => {
  return (
    <section className="py-20 sm:py-28 px-4 sm:px-8 bg-[#FAF8F3]">
      <div className="mx-auto max-w-[1380px]">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pb-10 border-b border-[#1A1714]/12">
          <div>
            <p className="font-sans-ui text-[10.5px] font-semibold uppercase tracking-[0.22em] text-[#9B7843] mb-3">
              Client Notes
            </p>
            <h2 className="font-serif-editorial text-[2.6rem] sm:text-[3.4rem] leading-[1.04] tracking-[-0.02em] text-[#1A1714]">
              Worn at the moments{' '}
              <span className="italic font-light text-[#9B7843]">that matter.</span>
            </h2>
          </div>

          <div className="inline-flex items-center gap-2 rounded-full bg-[#F3EFE6] border border-[#1A1714]/10 px-4 py-2 self-start sm:self-auto">
            <div className="flex items-center gap-0.5 text-[#9B7843]">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-3.5 h-3.5 fill-[#9B7843]" />
              ))}
            </div>
            <span className="font-sans-ui text-[11px] font-semibold tracking-[0.06em] text-[#1A1714]">
              4.9 average · Trusted across Kanpur
            </span>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          {CLIENT_NOTES.map((note) => (
            <SpotlightCard
              key={note.author}
              className="group flex flex-col justify-between rounded-[1.75rem] bg-[#F3EFE6]/70 border border-[#1A1714]/10 p-7 sm:p-8 hover:bg-[#FAF8F3] hover:border-[#9B7843]/45 hover:-translate-y-0.5 hover:shadow-[0_24px_55px_-20px_rgba(26,23,20,0.14)] transition-all duration-300"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#FAF8F3] border border-[#9B7843]/30">
                    <Quote className="w-4 h-4 text-[#9B7843]" />
                  </span>
                  <span className="rounded-full bg-[#FAF8F3] border border-[#1A1714]/10 px-3 py-1 font-sans-ui text-[9.5px] font-semibold uppercase tracking-[0.14em] text-[#575048]">
                    {note.garment}
                  </span>
                </div>

                <p className="font-serif-editorial text-[1.42rem] leading-[1.38] text-[#1A1714]">
                  &ldquo;{note.quote}&rdquo;
                </p>
              </div>

              <div className="mt-8 pt-4 border-t border-[#1A1714]/10 flex items-center justify-between gap-3">
                <div>
                  <p className="font-sans-ui text-[13px] font-semibold text-[#1A1714]">
                    {note.author}
                  </p>
                  <p className="font-sans-ui text-[11.5px] text-[#7B7368] mt-0.5">{note.context}</p>
                </div>
                <span className="font-sans-ui text-[9px] font-semibold uppercase tracking-[0.16em] text-[#9B7843]">
                  Verified Client
                </span>
              </div>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  );
};
