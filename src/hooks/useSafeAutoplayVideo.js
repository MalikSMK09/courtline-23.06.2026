import { useEffect } from 'react';
import { useAppReady } from '../context/AppReadyContext';

/**
 * Starts a muted, inline video only after the app finished loading.
 * Resets to t=0 before play to avoid clipped beginnings.
 */
export function useSafeAutoplayVideo(
  videoRef,
  { enabled = true, loop = true, pauseWhenDisabled = true } = {},
) {
  const isAppReady = useAppReady();

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return undefined;

    video.muted = true;
    video.defaultMuted = true;
    video.playsInline = true;
    video.preload = 'auto';
    video.loop = loop;
    video.autoplay = false;
    video.pause();

    if (!isAppReady || !enabled) {
      if (pauseWhenDisabled) video.pause();
      return undefined;
    }

    const playFromStart = () => {
      try {
        video.currentTime = 0;
      } catch {
        /* ignore seek errors */
      }
      video.play().catch(() => {});
    };

    if (video.readyState >= HTMLMediaElement.HAVE_FUTURE_DATA) {
      playFromStart();
      return undefined;
    }

    const onCanPlayThrough = () => playFromStart();
    video.addEventListener('canplaythrough', onCanPlayThrough, { once: true });

    return () => {
      video.removeEventListener('canplaythrough', onCanPlayThrough);
    };
  }, [videoRef, isAppReady, enabled, loop, pauseWhenDisabled]);
}
