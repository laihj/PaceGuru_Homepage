import { SITE_URL, absoluteUrl, ogImagePath } from './site.js';
import { SUPPORTED_LOCALES, isSupportedLocale, getHreflang, OG_LOCALE_BY_LOCALE } from './i18n.js';
import { APP_STORE_APP_ID } from './app-store.js';

export const DANIELS_2Q_SLUG = 'daniels-2q';

export function daniels2QPath(locale = 'en') {
  const safeLocale = isSupportedLocale(locale) ? locale : 'en';
  return `/tools/${DANIELS_2Q_SLUG}/${safeLocale}`;
}

export function daniels2QLanguageAlternates() {
  return Object.fromEntries([
    ...SUPPORTED_LOCALES.map((locale) => [getHreflang(locale), absoluteUrl(daniels2QPath(locale))]),
    ['x-default', absoluteUrl(daniels2QPath('en'))],
  ]);
}

const COPY = {
  en: {
    metaTitle: 'Jack Daniels 2Q Marathon Plan Generator (Free 18-Week VDOT Schedule)',
    metaDescription:
      'Free Jack Daniels 2Q-style marathon training plan generator. Enter a recent race time or VDOT and peak weekly mileage to build an 18-week Q1/Q2 workout schedule with E/M/T/I/R paces and flexible easy-run mileage.',
    metaKeywords:
      'jack daniels 2q marathon plan, jack daniels marathon plan generator, vdot marathon training plan, 2q marathon schedule, daniels running formula calculator, 18 week marathon training plan',
    appName: 'PaceGuru Daniels 2Q Marathon Plan Generator',
    breadcrumbTools: 'Running Tools',
    toolName: 'Daniels 2Q Marathon Plan',
    eyebrow: 'RUNNING TOOLS · 2Q MARATHON GENERATOR',
    heroTitle: 'Build a flexible 18-week 2Q marathon plan from your VDOT.',
    heroDescription:
      "Inspired by Jack Daniels' 2Q Marathon Method & VDOT Pacing. Enter your current fitness and peak weekly mileage to generate two structured quality sessions (Q1 & Q2) each week—plus a flexible easy-run mileage pool you can fit around real life.",
    vdotLinkLabel: 'VDOT Calculator →',
    hansonLinkLabel: 'Hansons 18-Week Plan →',
    stepOne: 'Set fitness & weekly volume',
    stepOneDesc: 'Use a recent all-out race time (5K, 10K, or Half Marathon) or enter your VDOT directly.',
    modeRace: 'By Recent Race',
    modeVdot: 'Direct VDOT',
    raceLabel: 'Recent race distance',
    raceLabels: { '50': '5K', '100': '10K', '211': 'Half Marathon' },
    finishTimeLegend: 'Race finish time',
    hours: 'hr',
    minutes: 'min',
    seconds: 'sec',
    vdotInputLabel: 'Your current VDOT score (20–85)',
    computedVdotLabel: 'Estimated VDOT',
    predictedMarathonLabel: 'Equivalent Marathon',
    unitLabel: 'Distance unit',
    unitMi: 'Miles (mi)',
    unitKm: 'Kilometers (km)',
    peakLabel: 'Peak weekly mileage',
    runDaysLabel: 'Running days / week',
    raceDateLabel: 'Race date (optional)',
    raceDateHint: 'Auto-calculates exact 18-week calendar dates.',
    raceDateClear: 'Clear',
    raceDayLabel: 'Race Day',
    prereqNote:
      'Tip: Before starting Week 1 of an 18-week 2Q block, build 4+ weeks of consistent easy aerobic running so your legs are ready for midweek Threshold (T) work.',
    invalidTitle: 'Check your race time or mileage',
    invalidDesc: 'Enter a valid recent race result (VDOT 20–85) and peak weekly mileage.',
    pacesEyebrow: 'LAYER 1 · YOUR TRAINING PACES',
    pacesTitle: '5 VDOT Training Paces',
    pacesDesc: 'Every Q1 and Q2 segment below maps directly to these personalized paces.',
    zoneLabels: {
      E: { name: 'Easy (E)', desc: 'Aerobic base & recovery' },
      M: { name: 'Marathon (M)', desc: 'Goal marathon rhythm' },
      T: { name: 'Threshold (T)', desc: 'Comfortably hard tempo' },
      I: { name: 'Interval (I)', desc: 'VO₂max repeats (3–5 min)' },
      R: { name: 'Repetition (R)', desc: 'Speed & running economy' },
    },
    scheduleEyebrow: 'LAYER 2 · 18-WEEK DYNAMIC SCHEDULE',
    scheduleTitle: 'Two Quality Days (Q1 & Q2) + Flexible Easy Pool',
    scheduleDesc:
      'Original PaceGuru 2Q-style progression respecting key volume caps (T ≤ 10%, M ≤ 20%, I ≤ 8% of weekly mileage). Fill the remaining Easy pool on any non-Q days.',
    phaseAll: 'All 18 Weeks',
    phaseNames: {
      base: 'Phase 1 · Aerobic & Threshold',
      stamina: 'Phase 2 · Stamina',
      peak: 'Phase 3 · Peak',
      taper: 'Phase 4 · Taper',
    },
    workoutTitles: {
      longAerobicBase: 'Aerobic Long Run (Ramp-In)',
      enduranceMarathonBlend: 'Long Run + Marathon Blend',
      longEasyWithThreshold: 'Long Aerobic + Threshold',
      thresholdCruise: 'Threshold Cruise Intervals',
      marathonPaceFinish: 'Marathon Pace + Threshold Finish',
      vo2Intervals: 'VO₂max Intervals',
      sustainedThreshold: 'Sustained Threshold Repeats',
      peakCombo: 'Peak M + T + M Combo',
      intervalPlusThreshold: 'Intervals + Threshold',
      tempoBlock: 'Continuous Tempo Block',
      taperSteady: 'Taper Steady M Block',
      taperThreshold: 'Taper Threshold Sharpener',
      raceShakeout: 'Race-Week Tune-Up',
      raceDay: 'Marathon Race Day',
    },
    copyBtn: 'Copy 18-week plan',
    copiedBtn: 'Copied!',
    printBtn: 'Print Plan',
    weekPrefix: 'Week',
    weeklyTotalLabel: 'Target',
    q1Badge: 'Q1 · Weekend',
    q2Badge: 'Q2 · Midweek',
    easyPoolLabel: 'Flexible Easy Pool',
    suggestedSplitLabel: 'Suggested split',
    raceWeekNote: 'Remaining mileage = easy shakeouts before race day',
    restDayNote: 'Use remaining days for rest or cross-training.',
    appCtaEyebrow: 'LAYER 3 · APPLE WATCH WORKOUTKIT SYNC',
    appCtaTitle: 'Stop typing complex Q1 & Q2 intervals into your watch.',
    appCtaDescription:
      'Mixed workouts like 2E + 6M + 1T + 4M + 2E are painful to enter manually on Apple Watch. PaceGuru syncs structured pace-zone workouts straight into Apple Watch Workout with live alerts and tracks your cumulative fatigue automatically.',
    appCtaButton: 'Download PaceGuru Free on App Store',
    guideEyebrow: 'HOW 2Q WORKS',
    guideTitle: 'Why flexible 2Q beats a rigid 7-day spreadsheet.',
    guideParagraphs: [
      "Unlike fixed 6-day plans that dictate every easy jog, a 2Q marathon structure anchors your week around just two key Quality sessions: Q1 (your weekend long workout) and Q2 (your midweek threshold or interval workout). Everything else comes from a flexible Easy mileage pool.",
      'That design adapts naturally to travel, work stress, and soreness. As long as you protect the two quality sessions and keep easy runs genuinely conversational, you stay right on track—without forcing junk miles on tired legs.',
      "Note: This generator uses PaceGuru's original 18-week 2Q-style progression inspired by Jack Daniels' published VDOT pacing principles and percentage caps. It does not reproduce verbatim tables from Daniels' Running Formula.",
    ],
    faqEyebrow: 'FAQ',
    faqTitle: 'Common questions about the 2Q marathon plan',
    faqs: [
      {
        q: 'How is the Daniels 2Q plan different from Hansons Marathon Method?',
        a: 'Hansons uses fixed beginner/advanced mileage and derives paces from your goal finish time. The 2Q approach scales volume to your chosen peak mileage, locks in only 2 quality workouts per week with a flexible Easy pool, and sets paces from your current proven VDOT fitness.',
      },
      {
        q: 'What should I put in Q1 and Q2 during the week?',
        a: 'Most runners place Q1 (the longer marathon-pace combo) on Saturday or Sunday, and Q2 (threshold or interval session) on Tuesday or Wednesday—leaving at least two easy or rest days between hard efforts.',
      },
      {
        q: 'Should I use my goal race time or current race time for VDOT?',
        a: 'Always start with a recent, all-out race time (within the past 4–8 weeks). Training at paces derived from a wishful goal time often leads to overtraining; update your VDOT upward only after a new race confirms your fitness improved.',
      },
      {
        q: 'How do the T, M, and I weekly volume caps work?',
        a: 'To protect recovery while scaling up mileage, this generator keeps single-session Threshold (T) volume at or below ~10% of weekly mileage, Marathon (M) volume at or below ~20%, and Interval (I) volume at or below ~8%.',
      },
    ],
    relatedTitle: 'Related Tools & Guides',
    relatedLinks: [
      { label: 'VDOT Running Calculator', href: '/tools/vdot/en' },
      { label: 'Hansons 18-Week Marathon Plan', href: '/plans/hanson?lang=en' },
      { label: 'Marathon Pace per Mile Chart & Splits', href: '/tools/marathon-pace-splits/en' },
      { label: 'Training Load on Apple Watch', href: '/training-load-apple-watch' },
    ],
    footerNote: 'Calculations run locally in your browser. No sign-in needed.',
    footerHome: 'PaceGuru Home',
  },
  zh: {
    metaTitle: '丹尼尔斯 2Q 马拉松训练计划生成器（免费 18 周 VDOT 课表）｜PaceGuru',
    metaDescription:
      '免费在线生成丹尼尔斯 2Q 风格 18 周马拉松训练计划：输入近期比赛成绩或 VDOT 与高峰周跑量，自动输出 E/M/T/I/R 五档配速、每周 Q1/Q2 质量课与弹性轻松跑量池。',
    metaKeywords:
      '丹尼尔斯2Q, 丹尼尔斯马拉松训练计划, VDOT马拉松课表, 2Q计划生成器, Jack Daniels 2Q, 18周马拉松计划',
    appName: 'PaceGuru 丹尼尔斯 2Q 马拉松计划生成器',
    breadcrumbTools: '跑步工具',
    toolName: '丹尼尔斯 2Q 计划生成器',
    eyebrow: 'RUNNING TOOLS · 2Q 动态课表',
    heroTitle: '用当前 VDOT，生成灵活的 18 周 2Q 马拉松课表。',
    heroDescription:
      '灵感源自杰克·丹尼尔斯（Jack Daniels）2Q 马拉松训练原则与 VDOT 配速体系。只需输入当前跑力和高峰周跑量，自动生成每周 2 次核心质量课（Q1 + Q2）与可自由分配的轻松跑量池。',
    vdotLinkLabel: 'VDOT 跑力计算器 →',
    hansonLinkLabel: '汉森 18 周计划 →',
    stepOne: '设置当前跑力与周跑量',
    stepOneDesc: '输入近期全力比赛成绩（5K / 10K / 半马）自动反推 VDOT，或直接输入 VDOT 分值。',
    modeRace: '按近期成绩',
    modeVdot: '直接填 VDOT',
    raceLabel: '近期比赛距离',
    raceLabels: { '50': '5 公里', '100': '10 公里', '211': '半程马拉松' },
    finishTimeLegend: '完赛时间',
    hours: '时',
    minutes: '分',
    seconds: '秒',
    vdotInputLabel: '当前 VDOT 跑力值（20–85）',
    computedVdotLabel: '当前 VDOT',
    predictedMarathonLabel: '等效全马成绩',
    unitLabel: '距离单位',
    unitMi: '英里 (mi)',
    unitKm: '公里 (km)',
    peakLabel: '高峰周跑量',
    runDaysLabel: '每周跑步天数',
    raceDateLabel: '比赛日期（可选）',
    raceDateHint: '填写后自动倒推 18 周真实日历日期。',
    raceDateClear: '清除',
    raceDayLabel: '比赛日',
    prereqNote:
      '提示：进入正式 18 周 2Q 周期前，建议先有 4 周以上稳定的纯轻松跑（E）有氧基础，再从第 1 周引入周中门槛跑（T）。',
    invalidTitle: '请检查输入的成绩或跑量',
    invalidDesc: '请输入合理的近期比赛成绩（VDOT 20–85）与高峰周跑量。',
    pacesEyebrow: '第一层 · 个人训练配速',
    pacesTitle: 'E / M / T / I / R 五档训练配速',
    pacesDesc: '下方 18 周 Q1 与 Q2 质量课的每一段配速都直接对应此表。',
    zoneLabels: {
      E: { name: '轻松跑 (E)', desc: '有氧底座与恢复' },
      M: { name: '马拉松配速 (M)', desc: '比赛目标节奏' },
      T: { name: '门槛跑 (T)', desc: '舒适的偏快节奏' },
      I: { name: '间歇跑 (I)', desc: '最大摄氧量刺激' },
      R: { name: '重复跑 (R)', desc: '速度与跑步经济性' },
    },
    scheduleEyebrow: '第二层 · 18 周动态课表',
    scheduleTitle: '每周两次质量课（Q1 / Q2）+ 弹性轻松跑池',
    scheduleDesc:
      '基于 PaceGuru 原创 2Q 风格周期算法生成，自动遵循关键比例上限（T ≤ 10%、M ≤ 20%、I ≤ 8%）。其余轻松跑量可根据作息自由分配。',
    phaseAll: '全部 18 周',
    phaseNames: {
      base: '第一阶段 · 有氧与门槛',
      stamina: '第二阶段 · 耐力',
      peak: '第三阶段 · 巅峰',
      taper: '第四阶段 · 减量',
    },
    workoutTitles: {
      longAerobicBase: '有氧长距离（适应期）',
      enduranceMarathonBlend: '长距离 + 马拉松配速混合',
      longEasyWithThreshold: '有氧长距离 + 门槛跑',
      thresholdCruise: '巡航门槛间歇',
      marathonPaceFinish: '马拉松配速 + 门槛收尾',
      vo2Intervals: 'VO₂max 间歇课',
      sustainedThreshold: '分段门槛耐力跑',
      peakCombo: '巅峰 M + T + M 复合课',
      intervalPlusThreshold: '间歇 + 门槛复合课',
      tempoBlock: '连续门槛节奏跑',
      taperSteady: '减量期 M 配速巩固',
      taperThreshold: '减量期门槛激活',
      raceShakeout: '赛前周唤醒跑',
      raceDay: '马拉松比赛日',
    },
    copyBtn: '复制 18 周课表',
    copiedBtn: '已复制！',
    printBtn: '打印课表',
    weekPrefix: '第',
    weeklyTotalLabel: '目标',
    q1Badge: 'Q1 · 周末',
    q2Badge: 'Q2 · 周中',
    easyPoolLabel: '弹性轻松跑池',
    suggestedSplitLabel: '推荐分配',
    raceWeekNote: '剩余跑量为比赛日前的轻松慢跑唤醒',
    restDayNote: '其余天数用于休息或交叉训练。',
    appCtaEyebrow: '第三层 · APPLE WATCH 同步',
    appCtaTitle: '不用再在手表上手动敲复杂的 Q1 / Q2 混合课。',
    appCtaDescription:
      '像 3E + 8M + 2T + 5M + 2E 这样的多段复合课在手表里手敲非常崩溃。PaceGuru 通过 WorkoutKit 将结构化配速区间直接推入 Apple Watch，并自动追踪你的累积疲劳与恢复曲线。',
    appCtaButton: '在 App Store 免费下载 PaceGuru',
    guideEyebrow: '2Q 训练法核心',
    guideTitle: '为什么灵活的 2Q 比写死 7 天的课表更实用？',
    guideParagraphs: [
      '与每天都写死里程的固定课表不同，2Q 结构每周只锁死两次最关键的质量课：Q1（周末长质量课）与 Q2（周中门槛或间歇课），其余跑量放进一个弹性的 Easy 跑量池。',
      '遇到加班、出差或身体略累时，你只需保住两次质量课并把轻松跑跑慢，就能在不破坏训练节奏的前提下完成整个 18 周周期。',
      '说明：本工具基于杰克·丹尼尔斯公开的 VDOT 配速体系与 2Q 原则，由 PaceGuru 原创算法动态生成，并非原书课表逐字拷贝。',
    ],
    faqEyebrow: '常见问题',
    faqTitle: '关于 2Q 马拉松计划的常见疑问',
    faqs: [
      {
        q: '丹尼尔斯 2Q 和汉森马拉松计划有什么区别？',
        a: '汉森采用固定的初级/高级跑量，并按目标完赛时间倒推配速；2Q 则按你的高峰周跑量灵活缩放，只锁死每周 2 次质量课 + 弹性轻松跑池，且按当前真实 VDOT 决定配速。',
      },
      {
        q: 'Q1 和 Q2 建议安排在周几？',
        a: '多数跑者会把 Q1（周末长距离质量课）放在周六或周日，把 Q2（周中门槛/间歇课）放在周二或周三，两次强度课之间至少间隔 2 天轻松跑或休息。',
      },
      {
        q: '算 VDOT 应该用目标成绩还是当前成绩？',
        a: '必须用近 4–8 周内全力完成的真实比赛成绩。用过于激进的目标成绩套配速容易导致过度疲劳，建议等新比赛验证后再上调 VDOT。',
      },
      {
        q: 'T、M、I 的比例上限是什么意思？',
        a: '为避免跑量放大时强度失控，生成器会自动把单次门槛跑（T）控制在周跑量的 10% 以内，马拉松配速（M）控制在 20% 以内，间歇跑（I）控制在 8% 以内。',
      },
    ],
    relatedTitle: '相关工具与指南',
    relatedLinks: [
      { label: 'VDOT 跑力计算器', href: '/tools/vdot/zh' },
      { label: '汉森 18 周马拉松计划', href: '/plans/hanson?lang=zh' },
      { label: '马拉松配速分段表', href: '/tools/marathon-pace-splits/zh' },
      { label: '心率区间计算器', href: '/tools/heart-rate-zones/zh' },
    ],
    footerNote: '全部计算在本地浏览器完成，无需登录。',
    footerHome: 'PaceGuru 首页',
  },
  ja: {
    metaTitle: 'ダニエルズ式 2Q マラソン練習計画ジェネレーター（無料 18週間 VDOT）｜PaceGuru',
    metaDescription:
      '無料のジャック・ダニエルズ 2Q スタイル 18週間マラソン計画作成ツール。最近のレース記録または VDOT と週間ピーク距離から E/M/T/I/R ペースと Q1/Q2 練習メニューを自動生成。',
    metaKeywords:
      'ダニエルズ 2Q, マラソン練習計画, VDOT トレーニング計画, 18週間マラソンメニュー, ランニングフォームラ',
    appName: 'PaceGuru ダニエルズ 2Q 計画ジェネレーター',
    breadcrumbTools: 'ランニングツール',
    toolName: 'ダニエルズ 2Q 計画',
    eyebrow: 'RUNNING TOOLS · 2Q PLAN GENERATOR',
    heroTitle: '今の VDOT から、柔軟な 18週間 2Q マラソン計画を作成。',
    heroDescription:
      'ジャック・ダニエルズの 2Q 理論と VDOT ペース原則に着想を得たオリジナル生成ツール。週 2 回の質的トレーニング（Q1・Q2）と、残りの自由なイージーラン距離プールを自動設計します。',
    vdotLinkLabel: 'VDOT 計算機 →',
    hansonLinkLabel: 'ハンソン式 18週プラン →',
    stepOne: '走力と週間ピーク距離を設定',
    stepOneDesc: '直近のレース記録（5K / 10K / ハーフ）または VDOT 値を直接入力してください。',
    modeRace: 'レース記録から',
    modeVdot: 'VDOT 直接入力',
    raceLabel: '対象レース距離',
    raceLabels: { '50': '5K', '100': '10K', '211': 'ハーフマラソン' },
    finishTimeLegend: '完走タイム',
    hours: '時間',
    minutes: '分',
    seconds: '秒',
    vdotInputLabel: '現在の VDOT 値（20–85）',
    computedVdotLabel: '推定 VDOT',
    predictedMarathonLabel: '予想フルマラソン',
    unitLabel: '距離単位',
    unitMi: 'マイル (mi)',
    unitKm: 'キロ (km)',
    peakLabel: '週間ピーク距離',
    runDaysLabel: '週あたりの走行日数',
    raceDateLabel: 'レース日（任意）',
    raceDateHint: '18週間のカレンダー日付を自動計算します。',
    raceDateClear: 'クリア',
    raceDayLabel: 'レース本番',
    prereqNote:
      'ヒント：18週間 2Q プランの第 1 週を始める前に、4 週間以上の安定したイージーラン（E）の基礎づくりをおすすめします。',
    invalidTitle: '記録または走行距離を確認してください',
    invalidDesc: 'VDOT 20〜85 の有効な記録とピーク距離を入力してください。',
    pacesEyebrow: 'LAYER 1 · トレーニングペース',
    pacesTitle: 'E / M / T / I / R の 5 ゾーンペース',
    pacesDesc: '下の Q1・Q2 メニューはすべてこのペースに連動しています。',
    zoneLabels: {
      E: { name: 'イージー (E)', desc: '有酸素ベース・回復' },
      M: { name: 'マラソン (M)', desc: '目標レースペース' },
      T: { name: '閾値 (T)', desc: 'ややきついテンポ' },
      I: { name: 'インターバル (I)', desc: 'VO₂max 強化' },
      R: { name: 'レペティション (R)', desc: 'スピード・経済性' },
    },
    scheduleEyebrow: 'LAYER 2 · 18週間スケジュール',
    scheduleTitle: '週 2 回の質的練習（Q1 / Q2）＋ 柔軟な E ランプール',
    scheduleDesc:
      'T ≤ 10%・M ≤ 20%・I ≤ 8% の上限ルールを守りつつ、PaceGuru 独自の 2Q 構成で 18 週間を自動生成します。',
    phaseAll: '全 18 週間',
    phaseNames: {
      base: 'フェーズ 1 · 有酸素・閾値',
      stamina: 'フェーズ 2 · スタミナ',
      peak: 'フェーズ 3 · ピーク',
      taper: 'フェーズ 4 · テーパー',
    },
    workoutTitles: {
      longAerobicBase: '有酸素ロング走（導入）',
      enduranceMarathonBlend: 'ロング走 + Mペース混合',
      longEasyWithThreshold: 'ロング走 + 閾値走',
      thresholdCruise: 'クルーズインターバル',
      marathonPaceFinish: 'Mペース + 閾値フィニッシュ',
      vo2Intervals: 'VO₂max インターバル',
      sustainedThreshold: '閾値リピート',
      peakCombo: 'ピーク M + T + M 複合走',
      intervalPlusThreshold: 'インターバル + 閾値',
      tempoBlock: '連続テンポ走',
      taperSteady: 'テーパー Mペース確認',
      taperThreshold: 'テーパー 閾値刺激',
      raceShakeout: 'レース週調整ラン',
      raceDay: 'マラソン本番',
    },
    copyBtn: '計画をコピー',
    copiedBtn: 'コピーしました！',
    printBtn: '計画を印刷',
    weekPrefix: '第',
    weeklyTotalLabel: '目標',
    q1Badge: 'Q1 · 週末',
    q2Badge: 'Q2 · 平日',
    easyPoolLabel: '自由な E ラン距離',
    suggestedSplitLabel: '配分例',
    raceWeekNote: '残りの距離はレース前の軽いジョグ',
    restDayNote: '残りの日は休養またはクロストレーニングに。',
    appCtaEyebrow: 'LAYER 3 · APPLE WATCH 連携',
    appCtaTitle: '複雑な Q1・Q2 メニューを時計に手入力する手間をゼロに。',
    appCtaDescription:
      'PaceGuru なら WorkoutKit 経由で複数ペースのワークアウトを Apple Watch にそのまま転送でき、日々の疲労度や回復トレンドも自動で追跡できます。',
    appCtaButton: 'App Store で PaceGuru を無料ダウンロード',
    guideEyebrow: '2Q 理論のポイント',
    guideTitle: '固定の 7 日表より柔軟な 2Q が続けやすい理由',
    guideParagraphs: [
      '2Q 構成は週 2 回の質的練習（Q1・Q2）だけを固定し、残りの距離はスケジュールに合わせて柔軟に配分します。',
      '本ツールはジャック・ダニエルズの公開された VDOT 理論と 2Q 原則に着想を得た PaceGuru 独自のアルゴリズムであり、書籍の表をそのまま転載したものではありません。',
    ],
    faqEyebrow: 'FAQ',
    faqTitle: '2Q マラソン計画のよくある質問',
    faqs: [
      {
        q: 'ハンソン式マラソン計画との違いは？',
        a: 'ハンソン式は固定の距離構成と目標タイム基準のペースです。2Q は自分のピーク距離に合わせて柔軟に調整でき、現在の VDOT に基づいて週 2 回の質的練習を設計します。',
      },
      {
        q: 'Q1 と Q2 は何曜日に配置するのがよいですか？',
        a: '週末（土曜・日曜）に Q1、平日（火曜・水曜）に Q2 を配置し、間に 2 日以上の E ランまたは休養を入れるのが一般的です。',
      },
      {
        q: 'VDOT には目標タイムと現在の記録のどちらを使うべき？',
        a: '直近 4〜8 週間の全力レース記録を使ってください。無理な目標タイムを使うとオーバートレーニングにつながりやすくなります。',
      },
      {
        q: 'T・M・I の上限割合はどう働きますか？',
        a: '安全に距離を伸ばすため、1 回の閾値走（T）は週間距離の 10% 以下、M は 20% 以下、I は 8% 以下に自動調整されます。',
      },
    ],
    relatedTitle: '関連ツール・ガイド',
    relatedLinks: [
      { label: 'VDOT 計算機', href: '/tools/vdot/ja' },
      { label: 'ハンソン式マラソン計画', href: '/plans/hanson?lang=en' },
      { label: 'マラソンペース表・スプリット計算機', href: '/tools/marathon-pace-splits/ja' },
      { label: '心拍数ゾーン計算機', href: '/tools/heart-rate-zones/ja' },
    ],
    footerNote: '計算はブラウザ内で完結し、ログインは不要です。',
    footerHome: 'PaceGuru ホーム',
  },
};

