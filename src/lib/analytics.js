/**
 * Analytics abstraction — provider-agnostic.
 *
 * Set VITE_ANALYTICS_PROVIDER to "ga" (Google Analytics) or "umami".
 * Additional env vars per provider:
 *   GA:  VITE_GA_MEASUREMENT_ID
 *   Umami: VITE_UMAMI_WEBSITE_ID, optional VITE_UMAMI_SRC
 */

const PROVIDER = import.meta.env.VITE_ANALYTICS_PROVIDER || '';
const GA_ID = import.meta.env.VITE_GA_MEASUREMENT_ID || '';
const UMAMI_ID = import.meta.env.VITE_UMAMI_WEBSITE_ID || '';
const UMAMI_SRC = import.meta.env.VITE_UMAMI_SRC || 'https://cloud.umami.is/script.js';

let initialized = false;

function loadScript(src, attrs = {}) {
  if (document.querySelector(`script[data-analytics="${src}"]`)) return;
  const script = document.createElement('script');
  script.src = src;
  script.async = true;
  script.defer = true;
  script.dataset.analytics = src;
  Object.entries(attrs).forEach(([key, value]) => {
    script.setAttribute(key, value);
  });
  document.head.appendChild(script);
}

export function initAnalytics() {
  if (initialized || typeof window === 'undefined') return;
  initialized = true;

  if (PROVIDER === 'ga' && GA_ID) {
    loadScript(`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function gtag(...args) {
      window.dataLayer.push(args);
    };
    window.gtag('js', new Date());
    window.gtag('config', GA_ID, { send_page_view: true });
    return;
  }

  if (PROVIDER === 'umami' && UMAMI_ID) {
    loadScript(UMAMI_SRC, {
      'data-website-id': UMAMI_ID,
    });
  }
}

export function trackEvent(name, data = {}) {
  if (typeof window === 'undefined') return;

  if (PROVIDER === 'ga' && typeof window.gtag === 'function') {
    window.gtag('event', name, data);
    return;
  }

  if (PROVIDER === 'umami' && typeof window.umami === 'object' && typeof window.umami.track === 'function') {
    window.umami.track(name, data);
  }
}
