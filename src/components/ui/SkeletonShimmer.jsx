import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';

/**
 * Primitive shimmer block — reusable for images, videos, and text placeholders.
 *
 * @param {number} shimmerDuration  Seconds for one shimmer sweep (default 1.5)
 * @param {'default'|'dark'} variant  Palette for light or dark backgrounds
 */
export function ShimmerBlock({
  className = '',
  shimmerDuration = 1.5,
  variant = 'default',
}) {
  const baseBg =
    variant === 'dark'
      ? 'bg-white/[0.08]'
      : 'bg-gradient-to-br from-gray-200 via-gray-100 to-gray-200 dark:from-gray-800 dark:via-gray-700 dark:to-gray-800';

  const highlight =
    variant === 'dark'
      ? 'from-transparent via-white/20 to-transparent'
      : 'from-transparent via-white/70 to-transparent dark:via-white/12';

  return (
    <div
      className={`relative overflow-hidden rounded-md shadow-inner ${baseBg} ${className}`}
      aria-hidden="true"
    >
      <motion.div
        className={`absolute inset-y-0 w-[55%] bg-gradient-to-r ${highlight}`}
        initial={{ x: '-120%' }}
        animate={{ x: '220%' }}
        transition={{
          duration: shimmerDuration,
          repeat: Infinity,
          ease: 'linear',
        }}
      />
    </div>
  );
}

/**
 * Card-style skeleton layout (banner, avatar, text rows, stat blocks).
 */
export function SkeletonShimmerCard({
  shimmerDuration = 1.5,
  className = '',
  variant = 'default',
}) {
  const cardSurface =
    variant === 'dark'
      ? 'border-white/10 bg-gray-900/80 shadow-black/30'
      : 'border-gray-200/80 bg-white shadow-gray-200/50 dark:border-gray-800 dark:bg-gray-900 dark:shadow-gray-950/40';

  const blockVariant = variant === 'dark' ? 'dark' : 'default';

  return (
    <div
      className={`overflow-hidden rounded-2xl border p-5 shadow-lg sm:p-6 ${cardSurface} ${className}`}
      aria-busy="true"
      aria-label="Memuat konten"
    >
      <ShimmerBlock
        shimmerDuration={shimmerDuration}
        variant={blockVariant}
        className="h-36 w-full rounded-xl sm:h-44"
      />

      <div className="relative -mt-7 mb-5 sm:-mt-8">
        <ShimmerBlock
          shimmerDuration={shimmerDuration}
          variant={blockVariant}
          className={`h-14 w-14 rounded-full border-4 sm:h-16 sm:w-16 ${
            variant === 'dark' ? 'border-gray-900' : 'border-white dark:border-gray-900'
          }`}
        />
      </div>

      <ShimmerBlock
        shimmerDuration={shimmerDuration}
        variant={blockVariant}
        className="mb-3 h-4 w-2/5 max-w-[10rem] rounded-md"
      />
      <ShimmerBlock
        shimmerDuration={shimmerDuration}
        variant={blockVariant}
        className="mb-5 h-3 w-full rounded-md"
      />

      <div className="mb-5 grid grid-cols-3 gap-2 sm:gap-3">
        <ShimmerBlock shimmerDuration={shimmerDuration} variant={blockVariant} className="h-11 rounded-lg sm:h-12" />
        <ShimmerBlock shimmerDuration={shimmerDuration} variant={blockVariant} className="h-11 rounded-lg sm:h-12" />
        <ShimmerBlock shimmerDuration={shimmerDuration} variant={blockVariant} className="h-11 rounded-lg sm:h-12" />
      </div>

      <ShimmerBlock
        shimmerDuration={shimmerDuration}
        variant={blockVariant}
        className="h-3 w-full rounded-md"
      />
    </div>
  );
}

