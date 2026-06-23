import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import ScrollReveal from '../animations/ScrollReveal';
import BookingLink from '../ui/BookingLink';
import useVenueStats from '../../hooks/useVenueStats';
import { API_ENDPOINTS } from '../../config/api';
import { AYO_SOURCE_URL } from '../../config/ayoSnapshot';
import { formatDateId } from '../../utils/formatDateId';

const SOURCE_LABELS = {
  ayo: 'AYO',
  curated: 'Courtline',
  local: 'Pengunjung',
};

function StarRating({ rating }) {
  return (
    <div className="flex gap-0.5">
      {[...Array(5)].map((_, i) => (
        <svg
          key={i}
          className={`h-4 w-4 ${i < rating ? 'text-yellow-400' : 'text-gray-300 dark:text-gray-600'}`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

function SourceBadge({ source }) {
  const label = SOURCE_LABELS[source] || source;
  return (
    <span className="rounded-full bg-gray-100 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-gray-600 dark:bg-gray-800 dark:text-gray-400">
      {label}
    </span>
  );
}

export default function ReviewsSection() {
  const venueStats = useVenueStats();
  const [reviews, setReviews] = useState([]);
  const [comments, setComments] = useState([]);
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const load = async () => {
      try {
        const [reviewsRes, commentsRes] = await Promise.all([
          fetch(API_ENDPOINTS.reviews),
          fetch(API_ENDPOINTS.comments),
        ]);
        if (reviewsRes.ok) setReviews(await reviewsRes.json());
        if (commentsRes.ok) setComments(await commentsRes.json());
      } catch {
        // Keep empty state on failure
      }
    };
    load();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;
    setSubmitting(true);
    setError('');
    try {
      const res = await fetch(API_ENDPOINTS.comments, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: name.trim(), message: message.trim() }),
      });
      if (res.ok) {
        setName('');
        setMessage('');
        setSuccess(true);
        setTimeout(() => setSuccess(false), 5000);
      } else {
        const data = await res.json().catch(() => ({}));
        setError(data.error || 'Gagal mengirim komentar. Silakan coba lagi.');
      }
    } catch {
      setError('Terjadi kesalahan. Silakan coba lagi.');
    }
    setSubmitting(false);
  };

  const updatedLabel = formatDateId(venueStats.updated_at);

  return (
    <section id="reviews" className="bg-gray-50 py-24 dark:bg-gray-900/50 sm:py-32">
      <div className="container-court">
        <ScrollReveal className="text-center">
          <span className="mb-4 inline-block rounded-full bg-court-50 px-4 py-1.5 text-xs font-semibold tracking-wider text-court-700 dark:bg-court-900/50 dark:text-court-400">
            REVIEWS
          </span>
          <h2 className="section-title">What Players Say</h2>
          <p className="section-subtitle">
            Pengalaman nyata dari pengunjung dan pemain yang telah menghabiskan waktu di Courtline.
          </p>
          <p className="mt-3 text-xs text-gray-500 dark:text-gray-400">
            Berdasarkan data yang diperbarui secara berkala dari{' '}
            <a
              href={AYO_SOURCE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-court-600 dark:hover:text-court-400"
            >
              AYO Indonesia
            </a>
            {updatedLabel ? ` · Diperbarui pada: ${updatedLabel}` : ''}
          </p>

          <div className="mt-6 flex flex-col items-center gap-3 sm:flex-row sm:flex-wrap sm:justify-center">
            <div className="inline-flex items-center gap-3 rounded-full border border-yellow-200 bg-yellow-50 px-5 py-2 dark:border-yellow-800 dark:bg-yellow-950/30">
              <StarRating rating={Math.round(venueStats.rating)} />
              <span className="font-display text-lg font-bold text-yellow-700 dark:text-yellow-400">
                {venueStats.rating.toFixed(1)}
              </span>
              <span className="text-sm text-gray-600 dark:text-gray-400">
                · {venueStats.review_count} Rating · {venueStats.review_total} Ulasan
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-2 rounded-full border border-gray-200 bg-white px-4 py-2 text-sm shadow-sm dark:border-gray-700 dark:bg-gray-900">
              <span className="text-gray-500 dark:text-gray-400">Kebersihan</span>
              <span className="font-semibold text-court-600 dark:text-court-400">
                {venueStats.cleanliness_rating?.toFixed(2) ?? '—'}
              </span>
              <span className="text-gray-300 dark:text-gray-600">·</span>
              <span className="text-gray-500 dark:text-gray-400">Kondisi Lapangan</span>
              <span className="font-semibold text-court-600 dark:text-court-400">
                {venueStats.court_condition_rating?.toFixed(2) ?? '—'}
              </span>
              <span className="text-gray-300 dark:text-gray-600">·</span>
              <span className="text-gray-500 dark:text-gray-400">Komunikasi</span>
              <span className="font-semibold text-court-600 dark:text-court-400">
                {venueStats.communication_rating?.toFixed(2) ?? '—'}
              </span>
            </div>
          </div>
        </ScrollReveal>

        <div className="mt-12 space-y-6">
          {reviews.map((review) => (
            <ScrollReveal key={review.id}>
              <div className="card-court">
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-court-100 font-semibold text-court-700 dark:bg-court-900/50 dark:text-court-400">
                    {review.name.charAt(0).toUpperCase()}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="font-semibold">{review.name}</p>
                      {review.rating ? <StarRating rating={review.rating} /> : null}
                      <SourceBadge source={review.source} />
                    </div>
                    {review.court && (
                      <p className="text-xs font-medium text-court-600 dark:text-court-400">{review.court}</p>
                    )}
                    <p className="text-xs text-gray-500">
                      {formatDateId(review.review_date || review.created_at)}
                    </p>
                    <p className="mt-4 leading-relaxed text-gray-700 dark:text-gray-300">{review.message}</p>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {comments.length > 0 && (
          <div className="mt-16">
            <h3 className="mb-6 text-center font-display text-xl font-semibold">Komentar Pengunjung</h3>
            <div className="space-y-6">
              {comments.map((comment) => (
                <ScrollReveal key={comment.id}>
                  <div className="card-court border-dashed">
                    <div className="flex items-start gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gray-100 font-semibold text-gray-600 dark:bg-gray-800 dark:text-gray-300">
                        {comment.name.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <p className="font-semibold">{comment.name}</p>
                          <SourceBadge source="local" />
                        </div>
                        <p className="text-xs text-gray-500">{formatDateId(comment.created_at)}</p>
                        <p className="mt-3 leading-relaxed text-gray-700 dark:text-gray-300">{comment.message}</p>
                      </div>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        )}

        <ScrollReveal className="mt-12">
          <div className="mx-auto max-w-xl">
            <h3 className="mb-2 text-center font-display text-xl font-semibold">Tinggalkan Komentar</h3>
            <p className="mb-6 text-center text-sm text-gray-500 dark:text-gray-400">
              Komentar Anda akan ditinjau sebelum ditampilkan di halaman ini.
            </p>
            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Nama Anda"
                required
                maxLength={100}
                className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm transition-colors focus:border-court-500 focus:outline-none focus:ring-2 focus:ring-court-500/20 dark:border-gray-700 dark:bg-gray-900"
              />
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tulis komentar Anda..."
                rows={4}
                required
                maxLength={500}
                className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm transition-colors focus:border-court-500 focus:outline-none focus:ring-2 focus:ring-court-500/20 dark:border-gray-700 dark:bg-gray-900"
              />
              {success && (
                <motion.p
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-center text-sm text-court-600"
                >
                  Komentar terkirim dan menunggu moderasi.
                </motion.p>
              )}
              {error && (
                <motion.p
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-center text-sm text-red-500"
                >
                  {error}
                </motion.p>
              )}
              <button type="submit" disabled={submitting} className="btn-primary w-full justify-center">
                {submitting ? 'Mengirim...' : 'Kirim Komentar'}
              </button>
            </form>
          </div>
        </ScrollReveal>

        <ScrollReveal className="mt-14 text-center">
          <BookingLink className="btn-primary">
            Book Your Next Match
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </BookingLink>
        </ScrollReveal>
      </div>
    </section>
  );
}
