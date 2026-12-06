import fs from "node:fs";
import path from "node:path";
import Image from "next/image";
import Link from "next/link";
import LanguageSwitcher from "../../components/LanguageSwitcher";
import QandA, { getQandAData } from "../../components/QandA";
import PhoneMockup from "../../components/PhoneMockup";
import MobileStickyCTA from "../../components/MobileStickyCTA";
import { notFound } from 'next/navigation';
import { isSupportedLocale } from '../../lib/i18n';
import { SITE_URL } from '../../lib/site';
import { getAppStoreUrl } from '../../lib/app-store';

const SCREENSHOT_DIR = path.join(process.cwd(), 'public', 'images', 'screenshots');

// 构建期检查该语言是否已有这张截图，缺失时回退英文：
// 新语言（如日语）还没补图时不会出现 404 空白手机框，
// 用户把 /public/images/screenshots/<locale>/*.png 补上后重新构建即自动切换。
function screenshotPath(locale, name) {
  const available = fs.existsSync(path.join(SCREENSHOT_DIR, locale, `${name}.png`));
  return `/images/screenshots/${available ? locale : 'en'}/${name}.png`;
}

function AppStoreButton({ size = 'lg', label, locale = 'en', placement = 'home' }) {
  return (
    <a
      href={getAppStoreUrl({ locale, placement })}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center gap-3 bg-white text-black font-bold rounded-2xl hover:bg-gray-100 transition-all shadow-lg hover:shadow-xl active:scale-95 ${size === 'lg' ? 'px-8 py-4 text-base' : 'px-6 py-3 text-sm'}`}
    >
      <svg className={size === 'lg' ? 'w-7 h-7' : 'w-5 h-5'} fill="currentColor" viewBox="0 0 24 24">
        <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
      </svg>
      <span>{label}</span>
    </a>
  );
}

// 三个语言首页构建期预渲染；未知 locale 走 notFound
export function generateStaticParams() {
  return [{ locale: 'en' }, { locale: 'zh' }, { locale: 'ja' }];
}

export async function generateMetadata({ params }) {
  const { locale } = await params;

  const localeData = {
    en: {
      title: "PaceGuru - Your Ultimate Apple Watch Running Companion",
      description: "PaceGuru - Your Apple Watch running companion. Sync, analyze, and improve your running performance.",
      keywords: "Apple Watch running app, running tracker, pace analysis, heart rate zones, training plans, VDOT calculator, marathon training, running performance",
      locale: "en_US"
    },
    zh: {
      title: "PaceGuru - Apple Watch 跑步伴侣",
      description: "PaceGuru - 您的 Apple Watch 跑步伴侣。同步、分析、提升跑步表现。",
      keywords: "Apple Watch 跑步应用, 跑步追踪, 配速分析, 心率区间, 训练计划, VDOT计算器, 马拉松训练, 跑步表现",
      locale: "zh_CN"
    },
    ja: {
      title: "PaceGuru - Apple Watchランニングコンパニオン",
      description: "PaceGuru - あなたのApple Watchランニングコンパニオン。ランニングパフォーマンスを同期・分析・改善。",
      keywords: "Apple Watchランニングアプリ, ランニングトラッカー, ペース分析, 心拍ゾーン, トレーニング計画, VDOT計算機, マラソントレーニング, ランニングパフォーマンス",
      locale: "ja_JP"
    }
  };

  const data = localeData[locale] || localeData.en;
  const baseUrl = SITE_URL;
  const pageUrl = `${baseUrl}/${locale}`;

  return {
    title: data.title,
    description: data.description,
    keywords: data.keywords,
    openGraph: {
      title: data.title,
      description: data.description,
      url: pageUrl,
      siteName: 'PaceGuru',
      images: [
        {
          url: '/ograph.png',
          width: 1200,
          height: 630,
          alt: data.title,
        },
      ],
      locale: data.locale,
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: data.title,
      description: data.description,
      images: ['/ograph.png'],
      creator: '@paceguru',
    },
    alternates: {
      canonical: pageUrl,
      languages: {
        'en': `${baseUrl}/en`,
        'zh-CN': `${baseUrl}/zh`,
        'ja': `${baseUrl}/ja`,
        'x-default': `${baseUrl}/en`,
      },
      types: {
        'application/rss+xml': `${baseUrl}/feed.xml`,
      },
    },
  };
}

export default async function LocalizedHome({ params }) {
  const { locale } = await params;

  if (!isSupportedLocale(locale)) {
    notFound();
  }

  const texts = {
    en: {
      title: "PaceGuru",
      heroTagline: "Train Smarter.\nRun Faster.",
      heroSubtitle: "Your all-in-one running companion for Apple Watch. Effortlessly sync, analyze, and crush your running goals.",
      heroBadge: "Apple Watch & iPhone",
      downloadApp: "Download on App Store",
      freeLabel: "Free to Download",
      statsDownloadsValue: "10K+",
      statsDownloads: "Active Runners",
      statsPlansValue: "5+",
      statsPlans: "Training Plans",
      showcaseTitle: "Everything You Need to Level Up",
      showcase: [
        {
          tag: "Sync Charts",
          title: "See how your heart\nresponds to every mile",
          desc: "Pace and heart rate, perfectly synced on one timeline. Drag two cursors to spot the exact moment your effort spiked.",
        },
        {
          tag: "Run Insights",
          title: "See what changed\nin every run",
          desc: "PaceGuru highlights signals worth a closer look—like heart-rate drift—alongside your pace and training notes, so your next run starts with more context.",
        },
        {
          tag: "Pro Plans",
          title: "Carry a pro marathon\nplan on your wrist",
          desc: "Hansons and Daniels' plans, 18 weeks of structured training synced straight to your Apple Watch.",
        },
      ],
      keyFeatures: "All Features",
      keyFeaturesSubtitle: "Everything you need to become a better runner",
      testimonialsTitle: "Loved by Runners",
      testimonials: [
        {
          name: "Sarah K.",
          tag: "Marathon Runner · 3:42 PR",
          text: "PaceGuru completely changed how I train. The Apple Watch sync is flawless and the training plans actually work.",
        },
        {
          name: "Marcus L.",
          tag: "Half Marathon · 1:48 PR",
          text: "I've tried every running app. PaceGuru is the only one that gives me real actionable data from my Watch.",
        },
        {
          name: "Yuki T.",
          tag: "5K Runner · 22:30 PR",
          text: "The AI analysis after each run is incredibly motivating. I love seeing exactly where I can improve.",
        },
      ],
      getStarted: "Start Your Best Run Today",
      getStartedSubtitle: "Join thousands of runners already training smarter with PaceGuru.",
      contact: "Contact:",
      termsOfService: "Terms of Service",
      privacyPolicy: "Privacy Policy",
      blog: "Blog",
      about: "About",
      navTools: "Tools",
      freeToolsBadge: "Free Web Tools",
      freeToolsTitle: "Free Running Calculators & Plans",
      freeToolsSubtitle: "Instant, no-login tools powered by the same training math inside PaceGuru.",
      freeToolsCta: "Open Tool",
      freeTools: [
        {
          key: "hr",
          title: "Heart Rate Zone Calculator",
          tag: "Karvonen · 5 Zones",
          description: "Calculate 5 training zones from Max HR and Resting HR using the Karvonen heart rate reserve method.",
          href: `/tools/heart-rate-zones/${locale}`,
          external: false,
        },
        {
          key: "pace",
          title: "Marathon Pace Split Table",
          tag: "5K – Marathon · Print",
          description: "Build even or negative-split pacing charts for 5K, 10K, Half, and Full Marathon with printable pace bands.",
          href: `/tools/marathon-pace-splits/${locale}`,
          external: false,
        },
        {
          key: "vdot",
          title: "VDOT Running Calculator",
          tag: "Jack Daniels VDOT",
          description: "Estimate your VDOT fitness score, equivalent race times, and E/M/T/I/R training paces.",
          href: "https://vdot.paceguru.app/en",
          external: true,
        },
        {
          key: "hanson",
          title: "Hansons Marathon Plan",
          tag: "18-Week Schedule",
          description: "Explore the classic 18-week Hansons Marathon Method training schedule and mileage progression.",
          href: "/plans/hanson?lang=en",
          external: true,
        },
      ],
      features: {
        sync: { title: "Apple Watch Sync", description: "Instantly import and analyze your running data from your Apple Watch." },
        tracking: { title: "Run Tracking", description: "Monitor weekly, monthly, and 30-day progress with detailed stats and intuitive charts." },
        insights: { title: "Performance Insights", description: "Visualize distance, pace, heart rate, and calories burned to spot trends." },
        training: { title: "Training Plans", description: "Create custom heart rate and pace zones. Sync tailored plans to your Apple Watch." },
        plan: { title: "Plan, Run, Review", description: "Set goals, track every run, and review your progress to keep improving." },
        analytics: { title: "Smart Analytics", description: "Get the insights you need to run smarter — whether it's your first 5K or a marathon PR." },
        tools: { title: "Running Tools", description: "Pace calculator, VDOT calculator, and other essential running tools." },
        shoes: { title: "Shoe Tracking", description: "Track your running shoes mileage and usage history across every run." },
        ai: { title: "AI Feedback", description: "Get AI-powered analysis and feedback on every run to improve performance." },
      }
    },
    zh: {
      title: "PaceGuru",
      heroTagline: "把每一跑，\n跑得更明白。",
      heroSubtitle: "PaceGuru 帮你把 Apple Watch 里的跑步数据，变成下一次训练该怎么跑的答案。",
      heroBadge: "Apple Watch · iPhone",
      downloadApp: "在 App Store 下载",
      freeLabel: "免费下载",
      statsDownloadsValue: "10K+",
      statsDownloads: "正在使用的跑者",
      statsPlansValue: "5+",
      statsPlans: "训练计划",
      showcaseTitle: "跑得更久，也跑得更懂",
      showcase: [
        {
          tag: "配速 × 心率",
          title: "快慢怎么变，\n心率一眼看懂",
          desc: "把配速和心率放到同一条时间线上。拖动两个游标，就能找出强度上来的那一段。",
        },
        {
          tag: "跑步洞察",
          title: "看见这一跑，\n真正的变化",
          desc: "详情页会标出值得留意的信号，例如配速稳定时的心率飘高；结合曲线和训练日志，下一次该怎么跑会更清楚。",
        },
        {
          tag: "训练计划",
          title: "训练计划，\n抬腕就能开跑",
          desc: "Hansons、Daniels' 经典计划，18 周训练安排同步到 Apple Watch，照着做就行。",
        },
      ],
      keyFeatures: "全部功能",
      keyFeaturesSubtitle: "跑得更好，真正用得上的工具",
      testimonialsTitle: "跑者真实评价",
      testimonials: [
        {
          name: "Sarah K.",
          tag: "马拉松跑者 · 3:42 个人最好",
          text: "同步很顺，计划也好跟。PaceGuru 让我终于能把训练坚持下来。",
        },
        {
          name: "Marcus L.",
          tag: "半程马拉松 · 1:48 个人最好",
          text: "试过不少跑步 App，PaceGuru 的数据不只好看，还能告诉我下一步怎么练。",
        },
        {
          name: "Yuki T.",
          tag: "5K 跑者 · 22:30 个人最好",
          text: "每次跑完看看 AI 分析，就知道今天练到了什么、下次该注意什么。",
        },
      ],
      getStarted: "下一次跑步，跑得更有数",
      getStartedSubtitle: "用 PaceGuru，把训练安排得更清楚一点。",
      contact: "联系我们：",
      termsOfService: "服务条款",
      privacyPolicy: "隐私政策",
      blog: "博客",
      about: "关于",
      navTools: "免费工具",
      freeToolsBadge: "免费网页工具",
      freeToolsTitle: "免费跑步工具箱",
      freeToolsSubtitle: "打开即用、无需登录，与 PaceGuru App 同源的科学训练算法。",
      freeToolsCta: "立即使用",
      freeTools: [
        {
          key: "hr",
          title: "心率区间计算器",
          tag: "储备心率 · 5 区间",
          description: "基于最大心率与静息心率，按 Karvonen 储备心率法计算 5 大训练区间，与 PaceGuru 算法一致。",
          href: `/tools/heart-rate-zones/${locale}`,
          external: false,
        },
        {
          key: "pace",
          title: "马拉松配速分段表",
          tag: "5K–全马 · 可打印",
          description: "输入目标完赛时间，一键生成 5K/10K/半马/全马匀速或负分段每公里配速表，支持打印手环。",
          href: `/tools/marathon-pace-splits/${locale}`,
          external: false,
        },
        {
          key: "vdot",
          title: "VDOT 跑力计算器",
          tag: "丹尼尔斯 VDOT",
          description: "基于丹尼尔斯跑步方程式，测算你的 VDOT 跑力值、等效完赛成绩与 E/M/T/I/R 训练配速。",
          href: "https://vdot.paceguru.app/",
          external: true,
        },
        {
          key: "hanson",
          title: "汉森马拉松计划",
          tag: "18 周训练课表",
          description: "在线查看经典的 18 周汉森马拉松训练法完整课表，掌握累积疲劳训练节奏。",
          href: "/plans/hanson?lang=zh",
          external: true,
        },
      ],
      features: {
        sync: { title: "Apple Watch 同步", description: "跑完汇总 Apple Watch 数据，打开就能看。" },
        tracking: { title: "跑步追踪", description: "把周、月训练量、配速和趋势放在一起，进步看得见。" },
        insights: { title: "跑步数据", description: "距离、配速、心率和热量放在一张图里，不必来回找数据。" },
        training: { title: "训练计划", description: "按自己的配速和心率区间安排训练，并同步到 Apple Watch。" },
        plan: { title: "计划、开跑、复盘", description: "给下一次训练定个目标；跑完回看，再慢慢跑出改变。" },
        analytics: { title: "训练分析", description: "不管目标是跑完第一个 5K，还是刷新马拉松 PB，都能找到训练方向。" },
        tools: { title: "跑步工具", description: "配速、VDOT 等常用计算工具，跑前跑后随手查。" },
        shoes: { title: "跑鞋记录", description: "每双鞋跑了多少、用了多久，心里有数。" },
        ai: { title: "AI 跑后反馈", description: "跑后给你一份有重点的反馈，不只报数据。" },
      }
    },
    ja: {
      title: "PaceGuru",
      heroTagline: "スマートに鍛え、\n速く走ろう。",
      heroSubtitle: "Apple Watchのオールインワンランニングコンパニオン。簡単に同期・分析してランニング目標を達成。",
      heroBadge: "Apple Watch & iPhone対応",
      downloadApp: "App Storeでダウンロード",
      freeLabel: "無料でダウンロード",
      statsDownloadsValue: "10K+",
      statsDownloads: "アクティブランナー",
      statsPlansValue: "5+",
      statsPlans: "トレーニングプラン",
      showcaseTitle: "レベルアップに必要なすべて",
      showcase: [
        {
          tag: "連動チャート",
          title: "加速のたびに、\n心臓の応えを見る",
          desc: "ペースと心拍数を1つのタイムラインで完全同期。2本のカーソルで強度が跳ね上がった瞬間を正確に捉える。",
        },
        {
          tag: "ランニングインサイト",
          title: "一回のランで起きた\n変化が見えてくる",
          desc: "ペースが安定しているのに心拍が上がる、といった見逃したくない変化をハイライト。グラフとトレーニングログを見ながら振り返れます。",
        },
        {
          tag: "プロのプラン",
          title: "プロのマラソン計画を\n手首に",
          desc: "Hansons と Daniels' のメソッド。18週間の構造化されたトレーニングを Apple Watch に自動同期。",
        },
      ],
      keyFeatures: "全機能",
      keyFeaturesSubtitle: "より良いランナーになるために必要なすべて",
      testimonialsTitle: "ランナーの声",
      testimonials: [
        {
          name: "Sarah K.",
          tag: "マラソンランナー · 3:42 自己ベスト",
          text: "PaceGuruはトレーニング方法を一変させました。Apple Watch同期は完璧で、プランが実際に機能します。",
        },
        {
          name: "Marcus L.",
          tag: "ハーフマラソン · 1:48 自己ベスト",
          text: "あらゆるランニングアプリを試しましたが、PaceGuruだけが本当に実行可能なデータを提供してくれます。",
        },
        {
          name: "Yuki T.",
          tag: "5Kランナー · 22:30 自己ベスト",
          text: "ランごとのAI分析がとてもモチベーションになります。どこを改善できるか明確にわかります。",
        },
      ],
      getStarted: "今日から最高のランを始めよう",
      getStartedSubtitle: "すでに何千人ものランナーがPaceGuruでスマートにトレーニングしています。",
      contact: "お問い合わせ：",
      termsOfService: "利用規約",
      privacyPolicy: "プライバシーポリシー",
      blog: "ブログ",
      about: "About",
      navTools: "ツール",
      freeToolsBadge: "無料Webツール",
      freeToolsTitle: "無料のランニング計算ツール",
      freeToolsSubtitle: "ログイン不要ですぐ使える、PaceGuruアプリと同じ理論ベースのトレーニングツール。",
      freeToolsCta: "使ってみる",
      freeTools: [
        {
          key: "hr",
          title: "心拍数ゾーン計算機",
          tag: "カルボーネン · 5ゾーン",
          description: "最大心拍数と安静時心拍数から、カルボーネン法で5段階のトレーニング心拍ゾーンを算出。",
          href: `/tools/heart-rate-zones/${locale}`,
          external: false,
        },
        {
          key: "pace",
          title: "マラソンペース表",
          tag: "5K〜フル · 印刷対応",
          description: "目標タイムから5K・10K・ハーフ・フルのイーブン／ネガティブスプリット表を作成・印刷。",
          href: `/tools/marathon-pace-splits/${locale}`,
          external: false,
        },
        {
          key: "vdot",
          title: "VDOT 計算機",
          tag: "ダニエルズ VDOT",
          description: "ジャック・ダニエルズ理論でVDOT値・予想レースタイム・E/M/T/I/Rトレーニングペースを算出。",
          href: "https://vdot.paceguru.app/ja",
          external: true,
        },
        {
          key: "hanson",
          title: "ハンソン・マラソン計画",
          tag: "18週間プラン",
          description: "定番の18週間ハンソン・マラソンメソッドのトレーニングスケジュールを確認できます。",
          href: "/plans/hanson?lang=en",
          external: true,
        },
      ],
      features: {
        sync: { title: "Apple Watch同期", description: "Apple Watchのランニングデータを即座にインポートして分析。" },
        tracking: { title: "ラン追跡", description: "詳細な統計と直感的なチャートで週次・月次の進捗を監視。" },
        insights: { title: "パフォーマンス洞察", description: "距離・ペース・心拍数・消費カロリーを可視化。" },
        training: { title: "トレーニングプラン", description: "カスタム心拍ゾーンを作成し、Apple Watchに直接同期。" },
        plan: { title: "計画、ラン、レビュー", description: "目標設定・追跡・レビューで継続的に改善。" },
        analytics: { title: "スマート分析", description: "初めての5KでもマラソンPRでも、必要な洞察を取得。" },
        tools: { title: "ランニングツール", description: "ペース計算機・VDOT計算機などのツールを提供。" },
        shoes: { title: "シューズ記録", description: "ランニングシューズの走行距離と使用履歴を追跡。" },
        ai: { title: "AIフィードバック", description: "毎回のランニングにAIが個別フィードバックを提供。" },
      }
    }
  };

  const t = texts[locale] || texts.en;

  const schemaData = {
    en: {
      name: "PaceGuru",
      description: "PaceGuru - Your Apple Watch running companion. Sync, analyze, and improve your running performance.",
      applicationCategory: "HealthApplication",
      operatingSystem: "iOS, watchOS",
      offers: { price: "0", priceCurrency: "USD" },
    },
    zh: {
      name: "PaceGuru",
      description: "PaceGuru - 您的 Apple Watch 跑步伴侣。同步、分析、提升跑步表现。",
      applicationCategory: "HealthApplication",
      operatingSystem: "iOS, watchOS",
      offers: { price: "0", priceCurrency: "CNY" },
    },
    ja: {
      name: "PaceGuru",
      description: "PaceGuru - あなたのApple Watchランニングコンパニオン。ランニングパフォーマンスを同期・分析・改善。",
      applicationCategory: "HealthApplication",
      operatingSystem: "iOS, watchOS",
      offers: { price: "0", priceCurrency: "JPY" },
    }
  };

  const appData = schemaData[locale] || schemaData.en;
  const baseUrl = SITE_URL;
  const pageUrl = locale === 'en' ? baseUrl : `${baseUrl}/${locale}`;

  const softwareSchema = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: appData.name,
    description: appData.description,
    applicationCategory: appData.applicationCategory,
    operatingSystem: appData.operatingSystem,
    offers: { '@type': 'Offer', price: appData.offers.price, priceCurrency: appData.offers.priceCurrency },
    url: getAppStoreUrl({ locale, placement: 'schema' }),
    inLanguage: locale === 'zh' ? 'zh-CN' : locale,
    author: { '@type': 'Organization', name: 'PaceGuru Team', url: baseUrl },
    publisher: { '@type': 'Organization', name: 'PaceGuru', url: baseUrl },
    featureList: ['Apple Watch sync', 'Running data analysis', 'Heart rate zones', 'Training plans', 'VDOT calculator', 'Pace calculator', 'Shoe tracking', 'AI running analysis']
  };

  const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'PaceGuru',
    url: baseUrl,
    logo: `${baseUrl}/pageguru.png`,
    description: appData.description,
    contactPoint: { '@type': 'ContactPoint', email: 'hamainter@gmail.com', contactType: 'customer service' },
    sameAs: ['https://apps.apple.com/us/app/paceguru/id6468926049']
  };

  const webSiteSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: appData.name,
    url: baseUrl,
    description: appData.description,
    inLanguage: locale === 'zh' ? 'zh-CN' : locale,
  };

  // FAQPage：与页面下方 Q&A 区块使用同一份文案，避免结构化数据和可见内容不一致。
  const qa = getQandAData(locale);
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    inLanguage: locale === 'zh' ? 'zh-CN' : locale,
    mainEntity: qa.features.map((item) => ({
      '@type': 'Question',
      name: item.title,
      acceptedAnswer: {
        '@type': 'Answer',
        text: [item.description, ...item.points].join(' '),
      },
    })),
  };

  const featureIcons = [
    // sync - watch
    <svg key="sync" className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M4 12a8 8 0 0 1 7.843-8L11 3.5l1.5-1.5 3 3-3 3L11 6.5l.843.5a6 6 0 1 1-5.685 4.5H4z"/></svg>,
    // tracking - chart
    <svg key="tracking" className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M3 13h8V3H3v10zm0 8h8v-6H3v6zm10 0h8V11h-8v10zm0-18v6h8V3h-8z"/></svg>,
    // insights - eye
    <svg key="insights" className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z"/></svg>,
    // training - star
    <svg key="training" className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>,
    // plan - target
    <svg key="plan" className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm0-14c-3.31 0-6 2.69-6 6s2.69 6 6 6 6-2.69 6-6-2.69-6-6-6zm0 10c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4zm0-6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z"/></svg>,
    // analytics - globe
    <svg key="analytics" className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.94-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/></svg>,
    // tools - settings
    <svg key="tools" className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M19.14,12.94c0.04-0.3,0.06-0.61,0.06-0.94c0-0.32-0.02-0.64-0.07-0.94l2.03-1.58c0.18-0.14,0.23-0.41,0.12-0.61l-1.92-3.32c-0.12-0.22-0.37-0.29-0.59-0.22l-2.39,0.96c-0.5-0.38-1.03-0.7-1.62-0.94L14.4,2.81c-0.04-0.24-0.24-0.41-0.48-0.41h-3.84c-0.24,0-0.43,0.17-0.47,0.41L9.25,5.35C8.66,5.59,8.12,5.92,7.63,6.29L5.24,5.33c-0.22-0.08-0.47,0-0.59,0.22L2.74,8.87C2.62,9.08,2.66,9.34,2.86,9.48l2.03,1.58C4.84,11.36,4.82,11.69,4.82,12s0.02,0.64,0.07,0.94l-2.03,1.58c-0.18,0.14-0.23,0.41-0.12,0.61l1.92,3.32c0.12,0.22,0.37,0.29,0.59,0.22l2.39-0.96c0.5,0.38,1.03,0.7,1.62,0.94l0.36,2.54c0.05,0.24,0.24,0.41,0.48,0.41h3.84c0.24,0,0.44-0.17,0.47-0.41l0.36-2.54c0.59-0.24,1.13-0.56,1.62-0.94l2.39,0.96c0.22,0.08,0.47,0,0.59-0.22l1.92-3.32c0.12-0.22,0.07-0.47-0.12-0.61L19.14,12.94z M12,15.6c-1.98,0-3.6-1.62-3.6-3.6s1.62-3.6,3.6-3.6s3.6,1.62,3.6,3.6S13.98,15.6,12,15.6z"/></svg>,
    // shoes - edit/shoe
    <svg key="shoes" className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.39-.39-1.02-.39-1.41 0l-1.84 1.83 3.75 3.75 1.84-1.83zM3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25z"/></svg>,
    // ai - check/sparkle
    <svg key="ai" className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-7 14l-5-5 1.41-1.41L12 14.17l7.59-7.59L21 8l-9 9z"/></svg>,
  ];

  const featureKeys = ['sync', 'tracking', 'insights', 'training', 'plan', 'analytics', 'tools', 'shoes', 'ai'];

  const freeToolIcons = {
    hr: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
      </svg>
    ),
    pace: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M15 1H9v2h6V1zm-4 13h2V8h-2v6zm8.03-6.61l1.42-1.42c-.43-.51-.9-.99-1.41-1.41l-1.42 1.42A8.962 8.962 0 0012 4c-4.97 0-9 4.03-9 9s4.02 9 9 9a8.994 8.994 0 007.03-14.61zM12 20c-3.87 0-7-3.13-7-7s3.13-7 7-7 7 3.13 7 7-3.13 7-7 7z" />
      </svg>
    ),
    vdot: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zM9 17H7v-7h2v7zm4 0h-2V7h2v10zm4 0h-2v-4h2v4z" />
      </svg>
    ),
    hanson: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M19 4h-1V2h-2v2H8V2H6v2H5c-1.11 0-1.99.9-1.99 2L3 20a2 2 0 002 2h14c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 16H5V10h14v10zm0-12H5V6h14v2z" />
      </svg>
    ),
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white">
      {/* Structured Data */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareSchema, null, 2) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema, null, 2) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webSiteSchema, null, 2) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema, null, 2) }} />

      {/* Navigation */}
      <nav className="absolute top-0 right-0 p-6 z-10">
        <div className="flex gap-6 items-center">
          <a href="#free-tools" className="text-gray-400 hover:text-white font-medium transition-colors text-sm">
            {t.navTools}
          </a>
          <Link href={`/blog/${locale}`} className="text-gray-400 hover:text-white font-medium transition-colors text-sm">
            {t.blog}
          </Link>
          <Link href={`/about/${locale}`} className="text-gray-400 hover:text-white font-medium transition-colors text-sm">
            {t.about}
          </Link>
          <LanguageSwitcher />
        </div>
      </nav>

      <main>
        {/* ── HERO ── */}
        <section className="relative min-h-screen flex items-center overflow-hidden">
          {/* Purple glow */}
          <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[600px] h-[600px] bg-[#8172AD]/20 rounded-full blur-[120px] pointer-events-none" />
          <div className="absolute top-1/3 right-1/4 w-[400px] h-[400px] bg-indigo-600/10 rounded-full blur-[100px] pointer-events-none" />

          <div className="relative max-w-6xl mx-auto px-6 pt-24 pb-16 w-full">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
              {/* Left */}
              <div>
                <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-1.5 mb-8 text-sm text-gray-300">
                  <Image src="/pageguru.png" alt="PaceGuru" width={18} height={18} className="rounded-md" />
                  {t.heroBadge}
                </div>

                <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black text-white leading-[1.05] tracking-tight mb-6 whitespace-pre-line font-[family-name:var(--font-geist-sans)]">
                  {t.heroTagline}
                </h1>

                <p className="text-lg sm:text-xl text-gray-400 mb-10 leading-relaxed max-w-lg">
                  {t.heroSubtitle}
                </p>

                <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
                  <AppStoreButton size="lg" label={t.downloadApp} locale={locale} placement="hero" />
                  <span className="text-gray-500 text-sm">{t.freeLabel}</span>
                </div>
              </div>

              {/* Right – phone mockup */}
              <div className="flex justify-center lg:justify-end">
                <PhoneMockup
                  src={screenshotPath(locale, 'home')}
                  alt={t.heroTagline}
                  label={t.heroBadge}
                  priority
                  watchSrc={screenshotPath(locale, 'home-watch')}
                  watchAlt={t.heroBadge}
                  watchLabel={t.heroBadge}
                />
              </div>
            </div>
          </div>
        </section>

        {/* ── STATS BANNER ── */}
        <section className="border-y border-white/10 bg-white/5">
          <div className="max-w-2xl mx-auto px-6 py-10 grid grid-cols-2 gap-8 text-center">
            <div>
              <div className="text-3xl sm:text-4xl font-black text-white mb-1">{t.statsDownloadsValue}</div>
              <div className="text-sm text-gray-400">{t.statsDownloads}</div>
            </div>
            <div>
              <div className="text-3xl sm:text-4xl font-black text-white mb-1">{t.statsPlansValue}</div>
              <div className="text-sm text-gray-400">{t.statsPlans}</div>
            </div>
          </div>
        </section>

        {/* ── FEATURE SHOWCASE ── */}
        <section className="py-24 px-6">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl sm:text-4xl font-black text-white text-center mb-20">
              {t.showcaseTitle}
            </h2>

            <div className="space-y-28">
              {(() => {
                // showcase 三项顺序固定：Sync Charts / Run Insights / Pro Plans
                const shotKeys = ['sync', 'analytics', 'training'];
                // 只有 Pro Plans（training）旁边叠加 Apple Watch
                return t.showcase.map((item, i) => {
                  return (
                  <div
                    key={i}
                    className={`grid lg:grid-cols-2 gap-12 lg:gap-20 items-center ${i % 2 === 1 ? 'lg:grid-flow-dense' : ''}`}
                  >
                    {/* Text */}
                    <div className={i % 2 === 1 ? 'lg:col-start-2' : ''}>
                      <div className="inline-block bg-[#8172AD]/20 text-[#8172AD] border border-[#8172AD]/30 rounded-full px-3 py-1 text-xs font-semibold mb-6 uppercase tracking-wider">
                        {item.tag}
                      </div>
                      <h3 className="text-3xl sm:text-4xl font-black text-white leading-tight mb-6 whitespace-pre-line">
                        {item.title}
                      </h3>
                      <p className="text-gray-400 text-lg leading-relaxed">
                        {item.desc}
                      </p>
                    </div>

                    {/* Mockup */}
                    <div className={`flex justify-center ${i % 2 === 1 ? 'lg:col-start-1 lg:row-start-1' : ''}`}>
                      <PhoneMockup
                        src={screenshotPath(locale, shotKeys[i])}
                        alt={`${item.title}`}
                        label={item.tag}
                        watchSrc={shotKeys[i] === 'training' ? screenshotPath(locale, 'training-watch') : undefined}
                        watchAlt={`${item.title} – Apple Watch`}
                        watchLabel={item.tag}
                      />
                    </div>
                  </div>
                  );
                });
              })()}
            </div>
          </div>
        </section>

        {/* ── FEATURES GRID ── */}
        <section className="py-20 px-6 bg-white/5">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-14">
              <h2 className="text-3xl sm:text-4xl font-black text-white mb-3">{t.keyFeatures}</h2>
              <p className="text-gray-400 text-lg">{t.keyFeaturesSubtitle}</p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {featureKeys.map((key, i) => {
                const cardBody = (
                  <>
                    <div className="w-10 h-10 bg-[#8172AD]/20 rounded-xl flex items-center justify-center mb-4 text-[#8172AD] group-hover:bg-[#8172AD]/30 transition-colors">
                      {featureIcons[i]}
                    </div>
                    <h3 className="font-bold text-white mb-2">{t.features[key].title}</h3>
                    <p className="text-gray-400 text-sm leading-relaxed">{t.features[key].description}</p>
                    {key === 'tools' && (
                      <span className="text-[#8172AD] text-xs font-semibold mt-3 inline-block">
                        {t.freeToolsCta} →
                      </span>
                    )}
                  </>
                );
                if (key === 'tools') {
                  return (
                    <a
                      key={key}
                      href="#free-tools"
                      className="block bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-[#8172AD]/50 hover:bg-[#8172AD]/5 transition-all group"
                    >
                      {cardBody}
                    </a>
                  );
                }
                return (
                  <div key={key} className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-[#8172AD]/50 hover:bg-[#8172AD]/5 transition-all group">
                    {cardBody}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ── FREE RUNNING TOOLS ── */}
        <section id="free-tools" className="py-20 px-6 border-b border-white/10 scroll-mt-16">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-12">
              <div className="inline-block bg-[#8172AD]/20 text-[#8172AD] border border-[#8172AD]/30 rounded-full px-3 py-1 text-xs font-semibold mb-4 uppercase tracking-wider">
                {t.freeToolsBadge}
              </div>
              <h2 className="text-3xl sm:text-4xl font-black text-white mb-3">{t.freeToolsTitle}</h2>
              <p className="text-gray-400 text-lg max-w-2xl mx-auto">{t.freeToolsSubtitle}</p>
            </div>

            <div className="grid sm:grid-cols-2 gap-5">
              {t.freeTools.map((tool) => {
                const cardClassName = "bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-[#8172AD]/60 hover:bg-[#8172AD]/10 transition-all group flex flex-col justify-between";
                const cardContent = (
                  <>
                    <div>
                      <div className="flex items-center justify-between gap-3 mb-4">
                        <div className="w-10 h-10 bg-[#8172AD]/20 rounded-xl flex items-center justify-center text-[#8172AD] group-hover:bg-[#8172AD]/30 transition-colors">
                          {freeToolIcons[tool.key]}
                        </div>
                        <span className="text-xs font-medium text-[#b9addc] bg-[#8172AD]/15 border border-[#8172AD]/30 rounded-full px-3 py-1">
                          {tool.tag}
                        </span>
                      </div>
                      <h3 className="font-bold text-lg text-white mb-2 group-hover:text-[#d8cff5] transition-colors">
                        {tool.title}
                      </h3>
                      <p className="text-gray-400 text-sm leading-relaxed">
                        {tool.description}
                      </p>
                    </div>
                    <div className="mt-5 text-[#8172AD] group-hover:text-purple-300 text-sm font-semibold transition-colors">
                      {t.freeToolsCta} →
                    </div>
                  </>
                );

                return tool.external ? (
                  <a key={tool.key} href={tool.href} className={cardClassName}>
                    {cardContent}
                  </a>
                ) : (
                  <Link key={tool.key} href={tool.href} className={cardClassName}>
                    {cardContent}
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        {/* ── TESTIMONIALS ── */}
        <section className="py-20 px-6">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-3xl sm:text-4xl font-black text-white text-center mb-14">{t.testimonialsTitle}</h2>
            <div className="grid sm:grid-cols-3 gap-6">
              {t.testimonials.map((review, i) => (
                <div key={i} className="bg-white/5 border border-white/10 rounded-2xl p-6">
                  <div className="flex gap-0.5 mb-4">
                    {[...Array(5)].map((_, j) => (
                      <svg key={j} className="w-4 h-4 text-[#8172AD]" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                      </svg>
                    ))}
                  </div>
                  <p className="text-gray-300 text-sm leading-relaxed mb-5">&ldquo;{review.text}&rdquo;</p>
                  <div>
                    <div className="font-semibold text-white text-sm">{review.name}</div>
                    <div className="text-[#8172AD] text-xs mt-0.5">{review.tag}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Q&A ── */}
        <div className="bg-white/5">
          <QandA locale={locale} />
        </div>

        {/* ── CLASSIC BOOKS ── */}
        {(locale === 'zh' || locale === 'en') && (
          <section className="py-16 px-6">
            <div className="max-w-5xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-black text-white mb-3">
                  {locale === 'en' ? 'Classic Books' : '经典书籍'}
                </h2>
                <p className="text-gray-400">
                  {locale === 'en' ? 'Professional book recommendations to improve your running performance' : '提升跑步表现的专业书籍推荐'}
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-white/5 border border-white/10 p-6 rounded-2xl">
                  <div className="flex gap-6">
                    <div className="w-28 h-40 flex-shrink-0">
                      <Image
                        src={`/images/books/hanson${locale === 'en' ? '_en' : ''}.jpg`}
                        alt={locale === 'en' ? 'Hansons Marathon Method' : '汉森马拉松训练法'}
                        width={112} height={160}
                        className="w-full h-full object-cover rounded-lg"
                      />
                    </div>
                    <div className="flex-1 flex flex-col">
                      <h3 className="font-bold text-white mb-2">
                        {locale === 'en' ? 'Hansons Marathon Method' : '汉森马拉松训练法'}
                      </h3>
                      <p className="text-gray-400 text-sm leading-relaxed flex-1">
                        {locale === 'en'
                          ? 'A scientifically-based marathon training system for runners of all levels.'
                          : '基于科学原理的马拉松训练系统，专为不同水平跑者设计。'}
                      </p>
                      <div className="flex gap-4 mt-4">
                        <a href={`/plans/hanson?lang=${locale}`} className="text-[#8172AD] hover:text-purple-400 text-sm transition-colors">
                          {locale === 'en' ? 'View Plan →' : '查看计划 →'}
                        </a>
                        <a href={locale === 'en' ? 'https://book.douban.com/subject/11416098/' : 'https://book.douban.com/subject/26852290/'} target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-gray-300 text-sm transition-colors">
                          {locale === 'en' ? 'Details →' : '详情 →'}
                        </a>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-white/5 border border-white/10 p-6 rounded-2xl">
                  <div className="flex gap-6">
                    <div className="w-28 h-40 flex-shrink-0">
                      <Image
                        src={`/images/books/daniels${locale === 'en' ? '_en' : ''}.jpg`}
                        alt={locale === 'en' ? "Daniels' Running Formula" : '丹尼尔斯经典跑步训练法'}
                        width={112} height={160}
                        className="w-full h-full object-cover rounded-lg"
                      />
                    </div>
                    <div className="flex-1 flex flex-col">
                      <h3 className="font-bold text-white mb-2">
                        {locale === 'en' ? "Daniels' Running Formula" : '丹尼尔斯经典跑步训练法'}
                      </h3>
                      <p className="text-gray-400 text-sm leading-relaxed flex-1">
                        {locale === 'en'
                          ? 'The classic work by Jack Daniels, detailing the VDOT training system.'
                          : '杰克·丹尼尔斯经典著作，详述 VDOT 训练体系与科学配速指导。'}
                      </p>
                      <div className="mt-4">
                        <a href={locale === 'en' ? 'https://book.douban.com/subject/35531345/' : 'https://book.douban.com/subject/25967933/'} target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-gray-300 text-sm transition-colors">
                          {locale === 'en' ? 'Details →' : '详情 →'}
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* ── CTA ── */}
        <section className="py-24 px-6 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-[#8172AD]/30 via-indigo-900/20 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] to-transparent" />
          <div className="relative max-w-2xl mx-auto text-center">
            <h2 className="text-4xl sm:text-5xl font-black text-white mb-5 leading-tight">
              {t.getStarted}
            </h2>
            <p className="text-gray-400 text-lg mb-10">
              {t.getStartedSubtitle}
            </p>
            <AppStoreButton size="lg" label={t.downloadApp} locale={locale} placement="landing-footer" />
          </div>
        </section>

        {/* ── FOOTER ── */}
        <footer className="border-t border-white/10 py-8 px-6">
          <div className="max-w-5xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500">
            <div>
              {t.contact}{' '}
              <a href="mailto:hamainter@gmail.com" className="text-[#8172AD] hover:text-purple-400 transition-colors">
                hamainter@gmail.com
              </a>
            </div>
            <div className="flex flex-wrap justify-center gap-6">
              <a href={locale === 'zh' ? 'https://vdot.paceguru.app/' : `https://vdot.paceguru.app/${locale}`} className="hover:text-gray-300 transition-colors">
                {locale === 'zh' ? 'VDOT 计算器' : locale === 'ja' ? 'VDOT計算機' : 'VDOT Calculator'}
              </a>
              <Link href={`/tools/heart-rate-zones/${locale}`} className="hover:text-gray-300 transition-colors">
                {locale === 'zh' ? '心率区间计算器' : locale === 'ja' ? '心拍数ゾーン計算機' : 'HR Zone Calculator'}
              </Link>
              <Link href={`/tools/marathon-pace-splits/${locale}`} className="hover:text-gray-300 transition-colors">
                {locale === 'zh' ? '马拉松配速表' : locale === 'ja' ? 'マラソンペース表' : 'Marathon Pace Chart'}
              </Link>
              <a href={`/plans/hanson?lang=${locale === 'zh' ? 'zh' : 'en'}`} className="hover:text-gray-300 transition-colors">
                {locale === 'zh' ? '汉森马拉松计划' : locale === 'ja' ? 'ハンソン・マラソン計画' : 'Hansons Marathon Plan'}
              </a>
              <a href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/" target="_blank" rel="noopener noreferrer" className="hover:text-gray-300 transition-colors">
                {t.termsOfService}
              </a>
              <a href="https://www.laihjx.com/paceguru-privacy" target="_blank" rel="noopener noreferrer" className="hover:text-gray-300 transition-colors">
                {t.privacyPolicy}
              </a>
            </div>
          </div>
        </footer>
      </main>

      {/* 移动端滚动后出现的下载条 */}
      <MobileStickyCTA locale={locale} />
    </div>
  );
}