export function getDaniels2QCopy(locale = 'en') {
  const safeLocale = isSupportedLocale(locale) ? locale : 'en';
  return COPY[safeLocale] || COPY.en;
}

export function getDaniels2QMetadata(locale = 'en') {
  const safeLocale = isSupportedLocale(locale) ? locale : 'en';
  const copy = getDaniels2QCopy(safeLocale);
  const canonicalUrl = absoluteUrl(daniels2QPath(safeLocale));

  return {
    title: copy.metaTitle,
    description: copy.metaDescription,
    keywords: copy.metaKeywords,
    alternates: {
      canonical: canonicalUrl,
      languages: daniels2QLanguageAlternates(),
    },
    openGraph: {
      title: copy.metaTitle,
      description: copy.metaDescription,
      url: canonicalUrl,
      siteName: 'PaceGuru',
      images: [
        {
          url: absoluteUrl(ogImagePath(safeLocale)),
          width: 1200,
          height: 630,
          alt: copy.metaTitle,
        },
      ],
      locale: OG_LOCALE_BY_LOCALE[safeLocale] || OG_LOCALE_BY_LOCALE.en,
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: copy.metaTitle,
      description: copy.metaDescription,
      images: [absoluteUrl(ogImagePath(safeLocale))],
      creator: '@paceguru',
    },
    other: {
      'apple-itunes-app': `app-id=${APP_STORE_APP_ID}`,
    },
  };
}

export function getDaniels2QJsonLd(locale = 'en') {
  const safeLocale = isSupportedLocale(locale) ? locale : 'en';
  const copy = getDaniels2QCopy(safeLocale);
  const pageUrl = absoluteUrl(daniels2QPath(safeLocale));

  const webAppSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: copy.appName,
    applicationCategory: 'HealthApplication',
    operatingSystem: 'Any',
    url: pageUrl,
    inLanguage: getHreflang(safeLocale),
    description: copy.metaDescription,
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: safeLocale === 'zh' ? 'CNY' : safeLocale === 'ja' ? 'JPY' : 'USD',
    },
    isPartOf: {
      '@type': 'WebSite',
      name: 'PaceGuru',
      url: SITE_URL,
    },
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    inLanguage: getHreflang(safeLocale),
    mainEntity: copy.faqs.map((item) => ({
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
        item: `${SITE_URL}/${safeLocale}`,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: copy.toolName,
        item: pageUrl,
      },
    ],
  };

  return [webAppSchema, faqSchema, breadcrumbSchema];
}
