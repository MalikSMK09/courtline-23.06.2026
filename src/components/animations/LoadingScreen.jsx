import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';

/**
 * Fullscreen splash / preloader — reusable across the app.
 *
 * @param {number} progress  Real load progress 0–100
 * @param {boolean} ready    All assets finished (success or fallback)
 * @param {() => void} onComplete  Called after fade-out completes
 * @param {number} [failedCount]  Optional count of assets that failed
 */
export default function LoadingScreen({ progress = 0, ready = false, onComplete, failedCount = 0 }) {
  const [show, setShow] = useState(true);
  const [displayProgress, setDisplayProgress] = useState(0);
  const loadingText = 'Loading Courtline Experience...';
  const [textIndex, setTextIndex] = useState(0);

  useEffect(() => {
    setDisplayProgress((prev) => Math.max(prev, progress));
  }, [progress]);

  useEffect(() => {
    if (!ready || displayProgress < 100) return undefined;

    const timer = setTimeout(() => {
      setShow(false);
      setTimeout(onComplete, 550);
    }, 350);

    return () => clearTimeout(timer);
  }, [ready, displayProgress, onComplete]);

  useEffect(() => {
    if (textIndex >= loadingText.length) return undefined;
    const timer = setTimeout(() => setTextIndex((i) => i + 1), 45);
    return () => clearTimeout(timer);
  }, [textIndex, loadingText.length]);

  const statusLabel =
    displayProgress < 35
      ? 'Memuat aset…'
      : displayProgress < 70
        ? 'Menyiapkan gambar & video…'
        : displayProgress < 100
          ? 'Hampir siap…'
          : 'Selamat datang';

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 z-[300] flex flex-col items-center justify-center overflow-hidden bg-[#020617]"
          style={{
            backgroundColor: '#020617',
            backgroundImage: [
              'linear-gradient(155deg, #020617 0%, #0f172a 38%, #0a1628 62%, #020617 100%)',
              'radial-gradient(ellipse 90% 70% at 12% 8%, rgba(30, 58, 138, 0.42) 0%, rgba(15, 23, 42, 0.2) 42%, transparent 72%)',
              'radial-gradient(ellipse 85% 65% at 88% 92%, rgba(30, 58, 138, 0.38) 0%, rgba(15, 23, 42, 0.15) 45%, transparent 70%)',
              'radial-gradient(ellipse 80% 55% at 50% 0%, rgba(255, 255, 255, 0.08) 0%, transparent 62%)',
            ].join(', '),
          }}
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          aria-live="polite"
          aria-busy="true"
          aria-label="Memuat halaman Courtline"
        >
          {/* Animated glow layers */}
          <motion.div
            className="pointer-events-none absolute -left-[18%] -top-[12%] h-[72vmin] w-[72vmin] rounded-full"
            style={{
              background:
                'radial-gradient(circle, rgba(30, 58, 138, 0.55) 0%, rgba(30, 58, 138, 0.12) 42%, transparent 72%)',
            }}
            animate={{ opacity: [0.45, 0.72, 0.45], scale: [1, 1.06, 1], x: [0, 28, 0], y: [0, 18, 0] }}
            transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
            aria-hidden="true"
          />

          <motion.div
            className="pointer-events-none absolute -bottom-[14%] -right-[16%] h-[68vmin] w-[68vmin] rounded-full"
            style={{
              background:
                'radial-gradient(circle, rgba(30, 58, 138, 0.5) 0%, rgba(15, 23, 42, 0.15) 45%, transparent 70%)',
            }}
            animate={{ opacity: [0.4, 0.68, 0.4], scale: [1, 1.05, 1], x: [0, -22, 0], y: [0, -14, 0] }}
            transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut', delay: 1.2 }}
            aria-hidden="true"
          />

          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse 80% 55% at 50% 0%, rgba(255, 255, 255, 0.08) 0%, transparent 62%)',
            }}
            aria-hidden="true"
          />

          <div className="loading-screen-shimmer pointer-events-none absolute inset-0" aria-hidden="true" />
          <div className="loading-screen-grain pointer-events-none absolute inset-0" aria-hidden="true" />

          <div className="relative z-10 flex flex-col items-center gap-8 px-6">
            <motion.img
              src="/images/courtline-transparan.png"
              alt="Courtline"
              loading="eager"
              decoding="async"
              draggable={false}
              className="h-14 w-auto translate-x-3 object-contain drop-shadow-[0_8px_32px_rgba(0,0,0,0.55)] sm:h-20 sm:translate-x-4"
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            />

            <motion.p
              className="h-6 font-mono text-sm tracking-wide text-white/85"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.25 }}
            >
              {loadingText.slice(0, textIndex)}
              <motion.span
                animate={{ opacity: [1, 0] }}
                transition={{ duration: 0.6, repeat: Infinity }}
                className="ml-0.5 inline-block h-4 w-0.5 bg-white/70 align-middle"
              />
            </motion.p>

            <motion.div
              className="w-64 sm:w-80"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15, duration: 0.45 }}
            >
              <div className="mb-2 flex justify-between text-xs text-white/55">
                <span>{statusLabel}</span>
                <span className="tabular-nums text-white/70">{displayProgress}%</span>
              </div>
              <div className="loading-screen-progress-track">
                <motion.div
                  className="loading-screen-progress-fill h-full rounded-full"
                  initial={{ width: 0 }}
                  animate={{ width: `${displayProgress}%` }}
                  transition={{ duration: 0.35, ease: 'easeOut' }}
                />
              </div>
              {failedCount > 0 && (
                <p className="mt-2 text-center text-[10px] text-white/40">
                  Beberapa aset dimuat dengan fallback ({failedCount})
                </p>
              )}
            </motion.div>

            <motion.p
              className="text-xs tracking-[0.2em] text-white/40 uppercase"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.45 }}
            >
              Premium Indoor Padel · Cimahi
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
