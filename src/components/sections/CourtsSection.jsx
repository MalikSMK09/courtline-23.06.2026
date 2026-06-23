import { useState } from 'react';
import { motion } from 'motion/react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, A11y, EffectCreative, Autoplay } from 'swiper/modules';
import ScrollReveal from '../animations/ScrollReveal';
import GalleryModal from '../gallery/GalleryModal';
import LoadingImage from '../ui/LoadingImage';
import BookingLink from '../ui/BookingLink';

import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/effect-creative';

const courts = [
  {
    id: 'vibora',
    name: 'Vibora Court',
    image: '/images/fasilitas/sarana/lapanganpadelvibora.jpg',
    description:
      'Lapangan premium berstandar internasional yang dirancang untuk menghadirkan pengalaman bermain padel terbaik. Cocok untuk pertandingan kompetitif, latihan intensif, maupun sesi bermain bersama teman dalam suasana yang nyaman dan profesional.',
    specs: [
      'IPF-Certified Panoramic Court',
      'Dimensi standar padel (20m × 10m)',
      'Rumput sintetis berkualitas tinggi',
      'Desain panoramic untuk visibilitas optimal',
      'Ideal untuk pertandingan dan latihan',
      'Terintegrasi dengan fasilitas premium Courtline',
    ],
  },
  {
    id: 'bandeja',
    name: 'Bandeja Court',
    image: '/images/fasilitas/sarana/lapanganpadelbandeja.jpg',
    description:
      'Lapangan premium kedua kami yang menawarkan kualitas permainan yang sama dengan atmosfer yang modern dan nyaman. Pilihan sempurna untuk coaching session, latihan rutin, maupun permainan santai bersama komunitas.',
    specs: [
      'IPF-Certified Panoramic Court',
      'Dimensi standar padel (20m × 10m)',
      'Rumput sintetis berkualitas tinggi',
      'Desain panoramic untuk visibilitas optimal',
      'Cocok untuk coaching dan recreational play',
      'Terintegrasi dengan fasilitas premium Courtline',
    ],
  },
];

const courtModalItems = courts.map((court) => ({
  src: court.image,
  title: court.name,
  tag: 'IPF-Certified',
  description: court.description,
}));

