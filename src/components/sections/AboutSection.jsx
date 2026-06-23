import ScrollReveal from '../animations/ScrollReveal';
import LoadingImage from '../ui/LoadingImage';
import BookingLink from '../ui/BookingLink';
import StaggerChildren, { StaggerItem } from '../animations/StaggerChildren';
import { AYO_DESCRIPTION_ID } from '../../config/ayoSnapshot';
const LAUNCH_DATE = new Date('2025-10-01');

function getMonthsSinceLaunch() {
  const now = new Date();
  return (now.getFullYear() - LAUNCH_DATE.getFullYear()) * 12 + (now.getMonth() - LAUNCH_DATE.getMonth());
}

const features = [
  { icon: '🎯', title: 'IPF-Certified Courts', desc: 'Lapangan berstandar internasional untuk performa maksimal.' },
  { icon: '🏟️', title: 'Cafe & Resto', desc: 'Nikmati pilihan makanan ringan dan minuman segar di area yang nyaman untuk bersantai sebelum maupun sesudah bermain.' },
  { icon: '🚿', title: 'Shower & Ruang Ganti', desc: 'Fasilitas shower dan ruang ganti yang bersih dan nyaman untuk membantu Anda kembali segar setelah bermain.' },
  { icon: '🅿️', title: 'Parkir Mobil & Motor', desc: 'Area parkir tersedia untuk kendaraan roda dua dan roda empat, sehingga akses ke venue tetap praktis dan nyaman.' },
];

export default function AboutSection() {
  return (
    <section id="about" className="py-24 sm:py-32">
      <div className="container-court">
        <div className="grid items-start gap-16 lg:grid-cols-2">
          {/* Image Side */}
          <ScrollReveal className="relative overflow-hidden">
            <div className="relative overflow-hidden rounded-3xl">
              <LoadingImage
                src="/images/courtline.jpeg"
                alt="Courtline Venue"
                wrapperClassName="aspect-video w-full"
                className="aspect-video h-full w-full object-cover"
              />
            </div>
            <div className="absolute bottom-4 right-4 rounded-2xl border border-white/20 bg-white/80 px-4 py-3 shadow-xl backdrop-blur-lg dark:bg-gray-900/80">
              <p className="font-display text-3xl font-bold text-court-600">{getMonthsSinceLaunch()}+</p>
              <p className="text-xs text-gray-600 dark:text-gray-400">Month of Excellence</p>
            </div>
          </ScrollReveal>

          {/* Content Side */}
          <div>
            <ScrollReveal>
              <span className="mb-4 inline-block rounded-full bg-court-50 px-4 py-1.5 text-xs font-semibold tracking-wider text-court-700 dark:bg-court-900/50 dark:text-court-400">
                TENTANG COURTLINE
              </span>
              <h2 className="section-title">Rumah bagi Pecinta Padel</h2>
              <p className="text-lg leading-relaxed text-gray-600 dark:text-gray-400">
                Courtline adalah destinasi padel indoor premium di Cimahi. {AYO_DESCRIPTION_ID}
              </p>
            </ScrollReveal>

            <ScrollReveal delay={0.2}>
              <div className="mt-8 rounded-2xl border-l-4 border-court-500 bg-court-50/50 p-6 dark:bg-court-950/20">
                <p className="text-lg italic text-gray-700 dark:text-gray-300">
                  &ldquo;Courtline hadir sebagai destinasi padel modern yang menggabungkan kualitas lapangan berstandar internasional dengan area komunal yang nyaman dan berkelas, menciptakan pengalaman bermain yang menyenangkan bagi setiap pengunjung.&rdquo;
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.3}>
              <BookingLink className="btn-primary mt-8">
                Book Your Session
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
              </BookingLink>
            </ScrollReveal>
          </div>
        </div>

        {/* Feature Cards */}
        <div className="mt-24">
          <ScrollReveal>
            <h3 className="mb-10 text-center font-display text-2xl font-bold sm:text-3xl">
              Mengapa Memilih Courtline
            </h3>
          </ScrollReveal>
          <StaggerChildren className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((f) => (
              <StaggerItem key={f.title}>
                <div className="card-court group text-center">
                  <div className="mb-4 text-4xl transition-transform group-hover:scale-110">{f.icon}</div>
                  <h4 className="mb-2 font-display text-lg font-semibold">{f.title}</h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400">{f.desc}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerChildren>
        </div>
      </div>
    </section>
  );
}
