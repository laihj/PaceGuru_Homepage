'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { ConfigProvider } from 'antd';
import zhCN from 'antd/locale/zh_CN';
import enUS from 'antd/locale/en_US';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import DataTable from './components/DataTable';
// Simple language switcher for Hanson plan page
import { useSearchParams, usePathname, useRouter } from 'next/navigation';
import Link from 'next/link';
import { getAppStoreUrl } from '../../../lib/app-store';

const texts = {
  zh: {
    title: "汉森马拉松配速计算器",
    subtitle: "免费生成 18 周初级/高级训练计划，包含轻松跑、LSD、节奏跑、力量跑与间歇配速",
    appCtaTitle: "把计划带到 Apple Watch 上执行",
    appCtaDescription: "用 PaceGuru 查看当天训练，同步到 Apple Watch，出门就能直接开始。",
    appCtaButton: "在 App Store 下载 PaceGuru",
    language: "语言",
    help: "帮助",
    helpTitle: "汉森训练法使用指南",
    loadingTable: "正在加载配速表与 18 周训练课表...",
    paceGuideTitle: "汉森 5 档训练配速说明",
    paceGuideItems: [
      { label: "轻松跑（Easy）", desc: "占周跑量大部分，用慢速恢复与建立有氧底座，同时把负荷留给周中强度课。" },
      { label: "长距离（Long Run / LSD）", desc: "封顶约 26km（16 英里），在累积疲劳状态下模拟马拉松后半程。" },
      { label: "马拉松节奏跑（Tempo）", desc: "按目标全程马拉松配速跑，逐步拉长至 16km，建立比赛配速信心。" },
      { label: "力量跑（Strength）", desc: "比马拉松目标配速快约 6 秒/公里，提升抗疲劳能力与高配速耐受。" },
      { label: "间歇速度跑（Speed）", desc: "短间歇提升心肺输出与跑步经济性，通常比 5K/10K 配速略快。" },
    ],
    faqTitle: "常见问题（FAQ）",
    faqs: [
      {
        q: "汉森马拉松配速计算器如何使用？",
        a: "在上方选择目标全程马拉松完赛时间与计划等级（初级或高级），页面会立即计算你的轻松跑、LSD、马拉松节奏跑、力量跑与速度间歇配速，并生成 18 周每日训练计划。",
      },
      {
        q: "为什么汉森训练法最长只跑到 16 英里（约 26 公里）？",
        a: "汉森体系通过每周 6 天训练形成“累积疲劳”，让 26 公里的长距离练习实际模拟出马拉松第 16 到第 42 公里在疲劳腿上的体感，减少单次跑 35 公里的受伤风险。",
      },
      {
        q: "初级计划和高级计划有什么区别？",
        a: "两者同样为 18 周、配速体系一致。初级适合打牢有氧基础、周跑量起步更低；高级起步跑量更高，也更早引入力量跑与速度间歇课。",
      },
      {
        q: "如何把这套 18 周计划同步到 Apple Watch？",
        a: "你可以免费在本页查表规划每周跑量，也可以使用 PaceGuru iOS App 绑定目标完赛时间，通过 WorkoutKit 将训练区间与每段配速一键推入 Apple Watch。",
      },
    ],
    relatedTitle: "相关免费跑步工具",
    relatedTools: [
      { title: "马拉松配速分段表", desc: "生成 5K–全马每公里匀速或负分段配速手环", href: "/tools/marathon-pace-splits/zh", external: false },
      { title: "心率区间计算器", desc: "按 Karvonen 储备心率法精确划分 5 大训练区间", href: "/tools/heart-rate-zones/zh", external: false },
      { title: "VDOT 跑力计算器", desc: "用近期比赛成绩反推跑力值与 E/M/T/I/R 配速", href: "https://vdot.paceguru.app/", external: true },
    ],
  },
  en: {
    title: "Hansons Marathon Method Pace Calculator",
    subtitle: "Free 18-Week Beginner & Advanced Plan with Easy, Tempo, Strength & Speed Paces",
    appCtaTitle: "Take your plan to Apple Watch",
    appCtaDescription: "Use PaceGuru to see each workout, sync it to Apple Watch, and start when you head out.",
    appCtaButton: "Download PaceGuru on the App Store",
    language: "Language",
    help: "Help",
    helpTitle: "Hanson Training Guide",
    loadingTable: "Loading pace chart and 18-week schedule...",
    paceGuideTitle: "Hansons Training Paces Explained",
    paceGuideItems: [
      { label: "Easy Pace", desc: "Conversational recovery mileage that builds aerobic volume while keeping legs fresh for SOS workouts." },
      { label: "Long Run (LSD)", desc: "Capped at 16 miles (~26 km) to simulate the final 16 miles of a marathon on cumulative fatigue." },
      { label: "Marathon Tempo", desc: "Sustained runs at exact goal marathon pace, progressing up to 10 miles to lock in race rhythm." },
      { label: "Strength Workouts", desc: "Approximately 10 seconds per mile faster than marathon pace to raise lactate clearance under fatigue." },
      { label: "Speed Intervals", desc: "Faster reps targeting VO2max and running economy early in the 18-week cycle." },
    ],
    faqTitle: "Frequently Asked Questions",
    faqs: [
      {
        q: "How does the Hansons Marathon Pace Calculator work?",
        a: "Select your target marathon finish time and plan level (Beginner or Advanced). The calculator uses the Hansons Marathon Method pace chart to generate your exact Easy, Long Run (LSD), Marathon Tempo, Strength, and Speed paces along with an 18-week schedule.",
      },
      {
        q: "Why is the longest run in the Hansons Marathon Method 16 miles?",
        a: "The Hansons method relies on cumulative fatigue across 6 days of running per week rather than a single 20-mile exhaustion run, so the 16-mile peak long run simulates running the final 16 miles of a marathon on already-tired legs.",
      },
      {
        q: "What is the difference between the Hansons Beginner and Advanced 18-week plans?",
        a: "Both plans span 18 weeks and follow the same intensity structure. The Beginner plan starts with lower weekly mileage and builds aerobic base before introducing speed work, while the Advanced plan ramps up weekly volume earlier and introduces Strength and Speed workouts sooner.",
      },
      {
        q: "How do I sync my Hansons marathon workouts to Apple Watch?",
        a: "You can use the free web calculator to pick your goal pace and preview all 18 weeks, or open PaceGuru on iPhone to push structured workouts and target pace zones directly to Apple Watch via WorkoutKit.",
      },
    ],
    relatedTitle: "More Free Running Tools",
    relatedTools: [
      { title: "Marathon Pace Chart & Splits", desc: "Build printable even or negative-split pacing bands for 5K to Full Marathon", href: "/tools/marathon-pace-splits/en", external: false },
      { title: "Heart Rate Zone Calculator", desc: "Calculate 5 Karvonen heart rate reserve training zones matching PaceGuru", href: "/tools/heart-rate-zones/en", external: false },
      { title: "VDOT Running Calculator", desc: "Estimate Jack Daniels VDOT fitness and E/M/T/I/R training paces", href: "https://vdot.paceguru.app/en", external: true },
    ],
  }
};

