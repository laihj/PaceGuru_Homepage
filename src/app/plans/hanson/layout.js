import React from 'react';
import { SITE_URL, absoluteUrl, ogImagePath } from '../../../lib/site';

const HANSON_FAQS = [
  {
    q: 'How does the Hansons Marathon Pace Calculator work?',
    a: 'Select your target marathon finish time and plan level (Beginner or Advanced). The calculator uses the Hansons Marathon Method pace chart to generate your exact Easy, Long Run (LSD), Marathon Tempo, Strength, and Speed paces along with an 18-week schedule.',
  },
  {
    q: 'Why is the longest run in the Hansons Marathon Method 16 miles?',
    a: 'The Hansons method relies on cumulative fatigue across 6 days of running per week rather than a single 20-mile exhaustion run, so the 16-mile peak long run simulates running the final 16 miles of a marathon on already-tired legs.',
  },
  {
    q: 'What is the difference between the Hansons Beginner and Advanced 18-week plans?',
    a: 'Both plans span 18 weeks and follow the same intensity structure. The Beginner plan starts with lower weekly mileage and builds aerobic base before introducing speed work, while the Advanced plan ramps up weekly volume earlier and introduces Strength and Speed workouts sooner.',
  },
  {
    q: 'How do I sync my Hansons marathon workouts to Apple Watch?',
    a: 'You can use the free web calculator to pick your goal pace and preview all 18 weeks, or open PaceGuru on iPhone to push structured workouts and target pace zones directly to Apple Watch via WorkoutKit.',
  },
];

// Generate metadata for Hanson plan page
export async function generateMetadata({ searchParams }) {
  // Next 15 里 layout 的 searchParams 是 Promise，需要 await
  const query = (await searchParams) || {};
  const lang = query.lang === 'zh' ? 'zh' : 'en';

  const texts = {
    zh: {
      title: '汉森马拉松配速计算器（免费 18 周训练计划）- PaceGuru',
      description:
        '免费汉森马拉松训练法配速计算器：输入目标完赛时间，立即算出轻松跑、节奏跑、力量跑、间歇与长距离配速，一键生成 18 周初级/高级完整课表。',
    },
    en: {
      title: 'Hansons Marathon Pace Calculator (Free 18-Week Plan)',
      description:
        'Free Hansons Marathon Method pace calculator. Enter your goal time to get exact Easy, Tempo, Strength, Speed & Long Run paces plus a full 18-week Beginner & Advanced schedule.',
    },
  };

  const t = texts[lang] || texts.en;
  const canonicalUrl = absoluteUrl('/plans/hanson');

  return {
    title: t.title,
    description: t.description,
    alternates: {
      canonical: canonicalUrl,
      languages: {
        en: `${canonicalUrl}?lang=en`,
        'zh-CN': `${canonicalUrl}?lang=zh`,
        'x-default': `${canonicalUrl}?lang=en`,
      },
    },
    openGraph: {
      title: t.title,
      description: t.description,
      url: `${canonicalUrl}?lang=${lang}`,
      siteName: 'PaceGuru',
      type: 'website',
      images: [
        {
          url: absoluteUrl(ogImagePath(lang)),
          width: 1200,
          height: 630,
          alt: t.title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: t.title,
      description: t.description,
      images: [absoluteUrl(ogImagePath(lang))],
    },
  };
}

export default function HansonLayout({ children }) {
  const pageUrl = absoluteUrl('/plans/hanson');

  const webAppSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'Hansons Marathon Pace Calculator',
    description:
      'Free Hansons Marathon Method pace calculator. Enter your goal time to get exact Easy, Tempo, Strength, Speed & Long Run paces plus a full 18-week Beginner & Advanced schedule.',
    url: pageUrl,
    applicationCategory: 'HealthApplication',
    operatingSystem: 'Any',
    inLanguage: ['en', 'zh-CN'],
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },
    author: {
      '@type': 'Organization',
      name: 'PaceGuru',
      url: SITE_URL,
    },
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
        name: 'Hansons Marathon Pace Calculator',
        item: pageUrl,
      },
    ],
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: HANSON_FAQS.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webAppSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      {children}
    </>
  );
}
