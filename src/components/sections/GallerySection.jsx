import { useRef, useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, A11y, EffectCreative, Autoplay } from 'swiper/modules';
import ScrollReveal from '../animations/ScrollReveal';
import GalleryModal from '../gallery/GalleryModal';
import { galleryPhotos } from '../../data/galleryPhotos';
import { useSafeAutoplayVideo } from '../../hooks/useSafeAutoplayVideo';
import LoadingImage from '../ui/LoadingImage';
import LoadingVideo from '../ui/LoadingVideo';
import BookingLink from '../ui/BookingLink';

import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/effect-creative';

function GallerySlideCard({ photo, index, isActive, onImageClick }) {
  const textOnLeft = index % 2 === 0;

  const textPanel = (
    <motion.div
      key={`text-${index}-${isActive}`}
      initial={{ opacity: 0, x: textOnLeft ? -48 : 48 }}
      animate={isActive ? { opacity: 1, x: 0 } : { opacity: 0.4, x: 0 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="flex flex-col justify-center px-6 py-8 sm:px-8 lg:px-10 lg:py-12"
    >
      <span className="mb-3 inline-flex w-fit rounded-full bg-court-50 px-3 py-1 text-[11px] font-semibold uppercase tracking-widest text-court-700 dark:bg-court-900/50 dark:text-court-400">
        {photo.tag}
      </span>
      <h3 className="font-display text-2xl font-bold tracking-tight sm:text-3xl lg:text-4xl">
        {photo.title}
      </h3>
      <p className="mt-4 text-sm leading-relaxed text-gray-600 dark:text-gray-400 sm:text-base lg:text-lg">
        {photo.description}
      </p>
      <p className="mt-6 text-xs font-medium text-gray-400 dark:text-gray-500">
        {String(index + 1).padStart(2, '0')} / {String(galleryPhotos.length).padStart(2, '0')}
      </p>
    </motion.div>
  );

  const imagePanel = (
    <motion.div
      key={`img-${index}-${isActive}`}
      initial={{ opacity: 0, x: textOnLeft ? 48 : -48 }}
      animate={isActive ? { opacity: 1, x: 0 } : { opacity: 0.6, x: 0 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1], delay: 0.06 }}
      className="relative overflow-hidden lg:min-h-[420px]"
    >
      <button
        type="button"
        onClick={() => onImageClick?.(index)}
        className="group/img relative block h-56 w-full cursor-zoom-in sm:h-72 lg:absolute lg:inset-0 lg:h-full"
        aria-label={`Buka foto ${photo.title} dalam layar penuh`}
      >
        <LoadingImage
          src={photo.src}
          alt={photo.title}
          wrapperClassName="h-full w-full"
          className="h-full w-full object-cover transition-transform duration-500 group-hover/img:scale-[1.03]"
        />
        <div className="pointer-events-none absolute inset-0 flex items-end justify-center bg-gradient-to-t from-black/40 via-transparent to-transparent pb-3 opacity-0 transition-opacity duration-300 group-hover/img:opacity-100">
          <span className="rounded-full bg-black/50 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm">
            Klik untuk perbesar
          </span>
        </div>
      </button>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent lg:bg-gradient-to-r lg:from-black/10 lg:via-transparent lg:to-transparent" />
    </motion.div>
  );

  return (
    <div className="gallery-slide-card overflow-hidden rounded-3xl border border-gray-200/80 bg-white shadow-xl shadow-gray-200/60 dark:border-gray-800 dark:bg-gray-900 dark:shadow-gray-950/50">
      <div className={`grid min-h-0 lg:grid-cols-2 lg:min-h-[420px] ${textOnLeft ? '' : ''}`}>
        {textOnLeft ? (
          <>
            {textPanel}
            {imagePanel}
          </>
        ) : (
          <>
            {imagePanel}
            {textPanel}
          </>
        )}
      </div>
    </div>
  );
}

export default function GallerySection() {
  const videoRef = useRef(null);
  const motionVideoWrapRef = useRef(null);
  const [swiperInstance, setSwiperInstance] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalIndex, setModalIndex] = useState(0);
  const [motionVideoInView, setMotionVideoInView] = useState(false);

  useSafeAutoplayVideo(videoRef, {
    enabled: motionVideoInView,
    loop: true,
  });

  useEffect(() => {
    const target = motionVideoWrapRef.current;
    if (!target) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => setMotionVideoInView(entry.isIntersecting),
      { threshold: 0.2, rootMargin: '0px' },
    );

    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  const openModal = (index) => {
    setModalIndex(index);
    setModalOpen(true);
    swiperInstance?.autoplay?.stop();
  };

  const closeModal = () => {
    setModalOpen(false);
    swiperInstance?.autoplay?.start();
  };

  return (
    <section id="gallery" className="overflow-hidden py-24 sm:py-32">
      <div className="container-court">
        <ScrollReveal className="text-center">
          <span className="mb-4 inline-block rounded-full bg-court-50 px-4 py-1.5 text-xs font-semibold tracking-wider text-court-700 dark:bg-court-900/50 dark:text-court-400">
            GALERI
          </span>
          <h2 className="section-title">Galeri Courtline</h2>
          <p className="section-subtitle">
            Jelajahi Courtline dari pintu masuk hingga setiap sudut fasilitasnya.
            Geser kartu di bawah untuk melihat penjelasan setiap area venue kami.
          </p>
        </ScrollReveal>

        <div className="gallery-swiper relative mt-14 w-full max-w-full overflow-hidden">
          <Swiper
            modules={[Pagination, A11y, EffectCreative, Autoplay]}
            autoplay={{
              delay: 5000,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }}
            effect="creative"
            creativeEffect={{
              prev: {
                translate: ['-105%', 0, -200],
                opacity: 0,
                scale: 0.94,
              },
              next: {
                translate: ['105%', 0, -200],
                opacity: 0,
                scale: 0.94,
              },
            }}
            speed={650}
            spaceBetween={20}
            slidesPerView={1}
            grabCursor
            loop
            onSwiper={setSwiperInstance}
            pagination={{ clickable: true, dynamicBullets: true }}
            className="gallery-swiper-inner !overflow-hidden pb-12"
            a11y={{
              prevSlideMessage: 'Foto sebelumnya',
              nextSlideMessage: 'Foto berikutnya',
            }}
          >
            {galleryPhotos.map((photo, i) => (
              <SwiperSlide key={photo.title}>
                {({ isActive }) => (
                  <GallerySlideCard
                    photo={photo}
                    index={i}
                    isActive={isActive}
                    onImageClick={openModal}
                  />
                )}
              </SwiperSlide>
            ))}
          </Swiper>

          <div className="mt-2 flex items-center justify-center gap-4">
            <button
              type="button"
              aria-label="Foto sebelumnya"
              className="gallery-nav-btn"
              onClick={() => swiperInstance?.slidePrev()}
            >
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>

            <button
              type="button"
              aria-label="Foto berikutnya"
              className="gallery-nav-btn"
              onClick={() => swiperInstance?.slideNext()}
            >
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      <GalleryModal
        isOpen={modalOpen}
        initialIndex={modalIndex}
        items={galleryPhotos}
        onClose={closeModal}
        loop
      />

      {/* ── Courtline in Motion: teks overlay di atas video ── */}
      <div className="mt-32">
        <div
          ref={motionVideoWrapRef}
          className="relative w-full overflow-hidden bg-slate-950"
        >
          <LoadingVideo
            ref={videoRef}
            muted
            loop
            playsInline
            preload="metadata"
            poster="/images/fasilitas/sarana/indoor-padel-court-facility.jpg"
            wrapperClassName="aspect-video w-full sm:aspect-[16/9] lg:aspect-[21/9] lg:min-h-[28rem]"
            className="h-full w-full object-cover"
            shimmerDuration={1.5}
          >
            <source src="/videos/foto-per-foto.mp4" type="video/mp4" />
          </LoadingVideo>

          <div
            className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-black/70 via-black/35 to-black/50"
            aria-hidden="true"
          />

          <div className="absolute inset-0 z-20 flex flex-col items-center justify-center px-6 py-16 text-center sm:px-10 sm:py-20">
            <ScrollReveal className="max-w-3xl">
              <motion.span
                className="mb-6 inline-block rounded-full border border-white/25 bg-white/10 px-5 py-1.5 text-xs font-semibold tracking-widest text-white backdrop-blur-sm"
                initial={{ opacity: 0, y: -16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                COURTLINE IN MOTION
              </motion.span>

              <motion.h2
                className="font-display text-3xl font-bold text-white sm:text-4xl lg:text-5xl"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 }}
              >
                Rasakan Atmosfer Courtline
              </motion.h2>

              <motion.p
                className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-gray-200 sm:text-lg"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                Setiap momen di Courtline dirancang untuk menjadi pengalaman yang berkesan:
                venue premium, komunitas hangat, dan lapangan IPF-Certified, semuanya dalam satu tempat.
              </motion.p>

              <motion.div
                className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.3 }}
              >
                <BookingLink className="inline-flex items-center gap-2 rounded-full bg-[#1e3a8a] px-8 py-4 text-sm font-semibold text-white shadow-lg shadow-slate-900/25 transition-all hover:scale-105 hover:bg-[#2563eb] hover:shadow-xl">
                  Pesan &amp; Rasakan Sendiri
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </BookingLink>
              </motion.div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
