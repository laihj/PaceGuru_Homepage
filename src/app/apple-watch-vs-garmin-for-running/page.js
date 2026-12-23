import Link from 'next/link';
import PhoneMockup from '../../components/PhoneMockup';
import MobileStickyCTA from '../../components/MobileStickyCTA';
import { getAppStoreUrl } from '../../lib/app-store';
import { SITE_URL, absoluteUrl, ogImagePath } from '../../lib/site';

const PAGE_PATH = '/apple-watch-vs-garmin-for-running';
const PAGE_URL = absoluteUrl(PAGE_PATH);
const TITLE = "Apple Watch vs Garmin for Running (2026) — Honest Runner's Guide | PaceGuru";
const DESCRIPTION =
  'Apple Watch vs Garmin for running: compare battery, GPS, buttons, training load, and marathon workouts—and see how PaceGuru brings Garmin-grade recovery and plans to Apple Watch.';

export const metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords:
    'apple watch vs garmin for running, garmin vs apple watch for running, apple watch for running, apple watch marathon training, garmin training load on apple watch',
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
    category: 'Battery Life',
    garmin: 'Clear winner: 10–20+ days typical wear and 25–80+ hours of GPS tracking depending on model.',
    appleWatch: '1–2 days typical wear (Ultra: ~2–3 days). Plenty for a marathon, requires charging routines for ultras.',
    winner: 'Garmin',
  },
  {
    category: 'Physical Buttons & Wet Weather',
    garmin: 'Clear winner: 5 dedicated tactile buttons make lap splits and pause/resume effortless in rain, cold, or gloves.',
    appleWatch: 'Touchscreen + Digital Crown. Apple Watch Ultra adds an Action Button, which closes much of the gap for splits.',
    winner: 'Garmin',
  },
  {
    category: 'GPS Accuracy & Running Dynamics',
    garmin: 'Excellent dual-frequency GPS (L1/L5) and built-in wrist dynamics (cadence, GCT, vertical oscillation, power).',
    appleWatch: 'Matches Garmin closely in dual-frequency models (Ultra, recent Series) and tracks native wrist power, GCT, stride length & vertical oscillation.',
    winner: 'Tie',
  },
  {
    category: 'Training Load & Recovery',
    garmin: 'Out of the box: EPOC load, acute/chronic status, recovery hours, and Training Readiness.',
    appleWatch: 'Built-in watchOS Training Load offers broad 7-day vs. 28-day bands. With PaceGuru, you get 0–10 fatigue, an 8-day recovery curve, and 30-day RHR/HRV/sleep/wrist temp readiness.',
    winner: 'Garmin built-in / Tie w/ PaceGuru',
  },
  {
    category: 'Structured Marathon Workouts',
    garmin: 'Deep native workout builder, Garmin Coach, and Daily Suggested Workouts synced to the watch.',
    appleWatch: 'Custom workouts in Apple Workout take patience on-watch. PaceGuru builds intervals and 18-week Hansons marathon plans on iPhone and syncs natively via WorkoutKit.',
    winner: 'Tie w/ PaceGuru',
  },
  {
    category: 'Everyday Smartwatch & Cellular',
    garmin: 'Basic notifications, Garmin Pay, and offline music—built primarily as a sports instrument.',
    appleWatch: 'Clear winner: calls, replies, Apple Pay, crash detection, App Store ecosystem, and seamless iPhone integration.',
    winner: 'Apple Watch',
  },
  {
    category: 'Price & Ecosystem',
    garmin: 'Wide range ($250–$1,000+); data lives in Garmin Connect cloud.',
    appleWatch: 'Competitive if you already own an iPhone; PaceGuru reads Apple Health directly with zero account sign-up and iCloud privacy.',
    winner: 'Depends on setup',
  },
];

