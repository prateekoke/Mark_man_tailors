import React from 'react';
import { ArrowUpRight, Compass, Crown, RefreshCw, Scissors, ShieldCheck, Users } from 'lucide-react';
import { SERVICES } from '../data/atelierData';
import { SpotlightCard } from './ui/LuxuryPrimitives';

interface ServicesSectionProps {
  onOpenModal: (mode: 'booking' | 'call' | 'custom' | 'swatches', prefill?: string) => void;
}

const SERVICE_ICONS: Record<string, React.ReactNode> = {
  'bespoke-suits': <Crown className="w-4 h-4" />,
  'made-to-measure': <Compass className="w-4 h-4" />,
  'custom-stitch': <Scissors className="w-4 h-4" />,
  'wedding-trousseau': <Users className="w-4 h-4" />,
  alterations: <RefreshCw className="w-4 h-4" />,
  'garment-care': <ShieldCheck className="w-4 h-4" />,
};

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onOpenModal }) => {
  return (
    <section className="py-20 sm:py-28 px-4 sm:px-8 bg-[#F3EFE6]/60 border-y border-[#1A1714]/10">
      <div className="mx-auto max-w-[1380px]">
        <div className="max-w-[620px] mb-12">
          <p className="font-sans-ui text-[10.5px] font-semibold uppercase tracking-[0.22em] text-[#9B7843] mb-3">
            Atelier Services
          </p>
          <h2 className="font-serif-editorial text-[2.6rem] sm:text-[3.4rem] leading-[1.04] tracking-[-0.02em] text-[#1A1714]">
            Whatever you are{' '}
            <span className="italic font-light text-[#9B7843]">dressing for.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {SERVICES.map((svc) => (
            <SpotlightCard
              key={svc.id}
              className={`group flex flex-col justify-between rounded-[1.6rem] p-7 border transition-all duration-300 hover:-translate-y-0.5 ${
                svc.featured
                  ? 'bg-gradient-to-br from-[#FBF7EE] to-[#F1E6D2] border-[#9B7843]/55 shadow-[0_22px_50px_-20px_rgba(155,120,67,0.22)]'
                  : 'bg-[#FAF8F3] border-[#1A1714]/10 hover:border-[#9B7843]/50 hover:shadow-[0_22px_50px_-20px_rgba(26,23,20,0.14)]'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-5">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center border transition-all duration-300 ${
                      svc.featured
                        ? 'bg-[#9B7843] text-[#FAF8F3] border-[#9B7843] shadow-xs'
                        : 'bg-[#F3EFE6] text-[#1A1714] border-[#1A1714]/12 group-hover:border-[#9B7843] group-hover:text-[#9B7843] group-hover:scale-105'
                    }`}
                  >
                    {SERVICE_ICONS[svc.id]}
                  </div>
                  {svc.featured && (
                    <span className="rounded-full bg-[#FAF8F3] border border-[#9B7843]/40 px-3 py-1 font-sans-ui text-[9.5px] font-semibold uppercase tracking-[0.16em] text-[#9B7843]">
                      Client Demanded Design
                    </span>
                  )}
                </div>

                <h3 className="font-serif-editorial text-[1.65rem] font-medium text-[#1A1714] leading-snug">
                  {svc.title}
                </h3>
                <p className="mt-2.5 font-sans-ui text-[13.5px] leading-relaxed text-[#575048]">
                  {svc.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#1A1714]/10">
                <button
                  type="button"
                  onClick={() => onOpenModal(svc.actionType ?? 'booking', svc.title)}
                  className="inline-flex items-center gap-1.5 font-sans-ui text-[11px] font-semibold uppercase tracking-[0.15em] text-[#1A1714] hover:text-[#9B7843] transition-colors cursor-pointer"
                >
                  <span className="border-b border-[#1A1714]/30 pb-0.5 group-hover:border-[#9B7843] transition-colors">
                    {svc.actionLabel ?? 'Book consultation'}
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#9B7843] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </button>
              </div>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  );
};