function HansonPageContent() {
  const [paceData, setPaceData] = useState([]);
  const [mounted, setMounted] = useState(false);
  const [showHelp, setShowHelp] = useState(false);
  const [helpContent, setHelpContent] = useState('');
  const [loadingHelp, setLoadingHelp] = useState(false);
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const router = useRouter();
  
  const locale = searchParams.get('lang') || 'en';

  const t = texts[locale] || texts.zh;
  const antdLocale = locale === 'zh' ? zhCN : enUS;

  const LanguageSwitcher = () => {
    const languages = [
      { code: 'zh', name: '中文' },
      { code: 'en', name: 'English' }
    ];

    const changeLanguage = (newLang) => {
      const newUrl = pathname + '?' + new URLSearchParams({ lang: newLang }).toString();
      router.push(newUrl);
    };

    return (
      <div className="relative">
        <select 
          value={locale}
          onChange={(e) => changeLanguage(e.target.value)}
          className="text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded px-3 py-1 text-sm hover:border-blue-500 transition-colors"
        >
          {languages.map(lang => (
            <option key={lang.code} value={lang.code}>{lang.name}</option>
          ))}
        </select>
      </div>
    );
  };

  const HelpModal = () => (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white dark:bg-gray-800 rounded-lg max-w-4xl w-full max-h-[85vh] overflow-hidden">
        <div className="flex justify-between items-center p-4 border-b border-gray-200 dark:border-gray-600">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">{t.helpTitle}</h2>
          <button
            onClick={() => setShowHelp(false)}
            className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        <div className="overflow-y-auto max-h-[calc(85vh-80px)]">
          {loadingHelp ? (
            <div className="p-8 text-center text-gray-500">
              {locale === 'zh' ? '加载中...' : 'Loading...'}
            </div>
          ) : (
            <div className="prose prose-gray dark:prose-invert max-w-none p-6">
              <ReactMarkdown remarkPlugins={[remarkGfm]}>
                {helpContent}
              </ReactMarkdown>
            </div>
          )}
        </div>
      </div>
    </div>
  );

  useEffect(() => {
    setMounted(true);
    fetch('/data/pace.json')
      .then(response => response.json())
      .then(data => setPaceData(data))
      .catch(error => console.error('Error loading pace data:', error));
  }, []);

  const loadHelpContent = async () => {
    setLoadingHelp(true);
    try {
      const helpFile = locale === 'zh' ? '/content/plans/hanson/help-zh.md' : '/content/plans/hanson/help-en.md';
      const response = await fetch(helpFile);
      if (response.ok) {
        const content = await response.text();
        setHelpContent(content);
      } else {
        setHelpContent(locale === 'zh' ? '帮助内容加载失败' : 'Failed to load help content');
      }
    } catch (error) {
      console.error('Error loading help:', error);
      setHelpContent(locale === 'zh' ? '帮助内容加载失败' : 'Failed to load help content');
    } finally {
      setLoadingHelp(false);
    }
  };

  const handleShowHelp = () => {
    setShowHelp(true);
    loadHelpContent();
  };

  return (
    <ConfigProvider locale={antdLocale}>
      <div className="min-h-screen bg-white">
        <nav className="absolute top-0 right-0 p-6">
          <div className="flex gap-4 items-center">
            <Link
              href={locale === 'zh' ? '/zh' : '/en'}
              className="text-gray-700 dark:text-gray-300 hover:text-[#8172AD] font-medium transition-colors"
            >
              {locale === 'zh' ? '首页' : 'Home'}
            </Link>
            <button
              onClick={handleShowHelp}
              className="text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 font-medium transition-colors flex items-center gap-1"
              aria-label={t.help}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span className="hidden sm:inline">{t.help}</span>
            </button>
            <LanguageSwitcher />
          </div>
        </nav>
        {showHelp && <HelpModal />}
        <div className="container mx-auto px-4 pt-16 pb-12 sm:py-10">
          <h1 className="text-3xl font-bold text-center mb-4 text-gray-900">
            {t.title}
          </h1>
          <h2 className="text-lg text-center hint font-normal text-gray-600">
            {t.subtitle}
          </h2>
          <div className="mx-auto mt-5 flex max-w-2xl flex-col gap-4 rounded-xl border border-[#ded8ee] bg-[#f8f6fc] p-4 text-left sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3">
              <svg className="mt-0.5 h-6 w-6 shrink-0 text-[#8172AD]" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24" aria-hidden="true">
                <rect x="7" y="5" width="10" height="14" rx="2" />
                <path strokeLinecap="round" d="M9 2h6M9 22h6M10 9h4M10 13h4" />
              </svg>
              <div>
                <p className="m-0 font-semibold text-[#302b3e]">{t.appCtaTitle}</p>
                <p className="mb-0 mt-1 text-sm leading-6 text-[#625d70]">{t.appCtaDescription}</p>
              </div>
            </div>
            <a
              href={getAppStoreUrl({ locale, placement: 'hanson-plan' })}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t.appCtaButton}
              className="inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-lg bg-black px-3 text-white transition-opacity hover:opacity-85"
            >
              <svg className="h-7 w-6 shrink-0" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
              </svg>
              <span className="flex flex-col items-start leading-none">
                <span className="text-[10px] font-medium tracking-[0.01em]">Download on the</span>
                <span className="mt-0.5 text-[19px] font-medium tracking-[-0.02em]">App Store</span>
              </span>
            </a>
          </div>

          {mounted ? (
            <DataTable data={paceData} locale={locale} />
          ) : (
            <div className="mx-auto mt-8 max-w-4xl rounded-xl border border-gray-200 bg-gray-50 p-10 text-center text-sm text-gray-500">
              {t.loadingTable}
            </div>
          )}

          {/* Static SEO guide + FAQ + internal links (visible in initial HTML) */}
          <div className="mx-auto mt-12 max-w-4xl space-y-10 text-left">
            <section className="rounded-xl border border-gray-200 bg-gray-50/70 p-6">
              <h2 className="mb-4 text-xl font-bold text-gray-900">{t.paceGuideTitle}</h2>
              <div className="grid gap-4 sm:grid-cols-2">
                {t.paceGuideItems.map((item) => (
                  <div key={item.label} className="rounded-lg border border-gray-200 bg-white p-4">
                    <h3 className="m-0 text-sm font-semibold text-[#5b4d87]">{item.label}</h3>
                    <p className="mb-0 mt-1.5 text-sm leading-relaxed text-gray-600">{item.desc}</p>
                  </div>
                ))}
              </div>
            </section>

            <section className="rounded-xl border border-gray-200 bg-white p-6">
              <h2 className="mb-4 text-xl font-bold text-gray-900">{t.faqTitle}</h2>
              <div className="space-y-4">
                {t.faqs.map((faq) => (
                  <div key={faq.q} className="border-b border-gray-100 pb-4 last:border-b-0 last:pb-0">
                    <h3 className="m-0 text-base font-semibold text-gray-900">{faq.q}</h3>
                    <p className="mb-0 mt-1.5 text-sm leading-relaxed text-gray-600">{faq.a}</p>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h2 className="mb-4 text-xl font-bold text-gray-900">{t.relatedTitle}</h2>
              <div className="grid gap-4 sm:grid-cols-3">
                {t.relatedTools.map((tool) =>
                  tool.external ? (
                    <a
                      key={tool.title}
                      href={tool.href}
                      className="block rounded-xl border border-gray-200 bg-white p-4 transition-colors hover:border-[#8172AD]"
                    >
                      <div className="font-semibold text-gray-900">{tool.title}</div>
                      <p className="mb-0 mt-1 text-xs leading-relaxed text-gray-600">{tool.desc}</p>
                    </a>
                  ) : (
                    <Link
                      key={tool.title}
                      href={tool.href}
                      className="block rounded-xl border border-gray-200 bg-white p-4 transition-colors hover:border-[#8172AD]"
                    >
                      <div className="font-semibold text-gray-900">{tool.title}</div>
                      <p className="mb-0 mt-1 text-xs leading-relaxed text-gray-600">{tool.desc}</p>
                    </Link>
                  )
                )}
              </div>
            </section>
          </div>
        </div>
      </div>
    </ConfigProvider>
  );
}

export default function HansonPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-white flex items-center justify-center">
      <div className="text-gray-600">Loading...</div>
    </div>}>
      <HansonPageContent />
    </Suspense>
  );
}
