import { useRef, useMemo } from 'react';
import { motion } from 'motion/react';
import CountUp from '../animations/CountUp';
import LoadingVideo from '../ui/LoadingVideo';
import BookingLink from '../ui/BookingLink';
import { useSafeAutoplayVideo } from '../../hooks/useSafeAutoplayVideo';
import useVenueStats from '../../hooks/useVenueStats';
import { formatDateId } from '../../utils/formatDateId';
import { AYO_STARTING_PRICE_IDR } from '../../config/ayoSnapshot';

export default function HeroSection() {
  const videoRef = useRef(null);
  const venueStats = useVenueStats();
  useSafeAutoplayVideo(videoRef, { enabled: true, loop: true });

  const startingPriceK = Math.round(AYO_STARTING_PRICE_IDR / 1000);

  const stats = useMemo(() => [
    { value: 2, suffix: '', label: 'Premium Courts (IPF-Certified)', decimals: 0 },
    {
      value: venueStats.rating,
      suffix: '',
      label: `Rating · ${venueStats.review_count} Reviews`,
      decimals: 1,
    },
    { value: startingPriceK, suffix: 'K', label: 'Mulai per sesi', decimals: 0 },
  ], [venueStats, startingPriceK]);

  return (
    <section id="hero" className="relative flex min-h-screen items-center overflow-hidden">
      {/* Background Video */}
      <div className="absolute inset-0 overflow-hidden">
        <LoadingVideo
          ref={videoRef}
          muted
          loop
          playsInline
          preload="auto"
          poster="/images/fasilitas/sarana/hero-poster.jpg"
          wrapperClassName="h-full w-full"
          posterClassName="scale-105 object-cover"
          className="h-full w-full scale-105 object-cover"
          shimmerDuration={1.5}
        >
          <source src="/videos/halaman-utama.mp4" type="video/mp4" />
        </LoadingVideo>

        {/* Overlay tipis agar video tetap tajam, teks tetap terbaca */}
        <div
          className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-b from-slate-950/55 via-slate-900/25 to-slate-950/65"
          aria-hidden="true"
        />
      </div>

      {/* Content */}
      <div className="container-court relative z-10 py-32 pt-24 sm:pt-32">
        <div className="max-w-3xl">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.8 }}
            className="mb-4 inline-block rounded-full border border-court-400/40 bg-court-500/10 px-4 py-1.5 text-sm font-medium text-court-300 backdrop-blur-sm"
          >
            Premium Indoor Padel · Cimahi
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.0 }}
            className="font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-7xl"
          >
            Premium Indoor
            <br />
            <span className="text-gradient">Padel Experience</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 1.2 }}
            className="mt-6 max-w-xl text-lg leading-relaxed text-gray-300"
          >
            Courtline menghadirkan pengalaman bermain padel premium dengan fasilitas kelas dunia. Nikmati 2 lapangan IPF-Certified yang dirancang untuk kenyamanan dan performa terbaik Anda.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 1.4 }}
            className="mt-8 flex flex-wrap gap-4"
          >
            <BookingLink className="btn-primary px-8 py-4 text-base">
              Book Now
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
            </BookingLink>
            <a href="#about" className="btn-secondary border-white/30 px-8 py-4 text-base text-white hover:bg-white/10">
              Lihat Lapangan
            </a>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.6 }}
            className="mt-16 grid gap-6 rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-md sm:grid-cols-3"
          >
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="font-display text-3xl font-bold text-white sm:text-4xl">
                  <CountUp end={stat.value} suffix={stat.suffix} decimals={stat.decimals} />
                </div>
                <p className="mt-1 text-sm text-gray-400">{stat.label}</p>
              </div>
            ))}
          </motion.div>
          {venueStats.updated_at && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 1.8 }}
              className="mt-4 text-xs text-gray-400"
            >
              Berdasarkan data yang diperbarui secara berkala · Diperbarui pada:{' '}
              {formatDateId(venueStats.updated_at)}
            </motion.p>
          )}
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.2 }}
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2"
      >
        <motion.a
          href="#about"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          className="flex flex-col items-center gap-2 text-xs text-gray-400"
        >
          <span>Scroll</span>
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </motion.a>
      </motion.div>
    </section>
  );
}
