import ScrollReveal from '../animations/ScrollReveal';
import StaggerChildren, { StaggerItem } from '../animations/StaggerChildren';
import LoadingImage from '../ui/LoadingImage';

const rules = [
  {
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z" />
      </svg>
    ),
    text: 'Gunakan Sepatu Olahraga Non-Marking',
  },
  {
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    text: 'Bermain sesuai durasi booking',
  },
  {
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636" />
      </svg>
    ),
    text: 'Dilarang secara sengaja memukul kaca',
  },
  {
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
      </svg>
    ),
    text: 'Jaga sportivitas dan fairplay',
  },
];

function CancellationPolicy() {
  return (
    <>
      <span className="mb-4 inline-block rounded-full bg-red-50 px-4 py-1.5 text-xs font-semibold tracking-wider text-red-700 dark:bg-red-900/30 dark:text-red-400">
        KEBIJAKAN PEMBATALAN
      </span>
      <div className="overflow-hidden rounded-2xl border-2 border-red-200 bg-red-50/30 dark:border-red-900/30 dark:bg-red-950/20">
        <div className="p-8 sm:p-10">
          <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-red-100 text-red-600 dark:bg-red-900/50 dark:text-red-400">
            <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
            </svg>
          </div>
          <h3 className="font-display text-2xl font-bold text-red-800 dark:text-red-300">
            Reservasi tidak dapat dibatalkan
          </h3>
          <p className="mt-3 leading-relaxed text-red-700 dark:text-red-400">
            Setiap booking yang telah dikonfirmasi bersifat final.
            Reservasi tidak dapat dibatalkan dan <strong>tidak berlaku refund</strong>.
            Pastikan jadwal Anda sesuai sebelum melakukan pemesanan.
          </p>
        </div>
      </div>
    </>
  );
}

export default function RulesSection() {
  return (
    <section id="rules" className="bg-gray-50 py-16 dark:bg-gray-900/50 sm:py-24 md:py-32">
      <div className="container-court">
        <div className="grid gap-8 sm:gap-12 lg:grid-cols-2 lg:items-start">
          {/* Aturan Bermain — mobile: 1 | desktop: kolom kiri atas */}
          <ScrollReveal className="order-1 lg:col-start-1 lg:row-start-1">
            <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900">
              <LoadingImage
                src="/images/fasilitas/sarana/courtlineplayingrules.jpg"
                alt="Aturan Bermain Courtline"
                wrapperClassName="rules-card-image w-full"
                className="rules-card-image__photo"
              />
              <div className="p-4 sm:p-6 md:p-8">
                <span className="mb-3 inline-block rounded-full bg-court-50 px-3 py-1 text-xs font-semibold tracking-wider text-court-700 dark:bg-court-900/50 dark:text-court-400 sm:mb-4 sm:px-4 sm:py-1.5">
                  ATURAN VENUE
                </span>
                <h2 className="font-display text-xl font-bold tracking-tight sm:text-2xl md:text-3xl">Aturan Bermain</h2>
                <p className="mt-2 text-sm leading-relaxed text-gray-600 dark:text-gray-400 sm:mt-3 sm:text-base md:text-lg">
                  Demi kenyamanan dan keamanan bersama, mohon patuhi aturan berikut saat bermain di Courtline.
                </p>

                <StaggerChildren className="mt-4 space-y-2 sm:mt-6 sm:space-y-3">
                  {rules.map((rule) => (
                    <StaggerItem key={rule.text}>
                      <div className="flex items-center gap-3 rounded-xl border border-gray-200 bg-gray-50 p-3 transition-colors hover:border-court-200 dark:border-gray-700 dark:bg-gray-800/50 dark:hover:border-court-800 sm:gap-4 sm:p-4">
                        <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-court-50 text-court-600 dark:bg-court-900/30 dark:text-court-400 sm:h-10 sm:w-10">
                          {rule.icon}
                        </div>
                        <p className="text-sm font-medium text-gray-800 dark:text-gray-200 sm:text-base">{rule.text}</p>
                      </div>
                    </StaggerItem>
                  ))}
                </StaggerChildren>
              </div>
            </div>
          </ScrollReveal>

          {/* Aturan Bebas Merokok — mobile: 2 | desktop: kolom kiri bawah */}
          <ScrollReveal delay={0.1} className="order-2 lg:col-start-1 lg:row-start-2">
            <div>
              <h3 className="mb-3 font-display text-lg font-bold sm:mb-4 sm:text-xl">Aturan Bebas Merokok</h3>
              <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900">
                <LoadingImage
                  src="/images/fasilitas/sarana/aturanmerokok.png"
                  alt="Aturan Bebas Merokok"
                  wrapperClassName="rules-card-image w-full"
                  className="rules-card-image__photo"
                />
                <div className="space-y-3 p-4 sm:space-y-4 sm:p-6">
                  <p className="text-xs leading-relaxed text-gray-600 dark:text-gray-400 sm:text-sm md:text-base">
                    Kami memperbolehkan penggunaan rokok elektrik seperti IQOS dan RELX selama tidak mengganggu pemain lain serta tidak menghasilkan asap berlebihan.
                  </p>
                  <div className="rounded-xl bg-green-50 px-3 py-2.5 dark:bg-green-900/20 sm:px-4 sm:py-3">
                    <h4 className="text-xs font-semibold text-green-800 dark:text-green-300 sm:text-sm">WE ALLOW E-CIGARETTE</h4>
                  </div>
                  <div className="rounded-xl bg-red-50 px-3 py-2.5 dark:bg-red-900/20 sm:px-4 sm:py-3">
                    <h4 className="text-xs font-semibold leading-snug text-red-800 dark:text-red-300 sm:text-sm">
                      BUT, NO SMOKING OF TOBACCO CIGARETTES INSIDE THE FACILITY
                    </h4>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* Kebijakan Pembatalan — sticky dari atas foto venue, stop gulir di ujung aturan merokok */}
          <div className="order-3 lg:col-start-2 lg:row-start-1 lg:row-span-2 lg:self-stretch">
            <div className="lg:sticky lg:top-24">
              <ScrollReveal delay={0.2}>
                <CancellationPolicy />
              </ScrollReveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
