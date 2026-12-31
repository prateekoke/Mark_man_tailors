import React, { useState } from 'react';
import { ArrowUpRight, Check, Loader2, MapPin } from 'lucide-react';
import { RoyalLogo } from './RoyalLogo';
import { SHOP_INFO } from '../data/atelierData';
import { trackEvent } from '../utils/analytics';

const WEBHOOK_URL = (import.meta.env.VITE_ATELIER_WEBHOOK_URL || '').trim();

interface FooterProps {
  onOpenModal: (mode: 'booking' | 'call' | 'custom' | 'swatches', prefill?: string) => void;
  onNavigate?: (href: string) => void;
}

/**
 * Light-Base Architectural Parchment Footer:
 * Strictly honors the user's "dont use any dark base ui" preference while adapting
 * vonder.ai's monumental embossed wordmark centerpiece and structured editorial grid.
 */
export const Footer: React.FC<FooterProps> = ({ onOpenModal, onNavigate }) => {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribing, setSubscribing] = useState(false);
  const [subscribed, setSubscribed] = useState(false);
  const [subscribeError, setSubscribeError] = useState('');

  const handleAnchor = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (!onNavigate) return;
    e.preventDefault();
    onNavigate(href);
  };

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = newsletterEmail.trim();
    if (!cleaned) return;

    setSubscribeError('');
    if (!WEBHOOK_URL) {
      trackEvent('dispatch_list_joined', { synced_live: false });
      setSubscribed(true);
      setNewsletterEmail('');
      return;
    }

    setSubscribing(true);
    try {
      const res = await fetch(WEBHOOK_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({ mode: 'dispatch', email: cleaned }),
      });
      const json = await res.json();
      if (!json.ok) {
        setSubscribeError(json.error || 'Could not save your email. Please try again.');
        return;
      }
      trackEvent('dispatch_list_joined', { synced_live: true });
      setSubscribed(true);
      setNewsletterEmail('');
    } catch {
      setSubscribeError('Network issue saving your subscription. Please try again.');
    } finally {
      setSubscribing(false);
    }
  };

  return (
    <footer className="relative overflow-hidden bg-[#F1ECE2] border-t border-[#1A1714]/12 pt-16 sm:pt-20 pb-10 px-4 sm:px-8 linen-grain">
      <div className="mx-auto max-w-[1380px] relative z-10">
        {/* Top Row: Brand Overview + Cloth Dispatch Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-14 border-b border-[#1A1714]/12">
          <div className="lg:col-span-5">
            <RoyalLogo variant="footer" />
            <p className="mt-5 font-sans-ui text-[14px] leading-relaxed text-[#575048] max-w-[400px]">
              Bespoke and made-to-measure menswear crafted in Kanpur by Master Cutter{' '}
              <strong className="font-semibold text-[#1A1714]">{SHOP_INFO.owner}</strong> from
              imported European, British, and Japanese cloth.
            </p>
            <a
              href={SHOP_INFO.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent('google_maps_clicked', { location: 'footer_address' })}
              className="mt-4 inline-flex items-start gap-2 font-sans-ui text-[12.5px] text-[#575048] hover:text-[#9B7843] transition-colors"
            >
              <MapPin className="w-4 h-4 text-[#9B7843] shrink-0 mt-0.5" />
              <span>{SHOP_INFO.fullAddress}</span>
            </a>
          </div>

          <div className="lg:col-span-7 lg:pl-10">
            <p className="font-sans-ui text-[10.5px] font-semibold uppercase tracking-[0.2em] text-[#9B7843] mb-2">
              Seasonal Mill Arrivals & Trunk Shows
            </p>
            <h3 className="font-serif-editorial text-[1.9rem] text-[#1A1714] leading-snug mb-4">
              Receive private invitations when new European & Japanese bolts land in Kanpur.
            </h3>

            {subscribed ? (
              <div className="inline-flex items-center gap-2 rounded-full bg-[#FAF8F3] border border-[#9B7843]/40 px-5 py-3 font-sans-ui text-[12.5px] font-medium text-[#1A1714]">
                <Check className="w-4 h-4 text-[#9B7843]" />
                <span>You are on the Mark Man Tailors seasonal cloth dispatch list.</span>
              </div>
            ) : (
              <form
                onSubmit={handleSubscribe}
                className="space-y-2 max-w-[520px]"
              >
                <div className="flex flex-col sm:flex-row gap-3">
                  <input
                    type="email"
                    required
                    maxLength={160}
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    placeholder="Enter your email address"
                    aria-label="Email address for new collections"
                    className="flex-1 rounded-full border border-[#1A1714]/15 bg-[#FAF8F3] px-5 py-3 font-sans-ui text-[13px] text-[#1A1714] placeholder:text-[#7B7368] focus:border-[#9B7843] focus:outline-none"
                  />
                  <button
                    type="submit"
                    disabled={subscribing}
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-[#1A1714] px-6 py-3 font-sans-ui text-[11px] font-semibold uppercase tracking-[0.16em] text-[#FAF8F3] hover:bg-[#9B7843] transition-colors cursor-pointer shrink-0 disabled:opacity-60"
                  >
                    {subscribing ? (
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    ) : (
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    )}
                    <span>{subscribing ? 'Joining...' : 'Join List'}</span>
                  </button>
                </div>
                {subscribeError && (
                  <p className="font-sans-ui text-[12px] text-[#8A2C2C] pl-2">{subscribeError}</p>
                )}
              </form>
            )}
          </div>
        </div>

        {/* Centerpiece: Vonder-Inspired Monumental Light-Embossed Wordmark */}
        <div
          aria-hidden="true"
          className="py-10 sm:py-14 flex justify-center select-none overflow-hidden"
        >
          <p className="w-full text-center font-serif-editorial font-semibold tracking-[0.055em] uppercase text-[clamp(1.55rem,6.8vw,6.4rem)] leading-none text-[#1A1714]/[0.075] whitespace-nowrap">
            MARK MAN TAILORS
          </p>
        </div>

        {/* Bottom 4-Column Editorial Links */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 pt-10 border-t border-[#1A1714]/12">
          <div>
            <p className="font-sans-ui text-[10px] font-semibold uppercase tracking-[0.2em] text-[#9B7843] mb-3.5">
              Occasions
            </p>
            <ul className="space-y-2.5 font-sans-ui text-[13px] text-[#575048]">
              <li>
                <a
                  href="#occasions"
                  onClick={(e) => handleAnchor(e, '#occasions')}
                  className="hover:text-[#1A1714] transition-colors"
                >
                  Wedding & Sherwani
                </a>
              </li>
              <li>
                <a
                  href="#occasions"
                  onClick={(e) => handleAnchor(e, '#occasions')}
                  className="hover:text-[#1A1714] transition-colors"
                >
                  Office & Double-Breasted
                </a>
              </li>
              <li>
                <a
                  href="#occasions"
                  onClick={(e) => handleAnchor(e, '#occasions')}
                  className="hover:text-[#1A1714] transition-colors"
                >
                  Party & Farewell
                </a>
              </li>
              <li>
                <a
                  href="#occasions"
                  onClick={(e) => handleAnchor(e, '#occasions')}
                  className="hover:text-[#1A1714] transition-colors"
                >
                  Daily & Festive Wear
                </a>
              </li>
            </ul>
          </div>

          <div>
            <p className="font-sans-ui text-[10px] font-semibold uppercase tracking-[0.2em] text-[#9B7843] mb-3.5">
              Atelier
            </p>
            <ul className="space-y-2.5 font-sans-ui text-[13px] text-[#575048]">
              <li>
                <a
                  href="#configurator"
                  onClick={(e) => handleAnchor(e, '#configurator')}
                  className="hover:text-[#1A1714] transition-colors"
                >
                  Suit Configurator
                </a>
              </li>
              <li>
                <a
                  href="#craft"
                  onClick={(e) => handleAnchor(e, '#craft')}
                  className="hover:text-[#1A1714] transition-colors"
                >
                  1,100+ Stitch Craft
                </a>
              </li>
              <li>
                <a
                  href="#fabrics"
                  onClick={(e) => handleAnchor(e, '#fabrics')}
                  className="hover:text-[#1A1714] transition-colors"
                >
                  Imported Mills
                </a>
              </li>
              <li>
                <a
                  href="#process"
                  onClick={(e) => handleAnchor(e, '#process')}
                  className="hover:text-[#1A1714] transition-colors"
                >
                  6-Step Process
                </a>
              </li>
            </ul>
          </div>

          <div>
            <p className="font-sans-ui text-[10px] font-semibold uppercase tracking-[0.2em] text-[#9B7843] mb-3.5">
              Concierge
            </p>
            <ul className="space-y-2.5 font-sans-ui text-[13px] text-[#575048]">
              <li>
                <button
                  type="button"
                  onClick={() => onOpenModal('booking')}
                  className="hover:text-[#1A1714] transition-colors cursor-pointer"
                >
                  Schedule a Fitting
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenModal('call')}
                  className="hover:text-[#1A1714] transition-colors cursor-pointer"
                >
                  Book a Call
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenModal('custom')}
                  className="hover:text-[#1A1714] transition-colors cursor-pointer"
                >
                  Custom Stitch Query
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenModal('swatches')}
                  className="hover:text-[#1A1714] transition-colors cursor-pointer"
                >
                  Swatch Advisory
                </button>
              </li>
            </ul>
          </div>

          <div>
            <p className="font-sans-ui text-[10px] font-semibold uppercase tracking-[0.2em] text-[#9B7843] mb-3.5">
              Kanpur Showroom
            </p>
            <p className="font-sans-ui text-[12.5px] leading-relaxed text-[#575048]">
              {SHOP_INFO.addressLine1}
              <br />
              {SHOP_INFO.addressLine2}
              <br />
              Mon–Sat · 10:30 AM – 8:30 PM
            </p>
            <a
              href={SHOP_INFO.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent('google_maps_clicked', { location: 'footer_directions' })}
              className="mt-3 inline-flex items-center gap-1 font-sans-ui text-[11px] font-semibold uppercase tracking-[0.14em] text-[#9B7843] hover:text-[#1A1714]"
            >
              <span>Directions</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-[#1A1714]/10 flex flex-col sm:flex-row items-center justify-between gap-4 font-sans-ui text-[11px] text-[#7B7368]">
          <p>
            © {new Date().getFullYear()} Mark Man Tailors (Markman Tailors) · Master Cutter{' '}
            {SHOP_INFO.owner}
          </p>
          <p>Darshan Purwa · Gumti No. 5 · Kanpur, Uttar Pradesh</p>
        </div>
      </div>
    </footer>
  );
};
