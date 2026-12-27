import { track as trackVercel } from '@vercel/analytics';

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export type AnalyticsParams = Record<string, string | number | boolean | undefined>;

/**
 * Fires unified conversion & engagement events to both Google Analytics 4 (when
 * configured via VITE_GA_MEASUREMENT_ID) and Vercel Web Analytics without ever
 * blocking UI interactions.
 */
export function trackEvent(eventName: string, params?: AnalyticsParams): void {
  if (typeof window === 'undefined') return;

  try {
    if (typeof window.gtag === 'function') {
      window.gtag('event', eventName, params ?? {});
    }
  } catch {
    // Ignore GA errors so user interactions never fail
  }

  try {
    const cleanParams: Record<string, string | number | boolean> = {};
    if (params) {
      for (const [k, v] of Object.entries(params)) {
        if (v !== undefined) cleanParams[k] = v;
      }
    }
    trackVercel(eventName, cleanParams);
  } catch {
    // Ignore Vercel custom event errors (e.g. Hobby plan limits or blocked scripts)
  }
}
