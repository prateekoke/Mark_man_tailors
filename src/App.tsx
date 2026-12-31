import { Suspense, lazy, useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { MillMarquee } from './components/MillMarquee';
import { ScrollStatement } from './components/ScrollStatement';
import { OccasionShowcase } from './components/OccasionShowcase';
import { CraftsmanshipSection } from './components/CraftsmanshipSection';
import { ProcessSection } from './components/ProcessSection';
import { ImportedFabricsSection } from './components/ImportedFabricsSection';
import { ServicesSection } from './components/ServicesSection';
import { ClientNotesSection } from './components/ClientNotesSection';
import { VisitAtelierSection } from './components/VisitAtelierSection';
import { AtelierFaqSection } from './components/AtelierFaqSection';
import { Footer } from './components/Footer';
import { BookingMode } from './components/AtelierBookingWidget';
import { OccasionItem } from './data/atelierData';
import { trackEvent } from './utils/analytics';

const loadConfigurator = () =>
  import('./components/BespokeConfigurator').then((m) => ({ default: m.BespokeConfigurator }));
const loadBookingSection = () =>
  import('./components/BookingSection').then((m) => ({ default: m.BookingSection }));
const loadAtelierModals = () =>
  import('./components/AtelierModals').then((m) => ({ default: m.AtelierModals }));

const BespokeConfigurator = lazy(loadConfigurator);
const BookingSection = lazy(loadBookingSection);
const AtelierModals = lazy(loadAtelierModals);

const SectionFallback = ({ id, bgClass }: { id: string; bgClass: string }) => (
  <section id={id} aria-busy="true" className={`py-20 sm:py-28 px-4 sm:px-8 ${bgClass}`}>
    <div className="mx-auto max-w-[1380px] min-h-[540px] rounded-[2rem] bg-[#FAF8F3]/60 border border-[#1A1714]/8 animate-pulse" />
  </section>
);

export function App() {
  const [modalOpen, setModalOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [modalMode, setModalMode] = useState<BookingMode>('booking');
  const [prefillNote, setPrefillNote] = useState('');
  const [calendarVersion, setCalendarVersion] = useState(0);
  const lenisRef = useRef<Lenis | null>(null);

  // Initialize Lenis silky momentum scroll (matching vonder.ai smoothness)
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Warm lazy-loaded interactive bundles silently during browser idle time
  useEffect(() => {
    const win = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    const modalTimer = window.setTimeout(() => {
      void loadAtelierModals();
    }, 350);

    const preloadChunks = () => {
      void loadConfigurator();
      void loadBookingSection();
    };

    if (typeof win.requestIdleCallback === 'function') {
      const id = win.requestIdleCallback(preloadChunks, { timeout: 1500 });
      return () => {
        window.clearTimeout(modalTimer);
        win.cancelIdleCallback?.(id);
      };
    }

    const timer = window.setTimeout(preloadChunks, 900);
    return () => {
      window.clearTimeout(modalTimer);
      window.clearTimeout(timer);
    };
  }, []);

  // Lock background scroll & pause Lenis cleanly when modal or side drawer is open
  useEffect(() => {
    if (!modalOpen && !drawerOpen) {
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
      lenisRef.current?.start();
      return;
    }

    lenisRef.current?.stop();
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (modalOpen) setModalOpen(false);
        if (drawerOpen) setDrawerOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
      lenisRef.current?.start();
    };
  }, [modalOpen, drawerOpen]);

  const scrollToSection = useCallback((href: string) => {
    // Unlock root overflow & resume Lenis immediately when navigating out of an open drawer
    document.body.style.overflow = '';
    document.documentElement.style.overflow = '';
    lenisRef.current?.start();

    const performScroll = () => {
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
      lenisRef.current?.start();
      lenisRef.current?.resize();

      if (href === '#top') {
        if (lenisRef.current) {
          lenisRef.current.scrollTo(0, { duration: 1.0, force: true });
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
        return;
      }

      const el = document.querySelector(href) as HTMLElement | null;
      if (!el) return;

      // Measure the inner content wrapper (excluding outer py-20/py-28 section padding)
      // so the actual heading & focal grid land centered in the usable viewport
      const targetEl = (el.firstElementChild as HTMLElement) ?? el;
      const rect = targetEl.getBoundingClientRect();
      const contentTop = rect.top + window.scrollY;
      const contentHeight = rect.height;
      const vh = window.innerHeight;
      const navClearance = 86;
      const usableH = Math.max(320, vh - navClearance);

      const targetY =
        contentHeight <= usableH
          ? Math.max(0, contentTop - navClearance - (usableH - contentHeight) / 2)
          : Math.max(0, contentTop - navClearance - 20);

      if (lenisRef.current) {
        lenisRef.current.scrollTo(targetY, { duration: 1.05, force: true });
      } else {
        window.scrollTo({ top: targetY, behavior: 'smooth' });
      }
    };

    requestAnimationFrame(() => {
      requestAnimationFrame(performScroll);
    });
  }, []);

  const handleOpenModal = (mode: BookingMode, prefill?: string) => {
    trackEvent('open_concierge_modal', { mode, has_prefill: Boolean(prefill) });
    setModalMode(mode);
    setPrefillNote(prefill ?? '');
    setModalOpen(true);
  };

  const handleCommissionLook = (item: OccasionItem) => {
    trackEvent('occasion_commission_clicked', {
      occasion_id: item.id,
      title: item.title,
      category: item.category,
    });
    handleOpenModal(
      'custom',
      `Interested in commissioning: ${item.title} (${item.cloth} · ${item.mill}). Target timeline: ${item.turnaround}.`
    );
  };

  const handleConfigBrief = (summary: string) => {
    handleOpenModal('custom', summary);
  };

  const isBackgroundLocked = modalOpen || drawerOpen;

  return (
    <div className="min-h-screen bg-[#FAF8F3] text-[#1A1714]">
      <Navbar
        onOpenModal={handleOpenModal}
        onNavigate={scrollToSection}
        drawerOpen={drawerOpen}
        onDrawerOpenChange={setDrawerOpen}
      />

      <div
        inert={isBackgroundLocked}
        aria-hidden={isBackgroundLocked || undefined}
        className={isBackgroundLocked ? 'pointer-events-none select-none' : undefined}
      >
        <main>
          <HeroSection onOpenModal={handleOpenModal} onNavigate={scrollToSection} />
          <MillMarquee />
          <ScrollStatement onOpenModal={handleOpenModal} />
          <OccasionShowcase onCommissionLook={handleCommissionLook} />
          <Suspense fallback={<SectionFallback id="configurator" bgClass="bg-[#F3EFE6]/70 border-y border-[#1A1714]/10" />}>
            <BespokeConfigurator onSendConfigBrief={handleConfigBrief} />
          </Suspense>
          <CraftsmanshipSection onOpenModal={handleOpenModal} />
          <ImportedFabricsSection onOpenModal={handleOpenModal} />
          <ProcessSection />
          <ServicesSection onOpenModal={handleOpenModal} />
          <ClientNotesSection />
          <Suspense fallback={<SectionFallback id="book" bgClass="bg-[#F3EFE6]/70 border-y border-[#1A1714]/10" />}>
            <BookingSection
              calendarVersion={calendarVersion}
              onBookingConfirmed={() => setCalendarVersion((v) => v + 1)}
            />
          </Suspense>
          <VisitAtelierSection />
          <AtelierFaqSection />
        </main>

        <Footer onOpenModal={handleOpenModal} onNavigate={scrollToSection} />
      </div>

      <Suspense fallback={null}>
        <AtelierModals
          modalOpen={modalOpen}
          drawerOpen={drawerOpen}
          modalMode={modalMode}
          prefillNote={prefillNote}
          onModeChange={setModalMode}
          onCloseModal={() => setModalOpen(false)}
          onOpenModal={handleOpenModal}
          calendarVersion={calendarVersion}
          onBookingConfirmed={() => setCalendarVersion((v) => v + 1)}
        />
      </Suspense>

      <Analytics />
      <SpeedInsights />
    </div>
  );
}

export default App;
