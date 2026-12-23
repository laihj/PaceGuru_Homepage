import Link from 'next/link';
import PhoneMockup from '../../components/PhoneMockup';
import MobileStickyCTA from '../../components/MobileStickyCTA';
import { getAppStoreUrl } from '../../lib/app-store';
import { SITE_URL, absoluteUrl, ogImagePath } from '../../lib/site';

const PAGE_PATH = '/training-load-apple-watch';
const PAGE_URL = absoluteUrl(PAGE_PATH);
const TITLE = 'Training Load on Apple Watch — Garmin-Grade Fatigue & Recovery | PaceGuru';
const DESCRIPTION =
  'Get Garmin-grade training load, fatigue tracking, and an 8-day recovery curve on Apple Watch. PaceGuru combines workout load with 30-day RHR, HRV, sleep, and wrist temp baselines—directly from Apple Health.';

export const metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords:
    'training load apple watch, apple watch training load, what is training load on apple watch, apple watch vs garmin training load, apple watch recovery app, apple watch fatigue tracker, running readiness apple watch',
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: PAGE_URL,
    siteName: 'PaceGuru',
    images: [
      {
        url: absoluteUrl(ogImagePath('en')),
        width: 1200,
        height: 630,
        alt: TITLE,
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: [absoluteUrl(ogImagePath('en'))],
    creator: '@paceguru',
  },
};

const COMPARISON_ROWS = [
  {
    feature: 'Per-Run Training Load',
    watchos: 'Duration × subjective 1–10 effort rating vs. 28-day baseline',
    garmin: 'EPOC-based aerobic/anaerobic load calculated per workout',
    paceguru: 'Automatic heart-rate & duration load for runs + sRPE for cross-training',
  },
  {
    feature: 'Fatigue & Recovery Timeline',
    watchos: 'Status band (Well Below to Well Above); no recovery countdown',
    garmin: 'Recovery Time hours & Acute/Chronic Training Load status',
    paceguru: 'Unified 0–10 fatigue score + continuous 8-day recovery curve',
  },
  {
    feature: 'Physiological Readiness Signals',
    watchos: 'Separate Vitals app alerts; not fused into Training Load',
    garmin: 'Training Readiness combining HRV, sleep, recovery time & stress',
    paceguru: 'RHR, overnight HRV, sleep & wrist temp vs. your 30-day baselines',
  },
  {
    feature: 'Skipping Overnight Watch Wear',
    watchos: 'Vitals and effort prompts require regular overnight/post-run input',
    garmin: 'Readiness & HRV Status degrade sharply without nightly wear',
    paceguru: 'Graceful degradation—absent signals are skipped, never penalized as zero',
  },
  {
    feature: 'Hardware & Privacy',
    watchos: 'Included on Apple Watch; stays inside Apple Health',
    garmin: 'Requires buying a Garmin watch & syncing to Garmin Connect cloud',
    paceguru: 'Uses your Apple Watch · Apple Health & iCloud · No account required',
  },
];

const SIGNALS = [
  {
    title: 'Resting Heart Rate (RHR)',
    detail:
      'Uses the daily median of valid readings (prioritizing the last 36 hours) compared against your 30-day personal median and standard deviation.',
  },
  {
    title: 'HRV (SDNN)',
    detail:
      'Prefers overnight/morning (00:00–09:00) readings, smoothed 65% today + 35% recent 3-day average, against an adaptive 30-day personal CV band.',
  },
  {
    title: 'Prior-Night Sleep',
    detail:
      'Merges overlapping intervals (preferring Apple Watch) and filters out isolated daytime naps to compare against your 30-day sleep baseline.',
  },
  {
    title: 'Sleeping Wrist Temperature',
    detail:
      'Stays quietly hidden when steady and surfaces only on upward shifts (≥ +0.28°C caution, ≥ +0.45°C red-flag rest alert).',
  },
];

