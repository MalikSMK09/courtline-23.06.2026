import { galleryPhotos } from '../data/galleryPhotos';

const ASSET_TIMEOUT_MS = 8000;
const VIDEO_TIMEOUT_MS = 15000;
const MIN_LOADING_MS = 700;

const IMAGE_ASSETS = [
  ...new Set([
    ...galleryPhotos.map((photo) => photo.src),
    '/images/courtline.jpeg',
    '/images/courtline-transparan.png',
    '/images/fasilitas/sarana/courtlineplayingrules.jpg',
    '/images/fasilitas/sarana/aturanmerokok.png',
    '/images/fasilitas/sarana/hero-poster.jpg',
    '/favicon.svg',
  ]),
];

const VIDEO_ASSETS = ['/videos/halaman-utama.mp4', '/videos/foto-per-foto.mp4'];

function withTimeout(promise, ms) {
  return Promise.race([
    promise,
    new Promise((resolve) => {
      setTimeout(() => resolve({ timedOut: true }), ms);
    }),
  ]);
}

function preloadImage(src) {
  return new Promise((resolve) => {
    const img = new Image();
    const finish = (ok) => resolve({ type: 'image', src, ok });

    img.onload = () => finish(true);
    img.onerror = () => finish(false);
    img.src = src;
  });
}

function preloadVideo(src) {
  return new Promise((resolve) => {
    const video = document.createElement('video');
    let settled = false;

    const finish = (ok) => {
      if (settled) return;
      settled = true;
      clearTimeout(timeout);
      video.pause();
      try {
        video.currentTime = 0;
      } catch {
        /* ignore */
      }
      video.removeAttribute('src');
      video.load();
      resolve({ type: 'video', src, ok });
    };

    const timeout = setTimeout(() => finish(false), VIDEO_TIMEOUT_MS);

    video.preload = 'auto';
    video.muted = true;
    video.defaultMuted = true;
    video.playsInline = true;
    video.autoplay = false;

    const onReady = () => finish(true);

    video.addEventListener('canplaythrough', onReady, { once: true });
    video.addEventListener(
      'loadeddata',
      () => {
        if (video.readyState >= HTMLMediaElement.HAVE_ENOUGH_DATA) onReady();
      },
      { once: true },
    );
    video.onerror = () => finish(false);

    video.src = src;
    video.load();
  });
}

function preloadFonts() {
  if (typeof document === 'undefined' || !document.fonts) {
    return Promise.resolve({ type: 'font', src: 'google-fonts', ok: true });
  }

  return withTimeout(
    document.fonts.ready.then(() => ({ type: 'font', src: 'google-fonts', ok: true })),
    4000,
  ).then((result) => {
    if (result?.timedOut) {
      return { type: 'font', src: 'google-fonts', ok: false };
    }
    return result;
  });
}

/**
 * Preload critical images, videos, icons, and fonts before showing the app.
 * Always resolves — failed assets are reported but do not block the UI.
 *
 * @param {(progress: number) => void} [onProgress] 0–100
 * @returns {Promise<{ failed: string[], total: number, loaded: number }>}
 */
export async function preloadAppAssets(onProgress) {
  const tasks = [
    ...IMAGE_ASSETS.map((src) => () => withTimeout(preloadImage(src), ASSET_TIMEOUT_MS)),
    ...VIDEO_ASSETS.map((src) => () => preloadVideo(src)),
    () => preloadFonts(),
  ];

  const total = tasks.length;
  let loaded = 0;
  const failed = [];
  const startedAt = Date.now();

  const report = () => {
    const pct = total === 0 ? 100 : Math.round((loaded / total) * 100);
    onProgress?.(Math.min(pct, 99));
  };

  report();

  await Promise.all(
    tasks.map(async (run) => {
      const result = await run();
      if (result?.timedOut) {
        failed.push('timeout');
      } else if (result && result.ok === false) {
        failed.push(result.src);
      }
      loaded += 1;
      report();
    }),
  );

  const elapsed = Date.now() - startedAt;
  if (elapsed < MIN_LOADING_MS) {
    await new Promise((r) => setTimeout(r, MIN_LOADING_MS - elapsed));
  }

  onProgress?.(100);

  return {
    failed: failed.filter(Boolean),
    total,
    loaded,
  };
}

export { IMAGE_ASSETS, VIDEO_ASSETS, MIN_LOADING_MS };