/**
 * Skeleton loader with optional simulated fetch delay.
 * When `loading` is omitted, `loadDelay` drives an internal timer (demo / simulation).
 *
 * @param {number} shimmerDuration  Shimmer sweep duration in seconds (default 1.5)
 * @param {number} loadDelay        Simulated fetch delay in ms (default 2500)
 * @param {boolean} [loading]       Controlled loading state; skips internal timer when set
 */
export default function SkeletonShimmer({
  children,
  loading: loadingProp,
  shimmerDuration = 1.5,
  loadDelay = 2500,
  variant = 'default',
  className = '',
  onLoadingComplete,
}) {
  const isControlled = loadingProp !== undefined;
  const [internalLoading, setInternalLoading] = useState(!isControlled);

  const loading = isControlled ? loadingProp : internalLoading;

  useEffect(() => {
    if (isControlled) return undefined;

    setInternalLoading(true);
    const timer = window.setTimeout(() => {
      setInternalLoading(false);
      onLoadingComplete?.();
    }, loadDelay);

    return () => window.clearTimeout(timer);
  }, [isControlled, loadDelay, onLoadingComplete]);

  return (
    <div className={className}>
      <AnimatePresence mode="wait">
        {loading ? (
          <motion.div
            key="skeleton"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <SkeletonShimmerCard shimmerDuration={shimmerDuration} variant={variant} />
          </motion.div>
        ) : (
          <motion.div
            key="content"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            {children}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/**
 * Interactive demo — reload to replay skeleton → content transition.
 *
 * @example
 * <SkeletonShimmerExample shimmerDuration={1.5} loadDelay={2500} />
 */
export function SkeletonShimmerExample({
  shimmerDuration = 1.5,
  loadDelay = 2500,
}) {
  const [key, setKey] = useState(0);

  const reload = useCallback(() => setKey((k) => k + 1), []);

  return (
    <div className="mx-auto w-full max-w-md px-4">
      <SkeletonShimmer
        key={key}
        shimmerDuration={shimmerDuration}
        loadDelay={loadDelay}
      >
        <article className="overflow-hidden rounded-2xl border border-gray-200/80 bg-white p-5 shadow-lg dark:border-gray-800 dark:bg-gray-900 sm:p-6">
          <div className="h-36 overflow-hidden rounded-xl bg-gradient-to-br from-court-600 to-court-800 sm:h-44" />
          <div className="relative -mt-7 mb-4 sm:-mt-8">
            <div className="flex h-14 w-14 items-center justify-center rounded-full border-4 border-white bg-court-500 text-lg font-bold text-white dark:border-gray-900 sm:h-16 sm:w-16">
              CL
            </div>
          </div>
          <h3 className="font-display text-lg font-bold tracking-tight sm:text-xl">Courtline Padel</h3>
          <p className="mt-2 text-sm leading-relaxed text-gray-600 dark:text-gray-400">
            Premium indoor padel venue di Cimahi dengan lapangan IPF-Certified dan fasilitas lengkap.
          </p>
          <div className="mt-5 grid grid-cols-3 gap-2 text-center sm:gap-3">
            {['2 Lapangan', '5.0 Rating', '95K+'].map((label) => (
              <div
                key={label}
                className="rounded-lg bg-gray-50 px-2 py-3 text-xs font-semibold text-gray-700 dark:bg-gray-800 dark:text-gray-300 sm:text-sm"
              >
                {label}
              </div>
            ))}
          </div>
          <p className="mt-5 text-xs text-gray-400 dark:text-gray-500">Konten siap — ganti dengan data asli Anda.</p>
        </article>
      </SkeletonShimmer>

      <div className="mt-6 flex justify-center">
        <button
          type="button"
          onClick={reload}
          className="rounded-full border border-gray-200 bg-white px-5 py-2 text-sm font-medium text-gray-700 shadow-sm transition hover:border-court-300 hover:text-court-700 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-300 dark:hover:border-court-600 dark:hover:text-court-400"
        >
          Reload
        </button>
      </div>
    </div>
  );
}