const FAQS = [
  {
    q: 'What is training load on Apple Watch?',
    a: 'Training Load on Apple Watch (introduced in watchOS 11) compares the intensity and duration of your workouts over the past 7 days against your 28-day baseline. By default it uses an automatic or manually adjusted 1–10 effort rating multiplied by workout duration to show whether your recent training is below, steady, or above your usual load.',
  },
  {
    q: 'How is Apple Watch Training Load different from Garmin Training Load?',
    a: 'Apple Watch Training Load focuses on broad effort bands without a recovery curve or per-run fatigue decay. Garmin uses EPOC modeling, recovery time hours, and Training Readiness. PaceGuru brings Garmin-style per-run load, a 0–10 fatigue score, an 8-day recovery forecast, and multi-signal readiness to Apple Watch using your existing Apple Health data.',
  },
  {
    q: 'Do I have to wear my Apple Watch to sleep for PaceGuru Readiness?',
    a: 'No. If you skip wearing your watch overnight—or use an Apple Watch model without wrist temperature sensing—PaceGuru skips the missing signal instead of backfilling stale data or treating it as zero. When no vitals are available, it falls back cleanly to your pure training-load fatigue curve.',
  },
  {
    q: 'Does PaceGuru track Training Load for cross-training like cycling or strength?',
    a: 'Yes. Running sessions calculate load automatically from your workout data, while cycling, swimming, and strength sessions are integrated into the same unified fatigue timeline using session RPE (sRPE) so your recovery curve reflects your whole training week.',
  },
  {
    q: 'Does PaceGuru require an account or upload my Apple Health data?',
    a: 'No account sign-up is required. PaceGuru reads directly from Apple Health and keeps your workout and physiological data on your device and in your personal iCloud.',
  },
  {
    q: 'Is PaceGuru free to download?',
    a: 'Yes, PaceGuru is free to download on the App Store for iPhone and Apple Watch. You can connect Apple Health in seconds and inspect your training load, fatigue score, and pace/heart rate zones without extra hardware.',
  },
];

const RELATED_ITEMS = [
  {
    title: 'Apple Watch vs. Garmin for Running',
    desc: 'Honest 7-category comparison covering battery, buttons, GPS, training load & plans.',
    href: '/apple-watch-vs-garmin-for-running',
  },
  {
    title: 'Best Running Apps for Apple Watch',
    desc: 'Compare PaceGuru, Apple Workout, WorkOutDoors, Strava, NRC & Runna by runner type.',
    href: '/best-running-apps-for-apple-watch',
  },
  {
    title: 'VDOT Running Calculator',
    desc: 'Estimate Jack Daniels VDOT score, equivalent race times, and E/M/T/I/R paces.',
    href: '/tools/vdot/en',
  },
  {
    title: 'Heart Rate Zone Calculator',
    desc: 'Calculate 5 Karvonen heart rate reserve training zones matching PaceGuru.',
    href: '/tools/heart-rate-zones/en',
  },
  {
    title: 'Marathon Pace Chart & Splits',
    desc: 'Compare 2:10–5:00 mile pace charts and build printable even or negative splits.',
    href: '/tools/marathon-pace-splits/en',
  },
  {
    title: 'Hansons 18-Week Marathon Plan',
    desc: 'Calculate Easy, Tempo, Strength, Speed & Long Run paces for cumulative fatigue training.',
    href: '/plans/hanson?lang=en',
  },
  {
    title: 'Inside PaceGuru 2.1.0 Readiness',
    desc: 'Technical deep dive into 30-day baselines, graceful degradation, and 8-day recovery scaling.',
    href: '/blog/en/2026-12-16-210-fatigue-readiness',
  },
];

