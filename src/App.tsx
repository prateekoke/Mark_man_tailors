import { useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { MillMarquee } from './components/MillMarquee';
import { ScrollStatement } from './components/ScrollStatement';
import { OccasionShowcase } from './components/OccasionShowcase';
import { BespokeConfigurator } from './components/BespokeConfigurator';
import { CraftsmanshipSection } from './components/CraftsmanshipSection';
import { ProcessSection } from './components/ProcessSection';
import { ImportedFabricsSection } from './components/ImportedFabricsSection';
import { ServicesSection } from './components/ServicesSection';
import { ClientNotesSection } from './components/ClientNotesSection';
import { BookingSection } from './components/BookingSection';
import { VisitAtelierSection } from './components/VisitAtelierSection';
import { Footer } from './components/Footer';
import { AtelierModals } from './components/AtelierModals';
import { BookingMode } from './components/AtelierBookingWidget';
import { OccasionItem } from './data/atelierData';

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

  // Lock background scroll & pause Lenis cleanly when modal or side drawer is open
  useEffect(() => {
    if (!modalOpen && !drawerOpen) {
      lenisRef.current?.start();
      return;
    }

    lenisRef.current?.stop();
    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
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
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
      window.removeEventListener('keydown', onKeyDown);
      lenisRef.current?.start();
    };
  }, [modalOpen, drawerOpen]);

  const scrollToSection = useCallback((href: string) => {
    if (href === '#top') {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(0, { duration: 1.0 });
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
      lenisRef.current.scrollTo(targetY, { duration: 1.05 });
    } else {
      window.scrollTo({ top: targetY, behavior: 'smooth' });
    }
  }, []);

  const handleOpenModal = (mode: BookingMode, prefill?: string) => {
    setModalMode(mode);
    setPrefillNote(prefill ?? '');
    setModalOpen(true);
  };

  const handleCommissionLook = (item: OccasionItem) => {
    handleOpenModal(
      'custom',
      `Interested in commissioning: ${item.title} (${item.cloth} · ${item.mill}). Target timeline: ${item.turnaround}.`
    );
  };

  const handleConfigBrief = (summary: string) => {
    handleOpenModal('custom', summary);
  };

  return (
    <div className="min-h-screen bg-[#FAF8F3] text-[#1A1714]">
      <Navbar
        onOpenModal={handleOpenModal}
        onNavigate={scrollToSection}
        drawerOpen={drawerOpen}
        onDrawerOpenChange={setDrawerOpen}
      />

      <main>
        <HeroSection onOpenModal={handleOpenModal} onNavigate={scrollToSection} />
        <MillMarquee />
        <ScrollStatement onOpenModal={handleOpenModal} />
        <OccasionShowcase onCommissionLook={handleCommissionLook} />
        <BespokeConfigurator onSendConfigBrief={handleConfigBrief} />
        <CraftsmanshipSection onOpenModal={handleOpenModal} />
        <ImportedFabricsSection onOpenModal={handleOpenModal} />
        <ProcessSection />
        <ServicesSection onOpenModal={handleOpenModal} />
        <ClientNotesSection />
        <BookingSection
          calendarVersion={calendarVersion}
          onBookingConfirmed={() => setCalendarVersion((v) => v + 1)}
        />
        <VisitAtelierSection />
      </main>

      <Footer onOpenModal={handleOpenModal} onNavigate={scrollToSection} />

      <AtelierModals
        modalOpen={modalOpen}
        modalMode={modalMode}
        prefillNote={prefillNote}
        onModeChange={setModalMode}
        onCloseModal={() => setModalOpen(false)}
        onOpenModal={handleOpenModal}
        calendarVersion={calendarVersion}
        onBookingConfirmed={() => setCalendarVersion((v) => v + 1)}
      />
    </div>
  );
}

export default App;
