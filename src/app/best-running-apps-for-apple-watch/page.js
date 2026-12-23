import Link from 'next/link';
import MobileStickyCTA from '../../components/MobileStickyCTA';
import { getAppStoreUrl } from '../../lib/app-store';
import { SITE_URL, absoluteUrl, ogImagePath } from '../../lib/site';

const PAGE_PATH = '/best-running-apps-for-apple-watch';
const PAGE_URL = absoluteUrl(PAGE_PATH);
const TITLE = "Best Running Apps for Apple Watch (2026) — Honest Runner's Matrix | PaceGuru";
const DESCRIPTION =
  'Compare the best Apple Watch running apps by runner type: PaceGuru for Garmin-grade training load & marathon plans, WorkOutDoors for trail maps, Strava for social, and Apple Workout.';

export const metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords:
    'best running app for apple watch, apple watch running apps, running apps on apple watch, apple watch marathon app, best apple watch running tracker',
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

const APPS = [
  {
    name: 'PaceGuru',
    bestFor: 'Garmin-grade training load, readiness & marathon plans',
    pricing: 'Free download (optional Pro)',
    account: 'No account (Apple Health & iCloud)',
    highlight: true,
    strengths: [
      'Unified 0–10 fatigue score, 8-day recovery curve, and 30-day RHR, HRV, sleep & wrist temp readiness.',
      'Native WorkoutKit sync for custom intervals and full 18-week Hansons marathon plans.',
      'Heart-rate- and weather-adjusted instant VDOT plus 9 running dynamics on every run.',
    ],
    tradeoff: 'Focused on Apple Watch & iPhone only—no social feed or Android version.',
  },
  {
    name: 'Apple Workout (Built-in)',
    bestFor: 'Casual runners & zero setup',
    pricing: 'Free (built into watchOS)',
    account: 'No account (Apple Health)',
    highlight: false,
    strengths: [
      'Reliable GPS, native wrist power/dynamics, and zero battery overhead from extra apps.',
      'Built-in Training Load bands and simple custom interval builder.',
      'Already installed on every Apple Watch—works seamlessly with Siri and Action Button.',
    ],
    tradeoff: 'No recovery countdown curve, no physiological readiness fusion, and limited long-term marathon planning.',
  },
  {
    name: 'WorkOutDoors',
    bestFor: 'Trail running, offline vector maps & custom watch screens',
    pricing: 'Low one-time purchase',
    account: 'No account required',
    highlight: false,
    strengths: [
      'Full offline topographic vector maps and GPX route navigation right on your wrist.',
      'Deepest screen layout customization of any Apple Watch running app.',
      'One-time payment with no recurring subscription.',
    ],
    tradeoff: 'Interface feels dense at first, and it is a recording/navigation app rather than a training-load or recovery platform.',
  },
  {
    name: 'Strava',
    bestFor: 'Social sharing, segments & club challenges',
    pricing: 'Free tier + subscription',
    account: 'Account required',
    highlight: false,
    strengths: [
      'Largest running community for following friends, clubs, and local leaderboards.',
      'Route discovery and segment competition make everyday runs more motivating.',
      'Syncs automatically from Apple Workout and almost every watch brand.',
    ],
    tradeoff: 'Most deep analysis is locked behind subscription, and Apple Health data leaves your device for Strava’s cloud.',
  },
  {
    name: 'Nike Run Club',
    bestFor: 'Free audio-guided runs & beginners',
    pricing: 'Free',
    account: 'Nike account required',
    highlight: false,
    strengths: [
      'Friendly coached audio runs for building a consistent habit from zero to first 5K/10K.',
      'Clean, motivating interface with zero paywalls.',
      'Great for runners who dislike staring at heart-rate charts or pacing math.',
    ],
    tradeoff: 'Light on physiological analytics, custom pacing zones, and race-specific fatigue tracking.',
  },
  {
    name: 'Runna',
    bestFor: 'Guided multi-distance coaching plans',
    pricing: 'Higher recurring subscription',
    account: 'Account required',
    highlight: false,
    strengths: [
      'Polished, adaptive plans covering 5K through ultramarathons with strength add-ons.',
      'Pushes structured workouts straight to Apple Watch.',
      'Clear week-by-week calendar for runners who want everything prescribed.',
    ],
    tradeoff: 'One of the pricier subscriptions in the category, and less focused on deep privacy-first Apple Health load & readiness analytics.',
  },
];

