import { useState } from 'react';
import { motion } from 'motion/react';
import ScrollReveal from '../animations/ScrollReveal';
import { API_ENDPOINTS } from '../../config/api';

export default function FeedbackSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;
    setSubmitting(true);
    setError('');
    try {
      const res = await fetch(API_ENDPOINTS.feedback, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          subject: subject.trim(),
          message: message.trim(),
        }),
      });
      if (res.ok) {
        setName('');
        setEmail('');
        setSubject('');
        setMessage('');
        setSuccess(true);
        setTimeout(() => setSuccess(false), 3000);
      } else {
        setError('Gagal mengirim feedback. Silakan coba lagi.');
      }
    } catch {
      setError('Terjadi kesalahan. Silakan coba lagi.');
    }
    setSubmitting(false);
  };

  return (
    <section id="feedback" className="py-24 sm:py-32">
      <div className="container-court">
        <ScrollReveal className="text-center">
          <span className="mb-4 inline-block rounded-full bg-court-50 px-4 py-1.5 text-xs font-semibold tracking-wider text-court-700 dark:bg-court-900/50 dark:text-court-400">
            FEEDBACK
          </span>
          <h2 className="section-title">Share Your Feedback</h2>
          <p className="section-subtitle">
            Bantu kami meningkatkan pengalaman Courtline dengan membagikan ide, saran, atau masukan Anda.
          </p>
        </ScrollReveal>

        <ScrollReveal className="mx-auto mt-12 max-w-xl">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Nama Anda *"
                  required
                  className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm transition-colors focus:border-court-500 focus:outline-none focus:ring-2 focus:ring-court-500/20 dark:border-gray-700 dark:bg-gray-900"
                />
              </div>
              <div>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email (opsional)"
                  className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm transition-colors focus:border-court-500 focus:outline-none focus:ring-2 focus:ring-court-500/20 dark:border-gray-700 dark:bg-gray-900"
                />
              </div>
            </div>
            <div>
              <input
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="Subjek"
                className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm transition-colors focus:border-court-500 focus:outline-none focus:ring-2 focus:ring-court-500/20 dark:border-gray-700 dark:bg-gray-900"
              />
            </div>
            <div>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Pesan Anda *"
                rows={5}
                required
                className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm transition-colors focus:border-court-500 focus:outline-none focus:ring-2 focus:ring-court-500/20 dark:border-gray-700 dark:bg-gray-900"
              />
            </div>
            {success && (
              <motion.p
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center text-sm text-court-600"
              >
                Feedback sent successfully.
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
            <button
              type="submit"
              disabled={submitting}
              className="btn-primary w-full justify-center"
            >
              {submitting ? 'Submitting...' : 'Send Feedback'}
            </button>
          </form>
        </ScrollReveal>
      </div>
    </section>
  );
}