const FAQS = [
  {
    q: 'Does Apple Watch battery last a full marathon?',
    a: 'Yes. Modern Apple Watch Series and Ultra models comfortably last a full marathon (even a 5-hour marathon) with GPS and heart rate running, especially with Always-On Display off or Low Power Mode enabled. Garmin only becomes essential for battery if you run 50K–100-mile ultras or dislike daily charging.',
  },
  {
    q: 'Is Garmin GPS more accurate than Apple Watch for running?',
    a: 'In modern generations they are very close. Dual-frequency GPS on Apple Watch Ultra and recent Series models tracks pace and distance comparably to Garmin Forerunner and Fenix watches in cities and tree cover. Older single-band models from either brand drift more.',
  },
  {
    q: 'How do I get Garmin-style Training Load and Recovery on Apple Watch?',
    a: 'watchOS 11 includes basic effort-based Training Load bands, but it lacks per-run fatigue decay and readiness fusion. PaceGuru reads directly from Apple Health to give Apple Watch runners automatic per-run Training Load, a 0–10 fatigue score, an 8-day recovery curve, and 30-day RHR, HRV, sleep, and wrist temperature baselines.',
  },
  {
    q: 'Can Apple Watch run structured marathon intervals like Garmin?',
    a: 'Yes. Apple’s WorkoutKit lets third-party apps push structured warm-ups, pace-target intervals, recoveries, and cooldowns straight into the native Apple Watch Workout app. PaceGuru uses WorkoutKit to sync custom intervals and full 18-week Hansons marathon plans to your wrist with live pace alerts.',
  },
  {
    q: 'Should I switch from Garmin to Apple Watch for running?',
    a: 'If you live in trail ultras, hate charging every 1–2 days, or want 5 tactile buttons above all else, stay with Garmin. If you want one watch for daily life and running—and you already use an iPhone—Apple Watch paired with PaceGuru covers almost every training metric road runners actually need.',
  },
];