const FAQS = [
  {
    q: 'Is the built-in Apple Workout app good enough for running?',
    a: 'For casual fitness and 2–3 runs a week, yes—Apple Workout is fast, accurate, and already tracks cadence, power, and ground contact time. You only need a third-party app when you want deeper training load and recovery tracking (PaceGuru), offline trail maps (WorkOutDoors), social feeds (Strava), or coached audio runs (Nike Run Club).',
  },
  {
    q: 'What is the best free running app for Apple Watch?',
    a: 'Apple Workout is completely free with zero setup, Nike Run Club is great for free audio-guided runs, and PaceGuru is free to download so you can inspect your Apple Health training load, fatigue score, pace zones, and heart rate zones without paying up front or creating an account.',
  },
  {
    q: 'What is the best Apple Watch app for marathon training?',
    a: 'If you want structured 18-week marathon workouts (like Hansons), objective per-run Training Load, and an 8-day recovery curve tied to your own 30-day RHR, HRV, sleep, and wrist temperature baselines, PaceGuru is purpose-built for road marathon runners on Apple Watch.',
  },
  {
    q: 'Which Apple Watch running app is best for training load and recovery?',
    a: 'Unlike simple effort ratings or standalone vitals charts, PaceGuru fuses automatic heart-rate training load with four physiological readiness signals into one 0–10 fatigue score and 8-day recovery timeline—while gracefully skipping overnight data if you don’t sleep with your watch.',
  },
  {
    q: 'Do I have to pick just one running app on Apple Watch?',
    a: 'No. Because Apple Health acts as a central hub, many runners record runs with Apple Workout (or WorkOutDoors on trails), review training load, VDOT, and recovery in PaceGuru, and optionally share highlights to Strava.',
  },
];

