import { DEFAULT_VDOT_LOCALE, VDOT_LOCALES, getVdotCopy, vdotPath } from './vdot-i18n.js';
import { APP_STORE_APP_ID } from './app-store.js';
import { absoluteUrl, ogImagePath } from './site.js';

export const VDOT_SITE_URL = 'https://vdot.paceguru.app';

const openGraphLocales = { zh: 'zh_CN', en: 'en_US', ja: 'ja_JP' };
const hreflangLocales = { zh: 'zh-CN', en: 'en', ja: 'ja' };

export function vdotUrl(locale = DEFAULT_VDOT_LOCALE) {
  return new URL(vdotPath(locale), `${VDOT_SITE_URL}/`).toString();
}

export function vdotLanguageAlternates() {
  return Object.fromEntries([
    ...VDOT_LOCALES.map((locale) => [hreflangLocales[locale], vdotUrl(locale)]),
    ['x-default', vdotUrl(DEFAULT_VDOT_LOCALE)],
  ]);
}

export function getVdotMetadata(locale = DEFAULT_VDOT_LOCALE) {
  const copy = getVdotCopy(locale);
  const title = locale === 'zh'
    ? '免费 VDOT 跑力计算器（丹尼尔斯等效成绩预测）｜PaceGuru'
    : locale === 'ja'
      ? '無料 VDOT 計算機・マラソン予想タイム（ダニエルズ式）｜PaceGuru'
      : 'Free VDOT Calculator & Race Predictor (Jack Daniels)';
  const description = locale === 'zh'
    ? '免费在线丹尼尔斯 VDOT 跑力计算器：输入 1 英里至全马近期成绩，立即换算 VDOT 跑力值及 5K、10K、半马与全程马拉松等效完赛时间与配速。'
    : locale === 'ja'
      ? '無料のジャック・ダニエルズ VDOT 計算機。5K・10K・ハーフ・フルマラソンの記録から VDOT 値と各距離の予想完走タイム・平均ペースを即座に換算。'
      : 'Free Jack Daniels VDOT running calculator. Enter a 1-mile to marathon race time to get your VDOT score and equivalent 5K, 10K, half & full marathon paces.';

  return {
    metadataBase: new URL(VDOT_SITE_URL),
    title,
    description,
    alternates: {
      canonical: vdotPath(locale),
      languages: vdotLanguageAlternates(),
    },
    openGraph: {
      title,
      description,
      url: vdotUrl(locale),
      siteName: 'PaceGuru',
      images: [
        {
          url: absoluteUrl(ogImagePath(locale)),
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
      locale: openGraphLocales[locale] || openGraphLocales[DEFAULT_VDOT_LOCALE],
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [absoluteUrl(ogImagePath(locale))],
      creator: '@paceguru',
    },
    robots: {
      index: true,
      follow: true,
    },
    other: {
      'apple-itunes-app': `app-id=${APP_STORE_APP_ID}`,
      'application-name': 'PaceGuru VDOT Calculator',
      'content-language': locale,
      'x-vdot-locale-name': copy.localeName,
    },
  };
}

export function getVdotJsonLd(locale = DEFAULT_VDOT_LOCALE) {
  const copy = getVdotCopy(locale);
  return {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: locale === 'ja' ? 'PaceGuru VDOT 計算機' : locale === 'en' ? 'PaceGuru VDOT Calculator' : 'PaceGuru VDOT 计算器',
    applicationCategory: 'HealthApplication',
    operatingSystem: 'Any',
    url: vdotUrl(locale),
    inLanguage: locale === 'zh' ? 'zh-CN' : locale,
    description: copy.heroDescription,
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: locale === 'zh' ? 'CNY' : locale === 'ja' ? 'JPY' : 'USD',
    },
    isPartOf: {
      '@type': 'WebSite',
      name: 'PaceGuru',
      url: 'https://paceguru.app/',
    },
  };
}

export function getVdotSchemas(locale = DEFAULT_VDOT_LOCALE) {
  const copy = getVdotCopy(locale);
  const pageUrl = vdotUrl(locale);

  const webAppSchema = getVdotJsonLd(locale);

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    inLanguage: locale === 'zh' ? 'zh-CN' : locale,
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
        item: copy.brandHomeUrl,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: copy.eyebrow,
        item: pageUrl,
      },
    ],
  };

  return [webAppSchema, faqSchema, breadcrumbSchema];
}
