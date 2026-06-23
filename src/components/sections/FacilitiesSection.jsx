import { useState } from 'react';
import { motion } from 'motion/react';
import ScrollReveal from '../animations/ScrollReveal';
import BookingLink from '../ui/BookingLink';

const allFacilities = [
  {
    id: 'indoor',
    category: 'Sports',
    icon: (
      <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 21h19.5m-18-18v18m10.5-18v18m6-13.5V21M6.75 6.75h.75m-.75 3h.75m-.75 3h.75m3-6h.75m-.75 3h.75m-.75 3h.75M6.75 21v-3.375c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21M3 3h12m-.75 4.5H21m-3.75 3.75h.008v.008h-.008v-.008zm0 3h.008v.008h-.008v-.008zm0 3h.008v.008h-.008v-.008z" />
      </svg>
    ),
    title: 'Indoor Venue',
    desc: 'Nikmati pengalaman bermain padel di venue indoor yang modern dan nyaman, dirancang untuk mendukung aktivitas olahraga dan interaksi komunitas sepanjang hari.',
  },
  {
    id: 'spectator',
    category: 'Comfort',
    icon: (
      <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
      </svg>
    ),
    title: 'Spectator Area',
    desc: 'Area penonton yang nyaman untuk menikmati jalannya pertandingan dan mendukung teman, keluarga, maupun komunitas dengan pengalaman menonton yang menyenangkan.',
  },
  {
    id: 'cafe',
    category: 'Amenities',
    icon: (
      <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z" />
      </svg>
    ),
    title: 'Cafe',
    desc: 'Nikmati pilihan makanan ringan dan minuman segar di area Cafe yang nyaman. Tempat ideal untuk bersantai, mengisi energi, dan menikmati suasana Courtline sebelum maupun setelah bermain.',
  },
  {
    id: 'shower',
    category: 'Amenities',
    icon: (
      <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.362 5.214A8.252 8.252 0 0112 21 8.25 8.25 0 016.038 7.048 8.287 8.287 0 009 9.6a8.983 8.983 0 013.361-6.867 8.21 8.21 0 003 2.48z" />
      </svg>
    ),
    title: 'Shower & Changing Room',
    desc: 'Fasilitas shower dan ruang ganti yang bersih, nyaman, dan terawat untuk membantu Anda kembali segar setelah sesi permainan.',
  },
  {
    id: 'musholla',
    category: 'Amenities',
    icon: (
      <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-4 0a1 1 0 01-1-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 01-1 1" />
      </svg>
    ),
    title: 'Musholla',
    desc: 'Tempat ibadah yang bersih dan nyaman tersedia di dalam venue untuk mendukung kebutuhan beribadah para pengunjung.',
  },
  {
    id: 'parking',
    category: 'Comfort',
    icon: (
      <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 18.75a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 01-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 00-3.213-9.193 2.056 2.056 0 00-1.58-.86H14.25M16.5 18.75h-2.25m0-11.177v-.958c0-.568-.422-1.048-.987-1.106a48.554 48.554 0 00-10.026 0 1.106 1.106 0 00-.987 1.106v7.635m12-6.677v6.677m0 4.5v-4.5m0 0h-12" />
      </svg>
    ),
    title: 'Parkir Area',
    desc: 'Area parkir yang mudah diakses untuk kendaraan roda dua maupun roda empat, memberikan kenyamanan sejak Anda tiba di venue.',
  },
];

const categories = ['All', 'Sports', 'Amenities', 'Comfort'];

export default function FacilitiesSection() {
  const [activeFilter, setActiveFilter] = useState('All');

  const filtered =
    activeFilter === 'All'
      ? allFacilities
      : allFacilities.filter((f) => f.category === activeFilter);

  return (
    <section id="facilities" className="bg-gray-50 py-24 dark:bg-gray-900/50 sm:py-32">
      <div className="container-court">
        <ScrollReveal className="text-center">
          <span className="mb-4 inline-block rounded-full bg-court-50 px-4 py-1.5 text-xs font-semibold tracking-wider text-court-700 dark:bg-court-900/50 dark:text-court-400">
            FASILITAS
          </span>
          <h2 className="section-title">Fasilitas Premium</h2>
          <p className="section-subtitle">
            Dirancang untuk mendukung setiap pemain dengan lingkungan yang bersih, nyaman, dan profesional.
          </p>
        </ScrollReveal>

        {/* Filter Buttons */}
        <div className="mt-10 flex flex-wrap justify-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`rounded-full px-5 py-2 text-sm font-medium transition-all ${
                activeFilter === cat
                  ? 'bg-court-600 text-white shadow-md'
                  : 'bg-white text-gray-600 shadow-sm hover:bg-gray-100 dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-gray-700'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((f, i) => (
            <motion.div
              key={`${activeFilter}-${f.id}`}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: i * 0.05 }}
              className="card-court group cursor-default"
              whileHover={{ y: -4 }}
            >
              <div className="mb-4 inline-flex rounded-xl bg-court-50 p-3 text-court-600 transition-colors group-hover:bg-court-100 dark:bg-court-900/30 dark:text-court-400 dark:group-hover:bg-court-900/50">
                {f.icon}
              </div>
              <h3 className="mb-2 font-display text-lg font-semibold">{f.title}</h3>
              <p className="text-sm leading-relaxed text-gray-600 dark:text-gray-400">{f.desc}</p>
            </motion.div>
          ))}
        </div>

        <ScrollReveal className="mt-14 text-center">
          <BookingLink className="btn-primary">
            Reserve Your Court
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
          </BookingLink>
        </ScrollReveal>
      </div>
    </section>
  );
}