const RELATED_ITEMS = [
  {
    title: 'Training Load on Apple Watch',
    desc: 'See how PaceGuru compares with watchOS 11 and Garmin on fatigue & readiness.',
    href: '/training-load-apple-watch',
  },
  {
    title: 'Apple Watch vs. Garmin for Running',
    desc: 'Honest 7-category hardware & software comparison for road and trail runners.',
    href: '/apple-watch-vs-garmin-for-running',
  },
  {
    title: 'VDOT Running Calculator',
    desc: 'Calculate Jack Daniels VDOT fitness and equivalent 5K–marathon times.',
    href: '/tools/vdot/en',
  },
  {
    title: 'Heart Rate Zone Calculator',
    desc: 'Calculate 5 Karvonen heart rate reserve zones matching PaceGuru.',
    href: '/tools/heart-rate-zones/en',
  },
  {
    title: 'Marathon Pace Chart & Splits',
    desc: 'Static 2:10–5:00 pace per mile chart and printable race-day split bands.',
    href: '/tools/marathon-pace-splits/en',
  },
  {
    title: 'Hansons 18-Week Marathon Plan',
    desc: 'Free calculator with Easy, Tempo, Strength, Speed & Long Run paces.',
    href: '/plans/hanson?lang=en',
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

export default function BestRunningAppsPage() {
  const itemListSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Best Running Apps for Apple Watch by Runner Type',
    itemListElement: APPS.map((app, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: app.name,
      description: app.bestFor,
    })),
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
        name: 'Best Running Apps for Apple Watch',
        item: PAGE_URL,
      },
    ],
  };

  const schemas = [itemListSchema, faqSchema, breadcrumbSchema];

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
            <Link href="/apple-watch-vs-garmin-for-running" className="hover:text-white transition-colors">
              Watch vs Garmin
            </Link>
            <Link href="/tools/vdot/en" className="hover:text-white transition-colors">
              VDOT Calculator
            </Link>
            <Link href="/tools/marathon-pace-splits/en" className="hover:text-white transition-colors">
              Pace Chart
            </Link>
          </nav>
          <AppleBadgeButton label="Download App" placement="best-apps-header" size="sm" />
        </div>
      </header>

      <main>
        {/* Hero */}
        <section className="relative overflow-hidden px-6 pt-16 pb-16 sm:pt-24 sm:pb-20">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(129,114,173,0.22),transparent_55%)]" />
          <div className="relative max-w-4xl mx-auto text-center space-y-6">
            <p className="inline-flex items-center rounded-full border border-[#8172AD]/40 bg-[#8172AD]/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-[#b8abdf]">
              2026 Runner&apos;s Matrix
            </p>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white leading-[1.08]">
              Best Running Apps for Apple&nbsp;Watch: Pick the Right Tool for How You Run.
            </h1>
            <p className="text-lg text-gray-300 leading-relaxed max-w-2xl mx-auto">
              Yes, we build PaceGuru—so we won&apos;t pretend one app is best for every runner. Below is an honest
              breakdown of the top Apple Watch running apps by real training need, from casual jogs and trail maps to
              structured marathon training load.
            </p>
            <div className="flex flex-wrap justify-center items-center gap-4 pt-2">
              <AppleBadgeButton label="Try PaceGuru Free" placement="best-apps-hero" size="lg" />
              <a
                href="#matrix"
                className="inline-flex items-center justify-center rounded-2xl border border-white/15 px-6 py-3.5 text-sm font-semibold text-gray-200 hover:border-[#8172AD] hover:text-white transition-colors"
              >
                Compare All 6 Apps
              </a>
            </div>
          </div>
        </section>

        {/* Quick Verdict Matrix Table */}
        <section id="matrix" className="px-6 py-16 border-t border-white/10 bg-white/[0.015]">
          <div className="max-w-6xl mx-auto">
            <div className="max-w-2xl mb-8 space-y-2">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#9d8fd0]">Quick Verdict</p>
              <h2 className="text-3xl font-bold text-white tracking-tight">
                Apple Watch Running Apps at a Glance
              </h2>
            </div>

            <div className="overflow-x-auto rounded-2xl border border-white/10 bg-[#111]/60">
              <table className="w-full min-w-[680px] text-left border-collapse">
                <thead>
                  <tr className="border-b border-white/10 bg-white/[0.04] text-sm">
                    <th className="py-4 px-5 font-semibold text-gray-300 w-[22%]">App</th>
                    <th className="py-4 px-5 font-semibold text-gray-300 w-[34%]">Best For</th>
                    <th className="py-4 px-5 font-semibold text-gray-300 w-[22%]">Pricing</th>
                    <th className="py-4 px-5 font-semibold text-gray-300 w-[22%]">Account / Privacy</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10 text-sm text-gray-300">
                  {APPS.map((app) => (
                    <tr
                      key={app.name}
                      className={app.highlight ? 'bg-[#8172AD]/10 text-white' : undefined}
                    >
                      <td className="py-4 px-5 font-semibold text-white">
                        {app.name}
                        {app.highlight && (
                          <span className="ml-2 inline-flex rounded-full bg-[#8172AD]/30 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-[#d4caf4]">
                            Our App
                          </span>
                        )}
                      </td>
                      <td className="py-4 px-5">{app.bestFor}</td>
                      <td className="py-4 px-5">{app.pricing}</td>
                      <td className="py-4 px-5">{app.account}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Detailed Breakdown Cards */}
        <section className="px-6 py-20 border-t border-white/10">
          <div className="max-w-6xl mx-auto">
            <div className="max-w-2xl mb-10 space-y-2">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#9d8fd0]">Detailed Breakdown</p>
              <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
                Strengths &amp; Honest Trade-Offs
              </h2>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {APPS.map((app) => (
                <article
                  key={app.name}
                  className={`rounded-2xl border p-7 flex flex-col gap-4 ${
                    app.highlight
                      ? 'border-[#8172AD]/60 bg-[#8172AD]/10'
                      : 'border-white/10 bg-[#111]/60'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <h3 className="text-xl font-bold text-white">{app.name}</h3>
                      <span className="text-xs text-gray-400">{app.pricing}</span>
                    </div>
                    <p className="text-sm font-medium text-[#c5b9ea] mt-1">{app.bestFor}</p>
                  </div>

                  <ul className="space-y-2 text-sm text-gray-300 list-disc pl-5 leading-relaxed">
                    {app.strengths.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>

                  <p className="text-xs text-gray-400 border-t border-white/10 pt-3 mt-auto">
                    <strong className="text-gray-300">Trade-off:</strong> {app.tradeoff}
                  </p>

                  {app.highlight && (
                    <div className="pt-1 flex flex-wrap gap-3 items-center">
                      <AppleBadgeButton label="Download Free on App Store" placement="best-apps-card" size="sm" />
                      <Link
                        href="/training-load-apple-watch"
                        className="text-xs font-semibold text-[#c5b9ea] hover:underline"
                      >
                        See Training Load details →
                      </Link>
                    </div>
                  )}
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="px-6 py-20 border-t border-white/10 bg-white/[0.015]">
          <div className="max-w-4xl mx-auto">
            <div className="mb-10 space-y-2">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#9d8fd0]">FAQ</p>
              <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
                Frequently Asked Questions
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
        <section className="px-6 py-16 border-t border-white/10">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-2xl font-bold text-white mb-6">Related Guides &amp; Free Running Tools</h2>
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
              Want Serious Training Insights Without Leaving Apple&nbsp;Health?
            </h2>
            <p className="text-gray-300 text-lg">
              Try PaceGuru alongside Apple Workout—automatic training load, 8-day recovery curve, heart-rate-adjusted
              VDOT, and WorkoutKit marathon plans.
            </p>
            <div className="pt-3">
              <AppleBadgeButton label="Download PaceGuru Free on App Store" placement="best-apps-footer" size="lg" />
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
            <Link href="/apple-watch-vs-garmin-for-running" className="hover:text-gray-300 transition-colors">
              Apple Watch vs Garmin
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
        placement="best-apps-sticky"
        title="Training load & plans for Apple Watch"
        action="Get PaceGuru"
      />
    </div>
  );
}