const RELATED_ITEMS = [
  {
    title: 'Training Load on Apple Watch',
    desc: 'Deep dive into PaceGuru’s 0–10 fatigue score, 8-day recovery curve, and 30-day baselines.',
    href: '/training-load-apple-watch',
  },
  {
    title: 'Best Running Apps for Apple Watch',
    desc: 'Honest runner matrix comparing PaceGuru, Apple Workout, WorkOutDoors, Strava, NRC & Runna.',
    href: '/best-running-apps-for-apple-watch',
  },
  {
    title: 'VDOT Running Calculator',
    desc: 'Estimate Jack Daniels VDOT fitness, race equivalents, and E/M/T/I/R training paces.',
    href: '/tools/vdot/en',
  },
  {
    title: 'Hansons 18-Week Marathon Plan',
    desc: 'Free calculator with Easy, Tempo, Strength, Speed & Long Run paces.',
    href: '/plans/hanson?lang=en',
  },
  {
    title: 'Marathon Pace Chart & Splits',
    desc: 'Static 2:10–5:00 mile pace chart plus printable race-day pace bands.',
    href: '/tools/marathon-pace-splits/en',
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

export default function AppleWatchVsGarminPage() {
  const webPageSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: TITLE,
    description: DESCRIPTION,
    url: PAGE_URL,
    inLanguage: 'en',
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
        name: 'Apple Watch vs. Garmin for Running',
        item: PAGE_URL,
      },
    ],
  };

  const schemas = [webPageSchema, faqSchema, breadcrumbSchema];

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
            <Link href="/training-load-apple-watch" className="hover:text-white transition-colors">
              Training Load
            </Link>
            <Link href="/best-running-apps-for-apple-watch" className="hover:text-white transition-colors">
              Best Apps
            </Link>
            <Link href="/tools/vdot/en" className="hover:text-white transition-colors">
              VDOT Calculator
            </Link>
            <Link href="/tools/marathon-pace-splits/en" className="hover:text-white transition-colors">
              Pace Chart
            </Link>
          </nav>
          <AppleBadgeButton label="Download App" placement="aw-vs-garmin-header" size="sm" />
        </div>
      </header>

      <main>
        {/* Hero */}
        <section className="relative overflow-hidden px-6 pt-16 pb-20 sm:pt-24 sm:pb-28">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(129,114,173,0.22),transparent_55%)]" />
          <div className="relative max-w-6xl mx-auto grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <p className="inline-flex items-center rounded-full border border-[#8172AD]/40 bg-[#8172AD]/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-[#b8abdf]">
                2026 Honest Comparison
              </p>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white leading-[1.08]">
                Apple Watch vs. Garmin for Running: Which One Actually Fits Your Training?
              </h1>
              <p className="text-lg text-gray-300 leading-relaxed max-w-2xl">
                Garmin still wins on multi-day battery life and five physical buttons. Apple Watch wins on everyday life.
                And if you already wear an Apple Watch, <strong className="text-white">PaceGuru</strong> gives you the
                training load, recovery curve, and structured marathon plans runners used to buy a Garmin for.
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <AppleBadgeButton label="Try PaceGuru Free on Apple Watch" placement="aw-vs-garmin-hero" size="lg" />
                <a
                  href="#comparison"
                  className="inline-flex items-center justify-center rounded-2xl border border-white/15 px-6 py-3.5 text-sm font-semibold text-gray-200 hover:border-[#8172AD] hover:text-white transition-colors"
                >
                  Jump to Comparison Table
                </a>
              </div>
              <p className="text-xs sm:text-sm text-gray-500">
                Direct Apple Health sync · Works with your existing Apple Watch · No account required
              </p>
            </div>

            <div className="lg:col-span-5 flex justify-center">
              <PhoneMockup
                src="/images/screenshots/en/workout-builder.png"
                alt="PaceGuru structured workout builder on iPhone"
                watchSrc="/images/screenshots/en/training-watch.png"
                watchAlt="PaceGuru structured marathon workout synced natively to Apple Watch"
                priority
              />
            </div>
          </div>
        </section>

        {/* Honest 7-Row Comparison Table */}
        <section id="comparison" className="px-6 py-20 border-t border-white/10 bg-white/[0.015]">
          <div className="max-w-6xl mx-auto">
            <div className="max-w-2xl mb-10 space-y-3">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#9d8fd0]">Side-by-Side</p>
              <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
                Apple Watch vs. Garmin: What Actually Matters on the Run
              </h2>
              <p className="text-gray-400">
                No fluff, no pretending battery life is equal—here is where each watch genuinely wins.
              </p>
            </div>

            <div className="overflow-x-auto rounded-2xl border border-white/10 bg-[#111]/60">
              <table className="w-full min-w-[700px] text-left border-collapse">
                <thead>
                  <tr className="border-b border-white/10 bg-white/[0.04] text-sm">
                    <th className="py-4 px-5 font-semibold text-gray-300 w-[20%]">Category</th>
                    <th className="py-4 px-5 font-semibold text-gray-300 w-[30%]">Garmin (Forerunner / Fenix)</th>
                    <th className="py-4 px-5 font-semibold text-[#c5b9ea] bg-[#8172AD]/10 w-[34%]">Apple Watch (+ PaceGuru)</th>
                    <th className="py-4 px-5 font-semibold text-gray-300 w-[16%]">Edge</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10 text-sm text-gray-300">
                  {COMPARISON_ROWS.map((row) => (
                    <tr key={row.category} className="align-top">
                      <td className="py-4 px-5 font-semibold text-white">{row.category}</td>
                      <td className="py-4 px-5">{row.garmin}</td>
                      <td className="py-4 px-5 text-white bg-[#8172AD]/[0.06]">{row.appleWatch}</td>
                      <td className="py-4 px-5 font-medium text-[#b8abdf]">{row.winner}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Decision Cards */}
        <section className="px-6 py-20 border-t border-white/10">
          <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-6">
            <article className="rounded-2xl border border-white/10 bg-[#111]/60 p-8 space-y-4">
              <p className="text-xs font-semibold uppercase tracking-widest text-gray-400">Verdict · Dedicated Hardware</p>
              <h2 className="text-2xl font-bold text-white">Choose Garmin If…</h2>
              <ul className="space-y-2.5 text-sm text-gray-300 list-disc pl-5 leading-relaxed">
                <li>You run 50K–100-mile trail ultras or multi-day adventures where 1–3 days of battery won&apos;t cut it.</li>
                <li>You hate touchscreens in pouring rain, winter gloves, or fast track intervals and want 5 physical buttons.</li>
                <li>You want built-in offline topographic maps out of the box without installing third-party apps.</li>
                <li>You wear a mechanical watch for work and only put a GPS watch on when heading out to run.</li>
              </ul>
            </article>

            <article className="rounded-2xl border border-[#8172AD]/50 bg-[#8172AD]/10 p-8 space-y-4">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#c5b9ea]">Verdict · One Watch for Everything</p>
              <h2 className="text-2xl font-bold text-white">Choose Apple Watch + PaceGuru If…</h2>
              <ul className="space-y-2.5 text-sm text-gray-200 list-disc pl-5 leading-relaxed">
                <li>You already own an Apple Watch and don&apos;t want to spend $400–$800 on a second watch just for metrics.</li>
                <li>You train for 5K, 10K, half marathons, or road marathons where battery life is more than enough.</li>
                <li>You want everyday safety, cellular calls, Apple Pay, and notifications seamlessly paired with your iPhone.</li>
                <li>You want Garmin-grade training load, readiness, and structured workouts without leaving Apple Health &amp; iCloud.</li>
              </ul>
            </article>
          </div>
        </section>

        {/* How PaceGuru Closes the Gap */}
        <section className="px-6 py-20 border-t border-white/10 bg-white/[0.015]">
          <div className="max-w-6xl mx-auto grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5 flex justify-center">
              <PhoneMockup
                src="/images/screenshots/en/readiness.png"
                alt="PaceGuru Home screen displaying Fatigue recovery curve, HRV readiness, VO2max, and pace and heart rate zones"
              />
            </div>

            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-2">
                <p className="text-xs font-semibold uppercase tracking-widest text-[#9d8fd0]">Why Runners Switch Software, Not Hardware</p>
                <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
                  How PaceGuru Closes the Garmin Software Gap on Apple Watch
                </h2>
              </div>

              <div className="space-y-4">
                <div className="rounded-2xl border border-white/10 bg-[#111]/70 p-6">
                  <h3 className="text-lg font-bold text-white mb-1.5">
                    1. Training Load &amp; 8-Day Recovery Curve
                  </h3>
                  <p className="text-sm text-gray-300 leading-relaxed">
                    Go beyond watchOS&apos;s subjective effort label. PaceGuru computes per-run load automatically, integrates
                    cross-training via sRPE, and fuses 30-day baselines for RHR, HRV, sleep, and wrist temperature into a
                    unified 0–10 fatigue score and 8-day recovery timeline.{' '}
                    <Link href="/training-load-apple-watch" className="text-[#b8abdf] hover:underline">
                      Learn how PaceGuru Training Load works →
                    </Link>
                  </p>
                </div>

                <div className="rounded-2xl border border-white/10 bg-[#111]/70 p-6">
                  <h3 className="text-lg font-bold text-white mb-1.5">
                    2. Native WorkoutKit Marathon Plans on Your Wrist
                  </h3>
                  <p className="text-sm text-gray-300 leading-relaxed">
                    Build custom interval sessions or schedule full 18-week Hansons marathon plans on iPhone, then push
                    them natively into Apple Watch Workout with real-time pace alerts—zero clunky watch typing.
                  </p>
                </div>

                <div className="rounded-2xl border border-white/10 bg-[#111]/70 p-6">
                  <h3 className="text-lg font-bold text-white mb-1.5">
                    3. Heart-Rate &amp; Weather-Adjusted VDOT + 9 Running Dynamics
                  </h3>
                  <p className="text-sm text-gray-300 leading-relaxed">
                    Track instant VDOT on every run (adjusted for heart rate and heat so summer easy runs don&apos;t hurt
                    your score) alongside cadence, power, stride length, ground contact time, and vertical oscillation.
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
                Apple Watch vs. Garmin: Common Runner Questions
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

        {/* Related Links */}
        <section className="px-6 py-16 border-t border-white/10 bg-white/[0.015]">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-2xl font-bold text-white mb-6">Explore More Guides &amp; Free Tools</h2>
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
              Keep Your Apple&nbsp;Watch. Upgrade Your Training Brain.
            </h2>
            <p className="text-gray-300 text-lg">
              Garmin-grade training load, structured marathon workouts, and heart-rate-adjusted VDOT—synced straight
              from Apple Health with no account required.
            </p>
            <div className="pt-3">
              <AppleBadgeButton label="Download PaceGuru Free on App Store" placement="aw-vs-garmin-footer" size="lg" />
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
            <Link href="/training-load-apple-watch" className="hover:text-gray-300 transition-colors">
              Training Load
            </Link>
            <Link href="/best-running-apps-for-apple-watch" className="hover:text-gray-300 transition-colors">
              Best Apple Watch Apps
            </Link>
            <Link href="/tools/vdot/en" className="hover:text-gray-300 transition-colors">
              VDOT Calculator
            </Link>
            <a href="/plans/hanson?lang=en" className="hover:text-gray-300 transition-colors">
              Hansons Marathon Plan
            </a>
          </div>
        </div>
      </footer>

      <MobileStickyCTA
        locale="en"
        placement="aw-vs-garmin-sticky"
        title="Garmin-grade training on Apple Watch"
        action="Get PaceGuru"
      />
    </div>
  );
}
