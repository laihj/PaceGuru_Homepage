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
import { SITE_URL, ogImagePath } from '../../lib/site';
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
      title: "PaceGuru — Apple Watch Running App for Training Load & Marathon Plans",
      description: "Apple Watch running app with Garmin-grade training load, WorkoutKit marathon plans, VDOT pace zones, and Apple Health sync—no extra watch or account required.",
      keywords: "Apple Watch running app, best running app for Apple Watch, training load Apple Watch, marathon training plans, VDOT calculator, pace analysis, heart rate zones, Apple Health running",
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
          url: ogImagePath(locale),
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
      images: [ogImagePath(locale)],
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
      heroTagline: "The Training Brain\nYour Apple\u00A0Watch Deserves.",
      heroSubtitle: "Garmin-grade training load, structured workouts synced natively to Apple Watch, and deep post-run insights—built for Apple Health with zero extra hardware.",
      heroBadge: "Apple Watch & iPhone",
      downloadApp: "Download on App Store",
      freeLabel: "Free to Download",
      heroMeta: "Direct Apple Health sync · Data stays on your device & iCloud · No account required",
      pillars: [
        {
          title: "Apple Health Native",
          desc: "Direct read/write with Apple Health and iCloud. Zero account sign-up and zero third-party data lock-in.",
        },
        {
          title: "WorkoutKit Native Sync",
          desc: "Push custom intervals and 18-week marathon plans straight into Apple Watch Workout with live pace alerts.",
        },
        {
          title: "Sports Science Core",
          desc: "Grounded in Jack Daniels' VDOT, Karvonen heart rate reserve, and cumulative fatigue recovery modeling.",
        },
      ],
      showcaseTitle: "Built Around Every Phase of Your Training",
      showcaseSubtitle: "From deciding today's effort before you lace up, to reviewing every split and shoe mile afterward.",
      showcase: [
        {
          step: "01 · Pre-Run Readiness",
          title: "Know if today is for\npushing pace—or recovery",
          desc: "Track cumulative fatigue, HRV, and VO2max trends at a glance, alongside 5 Pace Zones and 5 Heart Rate Zones calibrated from your latest fitness.",
          points: [
            "Real-time fatigue recovery timeline & readiness status",
            "Overnight HRV trend & VO2max progression",
            "Side-by-side 5 Pace Zones, HR Zones, and On This Day history",
          ],
        },
        {
          step: "02 · Mid-Run Execution",
          title: "Custom intervals & marathon\nplans, right on your wrist",
          desc: "Build multi-step workouts visually or load a 18-week Hansons / Daniels marathon plan auto-paced to your goal time—then push natively to Apple Watch via WorkoutKit.",
          points: [
            "Structured warm-up, repeat intervals, recovery, and cool-down blocks",
            "Auto-calculated Easy, Tempo, Strength & Speed paces from your race goal",
            "Native Apple Watch pace & heart rate zone alerts during every rep",
          ],
          secondaryAlt: "Hansons Marathon Method goal time & pace calculator",
          watchAlt: "Apple Watch native Workout screen showing Repeat 4 intervals",
        },
        {
          step: "03 · Post-Run Insights",
          title: "Go deeper than splits:\nsee what shifted mid-run",
          desc: "Review automatic post-run training insights—like late-run negative splits or cardiac drift—and scrub two cursors across 5 synchronized metric tracks.",
          points: [
            "Route map, VDOT score, training load, and 9 running dynamics (Power, GCT, Vertical Osc.)",
            "Auto-detected training insights explaining effort & pacing steadiness",
            "Dual-cursor Sync Charts lining up Pace, HR, Power, Cadence & Elevation",
          ],
          secondaryAlt: "5-track synchronized running charts with dual cursors",
        },
        {
          step: "04 · Always On Glance",
          title: "Mileage goals & heatmaps\non Home Screen & Watch",
          desc: "Check weekly bar charts, yearly totals, and 30-day training heatmaps right from iOS widgets—and track kilometers remaining to your weekly goal on your Watch face.",
          points: [
            "Weekly, monthly, and yearly mileage widgets in light & clean layouts",
            "30-day workout heatmap with distance, calories, and average pace",
            "Apple Watch complications showing live progress toward your weekly goal",
          ],
          watchAlt: "Apple Watch face complication showing weekly running progress bar",
        },
        {
          step: "05 · Long-Term Milestones",
          title: "Every Personal Best.\nEvery pair of running shoes.",
          desc: "Automatically track all-time and seasonal PRs from 3K to the marathon, while logging mileage, run counts, and lifespan for every pair in your rotation.",
          points: [
            "All-time & annual Personal Bests across 3K, 5K, 10K, Half, and Marathon",
            "Bind specific running shoes to every logged workout",
            "Track total distance, active days, and favorite rotation pairs",
          ],
          secondaryAlt: "Running shoe rotation and mileage tracking list",
        },
      ],
      keyFeatures: "All Features",
      keyFeaturesSubtitle: "Everything inside PaceGuru to train with structure",
      getStarted: "Make Your Next Run Count",
      getStartedSubtitle: "Connect Apple Health in seconds—free to download, no account required.",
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
          href: "/tools/vdot/en",
          external: false,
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
        sync: { title: "Apple Health & Watch", description: "Reads runs directly from Apple Health with zero extra sensors or third-party logins." },
        tracking: { title: "Readiness & Fatigue", description: "Monitor cumulative fatigue, HRV trend, and VO2max to balance hard workouts and recovery." },
        insights: { title: "9 Running Dynamics", description: "Pace, heart rate, cadence, power, stride length, ground contact time, and vertical oscillation." },
        training: { title: "WorkoutKit Push", description: "Build structured interval sessions and push them straight to Apple Watch Workout." },
        plan: { title: "Marathon Plans", description: "18-week Hansons and Daniels plans with paces auto-tailored to your finish goal." },
        analytics: { title: "5-Track Sync Charts", description: "Compare any two moments across pace, heart rate, power, cadence, and elevation simultaneously." },
        tools: { title: "Free Web Tools", description: "VDOT, Karvonen HR zones, marathon splits, and Hansons schedules ready in your browser." },
        shoes: { title: "Shoes & Personal Bests", description: "Automatic 3K–Marathon PR detection plus mileage tracking for every pair of shoes." },
        ai: { title: "Automated Insights & AI", description: "Rule-based post-run diagnostics paired with optional AI training feedback." },
      }
    },
    zh: {
      title: "PaceGuru",
      heroTagline: "给 Apple\u00A0Watch，\n补上最懂跑步的那一半。",
      heroSubtitle: "直连 Apple 健康，无需注册账号。从疲劳恢复与心率区间、科学课表一键推表，到五轨联动复盘与桌面小组件，把每一跑练成下一次 PB。",
      heroBadge: "Apple Watch · iPhone",
      downloadApp: "在 App Store 下载",
      freeLabel: "免费下载",
      heroMeta: "直连 Apple 健康 · 数据留在本机与 iCloud · 无需注册登录",
      pillars: [
        {
          title: "Apple 健康原生直连",
          desc: "无需注册账号或迁移设备，直接读取 Apple Watch 跑步记录，数据私有保存在本机与 iCloud。",
        },
        {
          title: "WorkoutKit 一键推表",
          desc: "可视化编排间歇课与 18 周马拉松计划，直接推入系统「体能训练」，抬腕按配速区间开跑。",
        },
        {
          title: "经典跑步生理学模型",
          desc: "内置丹尼尔斯 VDOT、Karvonen 储备心率区间与累积疲劳模型，训练负荷一目了然。",
        },
      ],
      showcaseTitle: "覆盖每一次训练的完整闭环",
      showcaseSubtitle: "从跑前评估身体状态、跑中按课表执行，到跑后深度复盘与长期里程沉淀。",
      showcase: [
        {
          step: "01 · 跑前看状态",
          title: "今天能冲强度，\n还是该轻松恢复？",
          desc: "把疲劳累积曲线、HRV 与 VO2max 趋势，和 5 档配速/心率区间放到同一屏。出门前先看一眼恢复状态与往年今日，训练更有把握。",
          points: [
            "疲劳累积评分与恢复天数预估，避免过度训练",
            "夜间 HRV 趋势与最大摄氧量（VO2max）变化曲线",
            "有氧 / 马配 / 阈值 / 间歇 / 速耐 5 档配速与心率区间并排对照",
          ],
        },
        {
          step: "02 · 跑中跟手表",
          title: "自定义间歇与马拉松计划，\n直接推上 Apple\u00A0Watch",
          desc: "积木式编排热身、间歇与恢复组，或根据目标完赛时间一键生成汉森 / 丹尼尔斯 18 周课表，直接同步到手表原生体能训练界面。",
          points: [
            "可视化结构化间歇编排，支持户外/室内跑与重复组设定",
            "输入马拉松目标时间，自动计算轻松跑、LSD、节奏与间歇配速",
            "抬腕即看当下训练段与目标配速区间，到段自动提醒",
          ],
          secondaryAlt: "汉森马拉松计划目标时间与训练配速设置界面",
          watchAlt: "Apple Watch 原生体能训练界面显示阈值法特莱克 Repeat 4 组",
        },
        {
          step: "03 · 跑后深复盘",
          title: "不只是看配速和心率，\n一眼揪出这一跑的拐点",
          desc: "详尽记录轨迹、VDOT、训练负荷与 9 项高阶跑姿参数，自动提炼「训练洞察」信号，并支持用双游标对比 5 条同步时间线曲线。",
          points: [
            "配速、心率、功率、步频、触地时间、垂直振幅等 9 项跑姿全覆盖",
            "自动识别后程加速、配速稳定性与心率漂移等训练信号",
            "配速 / 心率 / 功率 / 步频 / 爬升五轨联动图表，双游标精确对比",
          ],
          secondaryAlt: "PaceGuru 五轨双游标联动图表对比配速、心率、功率、步频与爬升",
        },
        {
          step: "04 · 日常随手看",
          title: "桌面小组件与表盘，\n跑量进度抬眼就见",
          desc: "不用打开 App，在 iPhone 桌面就能看清本周柱状图、本月/年度跑量与 30 天运动热力图；Apple Watch 表盘也能实时显示本周剩余目标。",
          points: [
            "周、月、年跑量统计与 30 天热力图 iOS 桌面小组件",
            "Apple Watch 表盘复杂功能实时提示本周已跑与剩余里程",
            "纯净浅色卡片设计，与系统桌面和表盘自然融为一体",
          ],
          watchAlt: "Apple Watch 表盘显示本周已完成跑量与剩余里程进度条",
        },
        {
          step: "05 · 长期里程沉淀",
          title: "记住每一次个人最佳，\n也照顾好每一双跑鞋",
          desc: "自动汇总生涯最佳与各年度最佳成绩，覆盖 3K 到全程马拉松；同时为每双跑鞋关联跑步记录，累积公里数与服役天数一清二楚。",
          points: [
            "自动统计生涯最佳与分年度 PR（3K / 5K / 10K / 半马 / 全马）",
            "支持拍照或上传跑鞋头像，单次跑步直接绑定对应跑鞋",
            "实时累计每双鞋跑量、使用次数与天数，及时安排轮换",
          ],
          secondaryAlt: "PaceGuru 跑鞋管理列表显示每双跑鞋里程与跑步次数",
        },
      ],
      keyFeatures: "全部功能",
      keyFeaturesSubtitle: "跑得更科学，常用且实在的能力都在这里",
      getStarted: "把下一次跑步，练成下一次突破",
      getStartedSubtitle: "直连 Apple 健康即刻开始，免费下载，无需注册账号。",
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
          href: "/tools/vdot/zh",
          external: false,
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
        sync: { title: "Apple 健康直连", description: "无需注册账号，直接同步 Apple Watch 每次训练数据并支持 iCloud。" },
        tracking: { title: "状态与恢复评估", description: "结合疲劳累积、HRV 与 VO2max，判断今天适合高强度还是恢复跑。" },
        insights: { title: "9 项跑姿动力学", description: "配速、心率之外，完整呈现功率、步频、步幅、垂直振幅与触地时间。" },
        training: { title: "WorkoutKit 推表", description: "自由编排间歇与恢复组，一键推入 Apple Watch 原生体能训练。" },
        plan: { title: "马拉松周期计划", description: "内置汉森与丹尼尔斯 18 周经典计划，按目标成绩自动推算各区配速。" },
        analytics: { title: "五轨联动图表", description: "双游标同时对照配速、心率、功率、步频与爬升变化细节。" },
        tools: { title: "免费网页工具", description: "VDOT、储备心率区间、马拉松配速分段与汉森计划，打开浏览器就能算。" },
        shoes: { title: "PB 与跑鞋追踪", description: "自动沉淀 3K–全马最佳成绩，并精准记录每一双跑鞋的服役里程。" },
        ai: { title: "训练洞察与 AI", description: "自动标出后程减速或心率漂移信号，并可结合 AI 获取跑后点评。" },
      }
    },
    ja: {
      title: "PaceGuru",
      heroTagline: "Apple\u00A0Watchに、\n本格的なトレーニング頭脳を。",
      heroSubtitle: "アカウント登録不要でAppleヘルスケアと直接連携。疲労回復・心拍ゾーン、Apple Watchへのワークアウト同期、5軸連動チャート、ウィジェットまでこれひとつ。",
      heroBadge: "Apple Watch & iPhone対応",
      downloadApp: "App Storeでダウンロード",
      freeLabel: "無料でダウンロード",
      heroMeta: "Appleヘルスケア直接連携 · データは端末とiCloudに保存 · 登録不要",
      pillars: [
        {
          title: "Appleヘルスケア直接連携",
          desc: "アカウント登録不要。Apple Watchのラン記録をそのまま読み込み、プライバシーも安全。",
        },
        {
          title: "WorkoutKit直接同期",
          desc: "カスタムインターバルや18週間マラソンプランを、Apple Watch純正ワークアウトへワンタップ同期。",
        },
        {
          title: "スポーツ科学ベース",
          desc: "ダニエルズVDOT、カルボーネン心拍予備能、累積疲労モデルで走力を可視化。",
        },
      ],
      showcaseTitle: "トレーニングの全フェーズをひとつに",
      showcaseSubtitle: "走る前のコンディション確認から、レース中のガイド、ラン後の徹底分析まで。",
      showcase: [
        {
          step: "01 · ラン前の状態把握",
          title: "今日は攻めるべき日か、\n休むべき日かがわかる",
          desc: "累積疲労とリカバリー予測、HRV・VO2maxの推移、さらに5段階のペース／心拍ゾーンを1画面に集約。去年の今日の記録もすぐに振り返れます。",
          points: [
            "累積疲労スコアと回復目安でオーバートレーニングを防止",
            "HRV（心拍変動）とVO2maxの長期トレンド",
            "5段階のペースゾーン＆心拍ゾーン、去年の今日の比較カード",
          ],
        },
        {
          step: "02 · ワークアウト同期",
          title: "インターバルもマラソン計画も、\nそのまま手首のワークアウトへ",
          desc: "ウォームアップ・疾走・リカバリーを直感的に組み立て、目標タイムから算出したハンソン＆ダニエルズの18週間プランをApple Watch純正アプリへ転送できます。",
          points: [
            "屋外・トレッドミル対応の構造化インターバルビルダー",
            "目標マラソンタイムからEasy / Tempo / Speedペースを自動算出",
            "Apple Watch純正ワークアウトで目標ペース帯をリアルタイム通知",
          ],
          secondaryAlt: "ハンソンマラソンメソッドの目標タイム設定画面",
          watchAlt: "Apple Watch純正ワークアウトでの閾値リピート表示",
        },
        {
          step: "03 · ラン後の詳細分析",
          title: "スプリットだけでは見えない\n走りの変化を掘り下げる",
          desc: "ルートマップ・VDOT・9項目のランニングダイナミクスに加え、自動生成されるトレーニングインサイトと5軸同期チャートで走り方を立体的に分析します。",
          points: [
            "ランニングパワー・接地時間・上下動・ピッチなど9指標を網羅",
            "ネガティブスプリットや心拍ドリフトなどのシグナルを自動抽出",
            "ペース・心拍・パワー・ピッチ・標高を2本のカーソルで同時比較",
          ],
          secondaryAlt: "5項目を同時表示するシンクチャート",
        },
        {
          step: "04 · ウィジェット＆文字盤",
          title: "週間走行距離も目標達成も、\nホーム画面と文字盤でひと目",
          desc: "アプリを開かなくてもiPhoneウィジェットで週間バー・月間累計・30日ヒートマップを確認。Apple Watchの文字盤には今週の残り距離を表示できます。",
          points: [
            "週間グラフ・月間／年間走行距離・30日ヒートマップウィジェット",
            "Apple Watchコンプリケーションで週間目標までの進捗をリアルタイム表示",
            "視認性の高いクリーンなカードデザイン",
          ],
          watchAlt: "週間目標の残り距離を表示するApple Watch文字盤",
        },
        {
          step: "05 · 自己ベスト＆シューズ管理",
          title: "すべての自己ベストと、\n相棒シューズの走行距離を記録",
          desc: "3Kからフルマラソンまでの歴代・年別ベストを自動集計。登録したランニングシューズごとの累計距離や使用日数もしっかり管理できます。",
          points: [
            "3K・5K・10K・ハーフ・マラソンの生涯PR＆年別ベストを自動更新",
            "ランごとに使用したランニングシューズをワンタップで紐付け",
            "シューズごとの累計距離・走行回数・使用日数を一覧管理",
          ],
          secondaryAlt: "ランニングシューズ別の累計距離管理画面",
        },
      ],
      keyFeatures: "全機能",
      keyFeaturesSubtitle: "より速く・長く走るために必要な機能を凝縮",
      getStarted: "次のランを、自己ベストへの一歩に",
      getStartedSubtitle: "Appleヘルスケアと数秒で連携。無料ダウンロード、アカウント登録不要。",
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
          href: "/tools/vdot/ja",
          external: false,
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
        sync: { title: "Appleヘルスケア連携", description: "アカウント登録不要でApple Watchのランデータをそのまま取り込み。" },
        tracking: { title: "疲労＆コンディション", description: "累積疲労・HRV・VO2maxから、追い込む日と回復の日を正確に判断。" },
        insights: { title: "9つのランニング指標", description: "ペースと心拍に加え、パワー・接地時間・上下動・ストライドを可視化。" },
        training: { title: "WorkoutKit同期", description: "インターバルや段階的ワークアウトをApple Watch純正アプリに直接送信。" },
        plan: { title: "マラソン計画", description: "目標タイムに合わせて自動調整される18週間のハンソン／ダニエルズ計画。" },
        analytics: { title: "5軸シンクチャート", description: "ペース・心拍・パワー・ピッチ・標高を2本カーソルで精密に比較。" },
        tools: { title: "無料Webツール", description: "VDOT・心拍ゾーン・ペース表・ハンソンプランをブラウザですぐ計算。" },
        shoes: { title: "PR＆シューズ記録", description: "3K〜マラソンの自己ベスト自動集計と、シューズごとの寿命管理。" },
        ai: { title: "インサイト＆AI解説", description: "ランごとの特徴的なシグナル抽出とAIによる個別フィードバック。" },
      }
    }
  };

  const t = texts[locale] || texts.en;

  const heroHeadingClasses = {
    zh: 'text-[2.125rem] sm:text-5xl lg:text-5xl xl:text-[3.5rem] leading-[1.28] tracking-[0.03em]',
    ja: 'text-[2rem] sm:text-[2.75rem] lg:text-[2.75rem] xl:text-5xl leading-[1.28] tracking-[0.02em]',
    en: 'text-5xl sm:text-6xl lg:text-6xl xl:text-7xl leading-[1.08] tracking-tight',
  };
  const heroHeadingClass = heroHeadingClasses[locale] || heroHeadingClasses.en;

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
  const pageUrl = `${baseUrl}/${locale}`;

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
            <div className="grid lg:grid-cols-[minmax(0,1fr)_340px] gap-12 lg:gap-14 items-center">
              {/* Left */}
              <div>
                <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-1.5 mb-8 text-sm text-gray-300">
                  <Image src="/pageguru.png" alt="PaceGuru" width={18} height={18} className="rounded-md" />
                  {t.heroBadge}
                </div>

                <h1 className={`${heroHeadingClass} font-black text-white mb-6 whitespace-pre-line font-[family-name:var(--font-geist-sans)]`}>
                  {t.heroTagline}
                </h1>

                <p className="text-lg sm:text-xl text-gray-400 mb-10 leading-relaxed max-w-xl">
                  {t.heroSubtitle}
                </p>

                <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
                  <AppStoreButton size="lg" label={t.downloadApp} locale={locale} placement="hero" />
                  <span className="text-gray-500 text-sm">{t.freeLabel}</span>
                </div>
                <p className="text-xs text-gray-500 mt-4">{t.heroMeta}</p>
              </div>

              {/* Right – phone mockup */}
              <div className="flex justify-center lg:justify-end lg:pr-6">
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

        {/* ── VALUE PILLARS ── */}
        <section className="border-y border-white/10 bg-white/5">
          <div className="max-w-5xl mx-auto px-6 py-10 grid sm:grid-cols-3 gap-6">
            {t.pillars.map((pillar, i) => (
              <div key={i} className="flex items-start gap-3.5">
                <div className="w-8 h-8 rounded-lg bg-[#8172AD]/20 border border-[#8172AD]/30 flex items-center justify-center text-[#b9addc] font-bold text-xs flex-shrink-0 mt-0.5">
                  0{i + 1}
                </div>
                <div>
                  <div className="text-white font-bold text-sm mb-1">{pillar.title}</div>
                  <p className="text-xs text-gray-400 leading-relaxed">{pillar.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── FEATURE SHOWCASE ── */}
        <section className="py-24 px-6 overflow-x-clip">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-20">
              <h2 className="text-3xl sm:text-4xl font-black text-white mb-4">
                {t.showcaseTitle}
              </h2>
              <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                {t.showcaseSubtitle}
              </p>
            </div>

            <div className="space-y-28 sm:space-y-32">
              {(() => {
                const showcaseVisuals = [
                  { primary: 'readiness' },
                  { primary: 'workout-builder', secondary: 'hanson-plan', secondaryPosition: 'left', watch: 'training-watch' },
                  { primary: 'analytics', secondary: 'sync', secondaryPosition: 'right' },
                  { primary: 'widgets', watch: 'widgets-watch' },
                  { primary: 'records', secondary: 'shoes', secondaryPosition: 'left' },
                ];

                return t.showcase.map((item, i) => {
                  const visual = showcaseVisuals[i];
                  return (
                    <div
                      key={i}
                      className={`grid lg:grid-cols-2 gap-12 lg:gap-16 items-center ${i % 2 === 1 ? 'lg:grid-flow-dense' : ''}`}
                    >
                      {/* Text */}
                      <div className={i % 2 === 1 ? 'lg:col-start-2' : ''}>
                        <div className="inline-block bg-[#8172AD]/20 text-[#b9addc] border border-[#8172AD]/30 rounded-full px-3 py-1 text-xs font-semibold mb-5 uppercase tracking-wider">
                          {item.step}
                        </div>
                        <h3 className={`text-3xl sm:text-4xl font-black text-white mb-5 whitespace-pre-line ${locale === 'en' ? 'leading-tight tracking-tight' : 'leading-[1.32] tracking-[0.02em]'}`}>
                          {item.title}
                        </h3>
                        <p className="text-gray-400 text-lg leading-relaxed mb-6">
                          {item.desc}
                        </p>
                        <ul className="space-y-2.5">
                          {item.points.map((point, j) => (
                            <li key={j} className="flex items-start gap-2.5 text-sm text-gray-300">
                              <svg className="w-4 h-4 text-[#8172AD] flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                              </svg>
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Mockup */}
                      <div className={`flex justify-center ${i % 2 === 1 ? 'lg:col-start-1 lg:row-start-1' : ''}`}>
                        <PhoneMockup
                          src={screenshotPath(locale, visual.primary)}
                          alt={item.title}
                          label={item.step}
                          secondarySrc={visual.secondary ? screenshotPath(locale, visual.secondary) : undefined}
                          secondaryAlt={item.secondaryAlt || item.title}
                          secondaryPosition={visual.secondaryPosition}
                          watchSrc={visual.watch ? screenshotPath(locale, visual.watch) : undefined}
                          watchAlt={item.watchAlt || `${item.title} – Apple Watch`}
                          watchLabel="Apple Watch"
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
              {locale === 'en' && (
                <>
                  <Link href="/training-load-apple-watch" className="hover:text-gray-300 transition-colors">
                    Training Load
                  </Link>
                  <Link href="/apple-watch-vs-garmin-for-running" className="hover:text-gray-300 transition-colors">
                    Apple Watch vs Garmin
                  </Link>
                  <Link href="/best-running-apps-for-apple-watch" className="hover:text-gray-300 transition-colors">
                    Best Apple Watch Apps
                  </Link>
                </>
              )}
              <Link href={`/tools/vdot/${locale}`} className="hover:text-gray-300 transition-colors">
                {locale === 'zh' ? 'VDOT 计算器' : locale === 'ja' ? 'VDOT計算機' : 'VDOT Calculator'}
              </Link>
              <Link href={`/tools/heart-rate-zones/${locale}`} className="hover:text-gray-300 transition-colors">
                {locale === 'zh' ? '心率区间计算器' : locale === 'ja' ? '心拍数ゾーン計算機' : 'HR Zone Calculator'}
              </Link>
              <Link href={`/tools/marathon-pace-splits/${locale}`} className="hover:text-gray-300 transition-colors">
                {locale === 'zh' ? '马拉松配速表' : locale === 'ja' ? 'マラソンペース表' : 'Marathon Pace Chart'}
              </Link>
              <Link href={`/tools/daniels-2q/${locale}`} className="hover:text-gray-300 transition-colors">
                {locale === 'zh' ? '丹尼尔斯 2Q 计划' : locale === 'ja' ? 'ダニエルズ 2Q 計画' : 'Daniels 2Q Plan'}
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
              <a href="/llms.txt" className="hover:text-gray-300 transition-colors">
                {locale === 'zh' ? 'AI 内容索引' : locale === 'ja' ? 'AI 向けサイト索引' : 'AI site index'}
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