function CourtSlideCard({ court, index, isActive, onImageClick }) {
  const textOnLeft = index % 2 === 0;

  const textPanel = (
    <motion.div
      key={`court-text-${court.id}-${isActive}`}
      initial={{ opacity: 0, x: textOnLeft ? -48 : 48 }}
      animate={isActive ? { opacity: 1, x: 0 } : { opacity: 0.4, x: 0 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="flex flex-col justify-center px-6 py-8 sm:px-8 lg:px-10 lg:py-12"
    >
      <span className="mb-3 inline-flex w-fit items-center gap-2 rounded-full bg-court-50 px-3 py-1 text-[11px] font-semibold uppercase tracking-widest text-court-700 dark:bg-court-900/50 dark:text-court-400">
        <svg className="h-3 w-3" fill="currentColor" viewBox="0 0 20 20">
          <path
            fillRule="evenodd"
            d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
            clipRule="evenodd"
          />
        </svg>
        IPF-Certified
      </span>
      <h3 className="font-display text-2xl font-bold tracking-tight sm:text-3xl lg:text-4xl">
        {court.name}
      </h3>
      <p className="mt-4 text-sm leading-relaxed text-gray-600 dark:text-gray-400 sm:text-base lg:text-lg">
        {court.description}
      </p>
      <ul className="mt-6 space-y-3">
        {court.specs.map((spec) => (
          <li key={spec} className="flex items-start gap-3">
            <svg className="mt-0.5 h-5 w-5 flex-shrink-0 text-court-600" fill="currentColor" viewBox="0 0 20 20">
              <path
                fillRule="evenodd"
                d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                clipRule="evenodd"
              />
            </svg>
            <span className="text-sm text-gray-700 dark:text-gray-300">{spec}</span>
          </li>
        ))}
      </ul>
      <BookingLink className="btn-primary mt-8 w-fit">
        Book This Court
        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
        </svg>
      </BookingLink>
      <p className="mt-6 text-xs font-medium text-gray-400 dark:text-gray-500">
        {String(index + 1).padStart(2, '0')} / {String(courts.length).padStart(2, '0')}
      </p>
    </motion.div>
  );

  const imagePanel = (
    <motion.div
      key={`court-img-${court.id}-${isActive}`}
      initial={{ opacity: 0, x: textOnLeft ? 48 : -48 }}
      animate={isActive ? { opacity: 1, x: 0 } : { opacity: 0.6, x: 0 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1], delay: 0.06 }}
      className="relative overflow-hidden lg:min-h-[420px]"
    >
      <div className="relative h-56 w-full sm:h-72 lg:absolute lg:inset-0 lg:h-full">
        <button
          type="button"
          onClick={() => onImageClick?.(index)}
          className="group/img relative block h-full w-full cursor-zoom-in"
          aria-label={`Buka foto ${court.name} dalam layar penuh`}
        >
          <LoadingImage
            src={court.image}
            alt={court.name}
            wrapperClassName="h-full w-full"
            className="h-full w-full object-cover transition-transform duration-700 group-hover/img:scale-[1.03]"
          />
          <div className="pointer-events-none absolute inset-0 flex items-end justify-center bg-gradient-to-t from-black/40 via-transparent to-transparent pb-3 opacity-0 transition-opacity duration-300 group-hover/img:opacity-100">
            <span className="rounded-full bg-black/50 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm">
              Klik untuk perbesar
            </span>
          </div>
        </button>
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 flex items-end justify-between p-6">
          <span className="rounded-full border border-white/20 bg-white/20 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm">
            IPF-Certified
          </span>
          <span className="rounded-full bg-court-500/80 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm">
            {court.name}
          </span>
        </div>
      </div>
    </motion.div>
  );

  return (
    <div className="gallery-slide-card overflow-hidden rounded-3xl border border-gray-200/80 bg-white shadow-xl shadow-gray-200/60 dark:border-gray-800 dark:bg-gray-900 dark:shadow-gray-950/50">
      <div className="grid min-h-0 lg:grid-cols-2 lg:min-h-[420px]">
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

export default function CourtsSection() {
  const [swiperInstance, setSwiperInstance] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalIndex, setModalIndex] = useState(0);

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
    <section id="courts" className="overflow-hidden py-24 sm:py-32">
      <div className="container-court">
        <ScrollReveal className="text-center">
          <span className="mb-4 inline-flex items-center gap-2 rounded-full bg-court-50 px-4 py-1.5 text-xs font-semibold tracking-wider text-court-700 dark:bg-court-900/50 dark:text-court-400">
            <svg className="h-3.5 w-3.5" fill="currentColor" viewBox="0 0 20 20">
              <path
                fillRule="evenodd"
                d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                clipRule="evenodd"
              />
            </svg>
            IPF-CERTIFIED
          </span>
          <h2 className="section-title">Lapangan Premium Kami</h2>
          <p className="section-subtitle">
            Dua lapangan berstandar internasional yang dirancang untuk setiap level permainan.
            Geser kartu di bawah untuk melihat detail setiap lapangan.
          </p>
        </ScrollReveal>

        <div className="gallery-swiper relative mt-14 w-full max-w-full overflow-hidden">
          <Swiper
            modules={[Pagination, A11y, EffectCreative, Autoplay]}
            autoplay={{
              delay: 6000,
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
              prevSlideMessage: 'Lapangan sebelumnya',
              nextSlideMessage: 'Lapangan berikutnya',
            }}
          >
            {courts.map((court, i) => (
              <SwiperSlide key={court.id}>
                {({ isActive }) => (
                  <CourtSlideCard
                    court={court}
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
              aria-label="Lapangan sebelumnya"
              className="gallery-nav-btn"
              onClick={() => swiperInstance?.slidePrev()}
            >
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>

            <button
              type="button"
              aria-label="Lapangan berikutnya"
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
        items={courtModalItems}
        onClose={closeModal}
        loop
      />
    </section>
  );
}
