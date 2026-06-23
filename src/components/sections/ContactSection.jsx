import ScrollReveal from '../animations/ScrollReveal';
import StaggerChildren, { StaggerItem } from '../animations/StaggerChildren';
import BookingLink from '../ui/BookingLink';
const MAPS_URL =
  'https://www.google.com/maps/place/Courtline+Bandung/@-6.9053193,107.5303385,1104m/data=!3m1!1e3!4m6!3m5!1s0x2e68e5963c8ef369:0x8bb96b7b82274324!8m2!3d-6.9049455!4d107.5334262!16s%2Fg%2F11md_z7lqh?entry=ttu';
const MAPS_EMBED_URL =
  'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3961.286!2d107.5334262!3d-6.9049455!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e68e5963c8ef369%3A0x8bb96b7b82274324!2sCourtline%20Bandung!5e0!3m2!1sen!2sid!4v1717766400000!5m2!1sen!2sid';

const contactInfo = [
  {
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
      </svg>
    ),
    title: 'Alamat',
    lines: ['Blue Sky Industrial Estate (BSI)', 'Jalan Nanjung Nomor 2', 'Kecamatan Cimahi Selatan', 'Kota Cimahi, Jawa Barat 40533'],
  },
  {
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: 'Jam Operasional',
    lines: ['Setiap Hari', '06:00 - 00:00 WIB'],
  },
  {
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 3.75v4.5m0-4.5h-4.5m4.5 0l-6 6m3 12c-8.284 0-15-6.716-15-15V4.5A2.25 2.25 0 014.5 2.25h1.372c.516 0 .966.351 1.091.852l1.106 4.423c.11.44-.054.902-.417 1.173l-1.293.97a1.062 1.062 0 00-.38 1.21 12.035 12.035 0 007.143 7.143c.441.204.928-.083 1.21-.38l.97-1.293a1.125 1.125 0 011.173-.417l4.423 1.106c.5.125.852.575.852 1.091V19.5a2.25 2.25 0 01-2.25 2.25h-2.25z" />
      </svg>
    ),
    title: 'Kontak',
    lines: ['+62 812-2352-7750', '@courtline.bdg'],
  },
];

export default function ContactSection() {
  return (
    <section id="contact" className="py-24 sm:py-32">
      <div className="container-court">
        <ScrollReveal className="text-center">
          <span className="mb-4 inline-block rounded-full bg-court-50 px-4 py-1.5 text-xs font-semibold tracking-wider text-court-700 dark:bg-court-900/50 dark:text-court-400">
            KONTAK
          </span>
          <h2 className="section-title">Get In Touch</h2>
          <p className="section-subtitle">
            Pertanyaan, kolaborasi, atau informasi umum? Kami senang mendengar dari Anda.
          </p>
        </ScrollReveal>

        {/* Map */}
        <ScrollReveal className="mt-12">
          <div className="overflow-hidden rounded-3xl border border-gray-200 dark:border-gray-800">
            <div className="aspect-[21/9] bg-gray-200 dark:bg-gray-800">
              <iframe
                title="Courtline Location"
                src={MAPS_EMBED_URL}
                width="100%"
                height="100%"
                style={{ border: 0, filter: 'grayscale(30%)' }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <div className="border-t border-gray-200 bg-white px-4 py-3 text-center dark:border-gray-800 dark:bg-gray-900">
              <a
                href={MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-medium text-court-600 transition-colors hover:text-court-700 dark:text-court-400 dark:hover:text-court-300"
              >
                Buka di Google Maps →
              </a>
            </div>
          </div>
        </ScrollReveal>

        {/* Info Cards + Nearby */}
        <div className="mt-10 grid gap-10 lg:grid-cols-2">
          <StaggerChildren className="grid gap-6 sm:grid-cols-3">
            {contactInfo.map((info) => (
              <StaggerItem key={info.title}>
                <div className="card-court h-full text-center">
                  <div className="mb-4 inline-flex rounded-xl bg-court-50 p-3 text-court-600 dark:bg-court-900/30 dark:text-court-400">
                    {info.icon}
                  </div>
                  <h3 className="mb-2 font-display font-semibold">{info.title}</h3>
                  {info.lines.map((line) => (
                    <p key={line} className="text-sm text-gray-600 dark:text-gray-400">
                      {line}
                    </p>
                  ))}
                </div>
              </StaggerItem>
            ))}
          </StaggerChildren>

          <div className="space-y-6">
            <ScrollReveal>
              <div className="card-court">
                <h3 className="mb-4 font-display text-lg font-semibold">Menuju Courtline</h3>
                <ul className="space-y-3">
                  <li className="flex items-center gap-3 text-sm">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-court-50 text-xs font-bold text-court-600 dark:bg-court-900/30 dark:text-court-400">
                      🚗
                    </div>
                    <span className="text-gray-600 dark:text-gray-400">
                      5 menit dari gerbang tol Cimahi
                    </span>
                  </li>
                  <li className="flex items-center gap-3 text-sm">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-court-50 text-xs font-bold text-court-600 dark:bg-court-900/30 dark:text-court-400">
                      🏙️
                    </div>
                    <span className="text-gray-600 dark:text-gray-400">
                      10 menit dari pusat kota Cimahi
                    </span>
                  </li>
                  <li className="flex items-center gap-3 text-sm">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-court-50 text-xs font-bold text-court-600 dark:bg-court-900/30 dark:text-court-400">
                      🅿️
                    </div>
                    <span className="text-gray-600 dark:text-gray-400">
                      Parkir beneran luas, bukan sempit
                    </span>
                  </li>
                </ul>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.1}>
              <div className="flex flex-wrap gap-3">
                <a
                  href={`https://wa.me/6281223527750`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  WhatsApp
                  <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24"><path d="M17.5 14.3c-.3-.2-1.7-.8-2-.9-.3-.1-.5-.2-.7.1-.2.3-.8 1-.9 1.2-.2.2-.4.2-.7.1-.3-.2-1.3-.5-2.5-1.5-.9-.8-1.5-1.8-1.7-2.1s0-.5.2-.6l.5-.6c.1-.1.2-.3.3-.5.1-.2.1-.4 0-.5-.1-.1-.7-1.7-.9-2.3-.3-.6-.5-.6-.8-.6h-.7c-.2 0-.6.1-.9.4-.3.3-1.2 1.2-1.2 2.9s1.2 3.4 1.4 3.6c.2.2 2.3 3.6 5.6 5 .7.3 1.2.5 1.7.6.7.2 1.3.2 1.8.1.6-.1 1.7-.7 1.9-1.4.2-.7.2-1.3.2-1.4s-.2-.3-.5-.5z"/></svg>
                </a>
                <BookingLink className="btn-secondary">
                  Book a Court
                </BookingLink>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
