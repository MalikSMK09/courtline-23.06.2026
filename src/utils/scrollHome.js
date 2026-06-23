export function isPageReload() {
  const entry = performance.getEntriesByType('navigation')[0];
  return entry?.type === 'reload';
}

export function scrollToHome({ behavior = 'auto' } = {}) {
  window.scrollTo({ top: 0, left: 0, behavior });
  document.documentElement.scrollTop = 0;
  document.body.scrollTop = 0;
}

export function clearHashFromUrl() {
  const { pathname, search } = window.location;
  if (window.location.hash) {
    window.history.replaceState(null, '', `${pathname}${search}`);
  }
}

/** Run on boot / reload — always land on home, never a deep hash. */
export function resetScrollOnReload() {
  if ('scrollRestoration' in window.history) {
    window.history.scrollRestoration = 'manual';
  }

  if (!isPageReload()) return false;

  clearHashFromUrl();
  scrollToHome({ behavior: 'auto' });
  return true;
}

/** After content is visible (e.g. post-preloader). */
export function ensureHomeScroll() {
  scrollToHome({ behavior: 'auto' });
}
