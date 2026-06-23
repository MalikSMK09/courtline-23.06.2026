import { motion } from 'motion/react';
import ScrollReveal from '../animations/ScrollReveal';
import BookingLink from '../ui/BookingLink';
import { BOOKING_URL } from '../../config/site';
import { AYO_STARTING_PRICE_IDR } from '../../config/ayoSnapshot';

const formattedStartingPrice = new Intl.NumberFormat('id-ID', {
  style: 'currency',
  currency: 'IDR',
  minimumFractionDigits: 0,
  maximumFractionDigits: 0,
}).format(AYO_STARTING_PRICE_IDR);

const includedFeatures = [
  'Akses 1 lapangan padel (Vibora atau Bandeja)',
  'Penggunaan fasilitas lengkap venue',
  'Shower room & ruang ganti',
];

const priceNotes = [
  { icon: '📅', text: 'Harga dapat bervariasi berdasarkan hari dan jam bermain' },
  { icon: '📱', text: 'Cek ketersediaan dan harga real-time di aplikasi atau web AYO Indonesia' },
  { icon: '🚫', text: 'Reservasi tidak dapat dibatalkan, tidak berlaku refund' },
];

export default function PricingSection() {
  return (
    <section id="pricing" className="bg-gray-50 py-24 dark:bg-gray-900/50 sm:py-32">
      <div className="container-court">

        {/* Header */}
        <ScrollReveal className="text-center">
          <span className="mb-4 inline-block rounded-full bg-court-50 px-4 py-1.5 text-xs font-semibold tracking-wider text-court-700 dark:bg-court-900/50 dark:text-court-400">
            HARGA
          </span>
          <h2 className="section-title">Paket &amp; Harga</h2>
          <p className="section-subtitle">
            Informasi harga berdasarkan data resmi dari AYO Indonesia.
            Harga dapat berubah sewaktu-waktu, cek harga terkini langsung di platform booking.
          </p>
        </ScrollReveal>

        {/* Disclaimer Banner */}
        <ScrollReveal className="mt-10">
          <div className="flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 px-5 py-4 dark:border-amber-900/40 dark:bg-amber-950/20">
            <span className="text-lg">⚠️</span>
            <p className="text-sm leading-relaxed text-amber-800 dark:text-amber-300">
              <strong>Perhatian:</strong> Harga di Courtline bervariasi tergantung slot waktu dan hari.
              Angka di bawah adalah <em>harga mulai</em> berdasarkan informasi resmi AYO Indonesia.
              Selalu cek harga aktual sebelum booking.
            </p>
          </div>
        </ScrollReveal>

        {/* Main Content Grid */}
        <div className="mt-14 grid gap-8 lg:grid-cols-2">

          {/* ─ Pay Per Play Card ─ */}
          <ScrollReveal delay={0.1}>
            <motion.div
              whileHover={{ y: -4 }}
              transition={{ type: 'spring', stiffness: 200, damping: 20 }}
              className="relative flex h-full flex-col rounded-2xl border-2 border-court-500 bg-white p-8 shadow-xl shadow-court-500/10 dark:bg-gray-900"
            >
              {/* Badge */}
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-court-600 px-4 py-1 text-xs font-bold text-white">
                Harga Resmi
              </div>

              <div className="text-center">
                <h3 className="font-display text-xl font-semibold">Per Sesi</h3>
                <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                  Harga bervariasi sesuai jadwal
                </p>
                <div className="mt-5">
                  <span className="text-sm text-gray-500 dark:text-gray-400">Mulai dari</span>
                  <div className="mt-1 flex items-baseline justify-center gap-1">
                    <span className="font-display text-5xl font-bold text-court-600">{formattedStartingPrice}</span>
                    <span className="text-sm text-gray-500 dark:text-gray-400">/ sesi</span>
                  </div>
                  <p className="mt-2 text-xs text-gray-400 dark:text-gray-500">
                    *Harga aktual bisa lebih tinggi di jam &amp; hari tertentu
                  </p>
                </div>
              </div>

              {/* Included Features */}
              <div className="mt-8 flex-1">
                <p className="mb-4 text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                  Yang sudah termasuk
                </p>
                <ul className="space-y-3">
                  {includedFeatures.map((f) => (
                    <li key={f} className="flex items-start gap-3">
                      <svg
                        className="mt-0.5 h-5 w-5 flex-shrink-0 text-court-600"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                      <span className="text-sm text-gray-700 dark:text-gray-300">{f}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <BookingLink className="mt-8 flex justify-center rounded-full bg-court-600 py-3 text-sm font-semibold text-white transition-all hover:bg-court-700 hover:shadow-lg">
                Cek Harga &amp; Book Sekarang
                <svg className="ml-2 h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </BookingLink>
            </motion.div>
          </ScrollReveal>

          {/* ─ Membership Card ─ */}
          <ScrollReveal delay={0.2}>
            <motion.div
              whileHover={{ y: -4 }}
              transition={{ type: 'spring', stiffness: 200, damping: 20 }}
              className="flex h-full flex-col rounded-2xl border border-gray-200 bg-white p-8 shadow-lg dark:border-gray-800 dark:bg-gray-900"
            >
              <div className="text-center">
                <h3 className="font-display text-xl font-semibold">Paket Membership</h3>
                <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                  Tersedia eksklusif via Aplikasi AYO Indonesia
                </p>
                <div className="mt-5 flex flex-col items-center justify-center gap-2">
                  <div className="flex h-20 w-20 items-center justify-center rounded-full bg-court-50 dark:bg-court-950/30">
                    <span className="text-4xl">📱</span>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-gray-600 dark:text-gray-400">
                    Paket membership Courtline hanya dapat dibeli melalui{' '}
                    <strong className="text-gray-800 dark:text-gray-200">Aplikasi AYO Indonesia</strong>.
                    Detail benefit dan harga paket dapat dilihat langsung di aplikasi.
                  </p>
                </div>
              </div>

              <div className="mt-8 flex-1 rounded-xl bg-gray-50 p-5 dark:bg-gray-800/50">
                <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                  Info Membership
                </p>
                <ul className="space-y-2.5 text-sm text-gray-600 dark:text-gray-400">
                  <li className="flex items-center gap-2">
                    <span className="text-base">✅</span> Pembelian melalui Aplikasi AYO Indonesia
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-base">✅</span> Detail paket tersedia di aplikasi
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-base">✅</span> Harga resmi sesuai aplikasi
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-base">❌</span> Tidak tersedia langsung di website ini
                  </li>
                </ul>
              </div>

              <BookingLink className="mt-8 flex justify-center rounded-full border-2 border-court-600 py-3 text-sm font-semibold text-court-600 transition-all hover:bg-court-50 dark:hover:bg-court-950/20">
                Lihat Membership di AYO
              </BookingLink>
            </motion.div>
          </ScrollReveal>
        </div>

        {/* Price Notes */}
        <ScrollReveal className="mt-12">
          <div className="grid gap-4 sm:grid-cols-3">
            {priceNotes.map((note, i) => (
              <div
                key={i}
                className="flex items-start gap-3 rounded-xl border border-gray-200 bg-white p-4 dark:border-gray-800 dark:bg-gray-900"
              >
                <span className="text-xl">{note.icon}</span>
                <p className="text-sm leading-relaxed text-gray-600 dark:text-gray-400">{note.text}</p>
              </div>
            ))}
          </div>
        </ScrollReveal>

        {/* Source attribution */}
        <ScrollReveal className="mt-8 text-center">
          <p className="text-xs text-gray-400 dark:text-gray-600">
            Sumber data harga: {' '}
            <a
              href={BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-court-600"
            >
              ayo.co.id/v/courtline
            </a>
            {' '}· Harga dapat berubah sewaktu-waktu.
          </p>
        </ScrollReveal>

      </div>
    </section>
  );
}