function AppleBadgeButton({ label, placement, size = 'lg' }) {
  return (
    <a
      href={getAppStoreUrl({ locale: 'en', placement })}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2.5 bg-white text-black font-bold rounded-2xl hover:bg-gray-100 transition-all shadow-lg active:scale-95 ${
        size === 'lg' ? 'px-7 py-3.5 text-base' : 'px-4 py-2 text-sm rounded-xl'
      }`}
    >
      <svg className={size === 'lg' ? 'w-6 h-6' : 'w-4 h-4'} fill="currentColor" viewBox="0 0 24 24">
        <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
      </svg>
      <span>{label}</span>
    </a>
  );
}

export default function TrainingLoadAppleWatchPage() {
  const softwareSchema = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'PaceGuru — Training Load for Apple Watch',
    operatingSystem: 'iOS, watchOS',
    applicationCategory: 'HealthApplication',
    url: PAGE_URL,
    description: DESCRIPTION,
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },
    publisher: {
      '@type': 'Organization',
      name: 'PaceGuru',
      url: SITE_URL,
    },
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    inLanguage: 'en',
    mainEntity: FAQS.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a,
      },
    })),
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'PaceGuru',
        item: `${SITE_URL}/en`,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Training Load on Apple Watch',
        item: PAGE_URL,
      },
    ],
  };

  const schemas = [softwareSchema, faqSchema, breadcrumbSchema];

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-gray-100">
      {schemas.map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}

      {/* Header */}
      <header className="sticky top-0 z-30 border-b border-white/10 bg-[#0a0a0a]/90 backdrop-blur">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between gap-4">
          <Link href="/en" className="flex items-center gap-2.5 text-white font-bold text-lg tracking-tight">
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-[#8172AD] text-white text-sm font-black">
              P
            </span>
            <span>PaceGuru</span>
          </Link>
          <nav className="hidden md:flex items-center gap-6 text-sm text-gray-400">
            <Link href="/tools/vdot/en" className="hover:text-white transition-colors">
              VDOT Calculator
            </Link>
            <Link href="/tools/heart-rate-zones/en" className="hover:text-white transition-colors">
              HR Zones
            </Link>
            <Link href="/tools/marathon-pace-splits/en" className="hover:text-white transition-colors">
              Marathon Pace Chart
            </Link>
            <Link href="/blog/en" className="hover:text-white transition-colors">
              Blog
            </Link>
          </nav>
          <AppleBadgeButton label="Download App" placement="training-load-header" size="sm" />
        </div>
      </header>

      <main>
        {/* Hero */}
        <section className="relative overflow-hidden px-6 pt-16 pb-20 sm:pt-24 sm:pb-28">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(129,114,173,0.22),transparent_55%)]" />
          <div className="relative max-w-6xl mx-auto grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <p className="inline-flex items-center rounded-full border border-[#8172AD]/40 bg-[#8172AD]/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-[#b8abdf]">
                Apple Watch Training Load &amp; Recovery
              </p>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white leading-[1.08]">
                Training Load on Apple&nbsp;Watch—Built Like Garmin, Native to Apple&nbsp;Health.
              </h1>
              <p className="text-lg text-gray-300 leading-relaxed max-w-2xl">
                watchOS 11 introduced basic effort bands, but runners chasing a PR need more than a single weekly label.
                PaceGuru turns your Apple Watch workouts and 30-day physiological baselines into automatic per-run Training
                Load, a 0–10 fatigue score, and a continuous 8-day recovery curve.
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <AppleBadgeButton label="Download Free on App Store" placement="training-load-hero" size="lg" />
                <a
                  href="#comparison"
                  className="inline-flex items-center justify-center rounded-2xl border border-white/15 px-6 py-3.5 text-sm font-semibold text-gray-200 hover:border-[#8172AD] hover:text-white transition-colors"
                >
                  Compare vs. watchOS &amp; Garmin
                </a>
              </div>
              <p className="text-xs sm:text-sm text-gray-500">
                Direct Apple Health sync · Data stays on device &amp; iCloud · No account required
              </p>
            </div>

            <div className="lg:col-span-5 flex justify-center">
              <PhoneMockup
                src="/images/screenshots/en/readiness.png"
                alt="PaceGuru Home screen showing 0-10 Fatigue recovery curve, HRV readiness, VO2max, and Pace and Heart Rate Zones on iPhone"
                priority
              />
            </div>
          </div>
        </section>

        {/* What Is Training Load on Apple Watch? */}
        <section id="what-is-training-load" className="px-6 py-16 border-t border-white/10 bg-white/[0.015]">
          <div className="max-w-4xl mx-auto space-y-5">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#9d8fd0]">Overview</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
              What Is Training Load on Apple Watch?
            </h2>
            <p className="text-gray-300 leading-relaxed">
              On watchOS 11 and later, <strong className="text-white">Apple Watch Training Load</strong> measures how
              hard your body has worked over the past 7 days compared with your rolling 28-day baseline. Each workout is
              scored using duration and a 1–10 effort rating, placing your current week into a zone from{' '}
              <em>Well Below</em> to <em>Well Above</em>.
            </p>
            <p className="text-gray-300 leading-relaxed">
              That works well as a high-level wellness check, yet serious runners quickly hit three blind spots: there is
              no continuous recovery curve after a hard tempo or long run, effort ratings are mostly subjective rather
              than grounded in heart-rate zones, and overnight vitals (resting heart rate, HRV, sleep, wrist temperature)
              sit in a separate app instead of calibrating today&apos;s fatigue.
            </p>
            <p className="text-gray-300 leading-relaxed">
              PaceGuru bridges that gap directly on top of Apple Health—giving you clear daily guidance on whether today
              is for pushing pace or backing off, without switching watches or uploading your data to a third-party cloud.
            </p>
          </div>
        </section>

        {/* Comparison Table */}
        <section id="comparison" className="px-6 py-20 border-t border-white/10">
          <div className="max-w-6xl mx-auto">
            <div className="max-w-2xl mb-10 space-y-3">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#9d8fd0]">Side-by-Side</p>
              <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
                Apple Watch Built-In vs. Garmin vs. PaceGuru
              </h2>
              <p className="text-gray-400">
                Garmin makes great dedicated running hardware. If you already wear an Apple Watch, here is how built-in
                watchOS Training Load compares with Garmin and PaceGuru.
              </p>
            </div>

            <div className="overflow-x-auto rounded-2xl border border-white/10 bg-[#111]/60">
              <table className="w-full min-w-[680px] text-left border-collapse">
                <thead>
                  <tr className="border-b border-white/10 bg-white/[0.04] text-sm">
                    <th className="py-4 px-5 font-semibold text-gray-300 w-[20%]">Feature</th>
                    <th className="py-4 px-5 font-semibold text-gray-300 w-[25%]">Apple Watch (watchOS)</th>
                    <th className="py-4 px-5 font-semibold text-gray-300 w-[25%]">Garmin Watches</th>
                    <th className="py-4 px-5 font-semibold text-[#c5b9ea] bg-[#8172AD]/10 w-[30%]">PaceGuru (on Apple Watch)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10 text-sm text-gray-300">
                  {COMPARISON_ROWS.map((row) => (
                    <tr key={row.feature} className="align-top">
                      <td className="py-4 px-5 font-semibold text-white">{row.feature}</td>
                      <td className="py-4 px-5">{row.watchos}</td>
                      <td className="py-4 px-5">{row.garmin}</td>
                      <td className="py-4 px-5 text-white bg-[#8172AD]/[0.06]">{row.paceguru}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* How PaceGuru Calculates Training Load & Multi-Signal Readiness */}
        <section className="px-6 py-20 border-t border-white/10 bg-white/[0.015]">
          <div className="max-w-6xl mx-auto grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5 flex justify-center order-2 lg:order-1">
              <PhoneMockup
                src="/images/screenshots/en/analytics.png"
                alt="PaceGuru run detail showing per-run Training Load, VDOT score, running dynamics, and AI Training Insight"
              />
            </div>

            <div className="lg:col-span-7 space-y-8 order-1 lg:order-2">
              <div className="space-y-3">
                <p className="text-xs font-semibold uppercase tracking-widest text-[#9d8fd0]">How It Works</p>
                <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
                  Training Load Tells You How Hard You Pushed. Readiness Tells You How You Absorbed It.
                </h2>
              </div>

              <div className="space-y-5">
                <div className="rounded-2xl border border-white/10 bg-[#111]/70 p-6">
                  <h3 className="text-lg font-bold text-white mb-2">
                    1. Automatic Per-Run Load + Cross-Training
                  </h3>
                  <p className="text-sm text-gray-300 leading-relaxed">
                    Every run synced from Apple Health automatically receives an objective Training Load score based on
                    heart rate effort and duration. Cycling, swimming, and strength sessions feed into the same unified
                    fatigue timeline via session RPE (sRPE), so your non-running workouts still count toward recovery.
                  </p>
                </div>

                <div className="rounded-2xl border border-white/10 bg-[#111]/70 p-6">
                  <h3 className="text-lg font-bold text-white mb-2">
                    2. Four Physiological Signals vs. Your 30-Day Personal Baselines
                  </h3>
                  <p className="text-sm text-gray-300 leading-relaxed mb-4">
                    Population averages hide real fatigue. PaceGuru compares four Apple Health vitals strictly against
                    your own rolling 30-day baseline—and cleanly skips any missing signal if you didn&apos;t wear your
                    watch overnight.
                  </p>
                  <div className="grid sm:grid-cols-2 gap-3">
                    {SIGNALS.map((signal) => (
                      <div key={signal.title} className="rounded-xl border border-white/10 bg-black/30 p-3.5">
                        <div className="text-sm font-semibold text-[#c5b9ea]">{signal.title}</div>
                        <p className="text-xs text-gray-400 leading-relaxed mt-1">{signal.detail}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-2xl border border-white/10 bg-[#111]/70 p-6">
                  <h3 className="text-lg font-bold text-white mb-2">
                    3. Today&apos;s Fatigue (Now) + Dynamic 8-Day Recovery Curve
                  </h3>
                  <p className="text-sm text-gray-300 leading-relaxed">
                    Instead of dumping a conflicting score next to your load, PaceGuru fuses Readiness straight into your
                    unified <strong className="text-white">0–10 fatigue curve</strong>. Strain nudges today&apos;s fatigue
                    upward (up to +1.4, or +1.8 on red-flag warnings) and slows your 8-day forecast recovery rate down to{' '}
                    <strong className="text-white">0.78×</strong>. When you&apos;re well rested, recovery speeds up to{' '}
                    <strong className="text-white">1.12×</strong>—with explicit rest alerts if wrist temperature jumps
                    ≥ +0.45°C or two or more signals show strain.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="px-6 py-20 border-t border-white/10">
          <div className="max-w-4xl mx-auto">
            <div className="mb-10 space-y-2">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#9d8fd0]">FAQ</p>
              <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
                Frequently Asked Questions About Apple Watch Training Load
              </h2>
            </div>
            <div className="grid sm:grid-cols-2 gap-5">
              {FAQS.map((faq) => (
                <article key={faq.q} className="rounded-2xl border border-white/10 bg-[#111]/60 p-6">
                  <h3 className="text-base font-semibold text-white mb-2">{faq.q}</h3>
                  <p className="text-sm text-gray-400 leading-relaxed">{faq.a}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Related Tools & Guides */}
        <section className="px-6 py-16 border-t border-white/10 bg-white/[0.015]">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-2xl font-bold text-white mb-6">Related Running Tools &amp; Guides</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {RELATED_ITEMS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="block rounded-2xl border border-white/10 bg-[#111]/60 p-5 hover:border-[#8172AD] transition-colors"
                >
                  <div className="font-semibold text-white">{item.title} →</div>
                  <p className="text-xs text-gray-400 leading-relaxed mt-1.5">{item.desc}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="py-24 px-6 relative overflow-hidden border-t border-white/10">
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#8172AD]/30 via-indigo-900/20 to-transparent" />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0a0a0a] to-transparent" />
          <div className="relative max-w-2xl mx-auto text-center space-y-5">
            <h2 className="text-3xl sm:text-5xl font-black text-white leading-tight">
              Upgrade Your Apple&nbsp;Watch Training Load Today
            </h2>
            <p className="text-gray-300 text-lg">
              Direct Apple Health sync, 30-day personal baselines, and an 8-day recovery curve—zero extra hardware and no
              account required.
            </p>
            <div className="pt-3">
              <AppleBadgeButton label="Download PaceGuru Free on App Store" placement="training-load-footer" size="lg" />
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-white/10 py-8 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500">
          <div>
            Questions?{' '}
            <a href="mailto:hamainter@gmail.com" className="text-[#8172AD] hover:text-purple-400 transition-colors">
              hamainter@gmail.com
            </a>
          </div>
          <div className="flex flex-wrap justify-center gap-6">
            <Link href="/en" className="hover:text-gray-300 transition-colors">
              PaceGuru Home
            </Link>
            <Link href="/tools/vdot/en" className="hover:text-gray-300 transition-colors">
              VDOT Calculator
            </Link>
            <Link href="/tools/heart-rate-zones/en" className="hover:text-gray-300 transition-colors">
              HR Zone Calculator
            </Link>
            <Link href="/tools/marathon-pace-splits/en" className="hover:text-gray-300 transition-colors">
              Marathon Pace Chart
            </Link>
            <a href="/plans/hanson?lang=en" className="hover:text-gray-300 transition-colors">
              Hansons Marathon Plan
            </a>
          </div>
        </div>
      </footer>

      <MobileStickyCTA
        locale="en"
        placement="training-load-sticky"
        title="Training Load on Apple Watch"
        action="Get PaceGuru"
      />
    </div>
  );
}
