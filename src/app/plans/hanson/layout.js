import React from 'react';
import { absoluteUrl } from '../../../lib/site';

// Generate metadata for Hanson plan page
export async function generateMetadata({ searchParams }) {
  // Next 15 里 layout 的 searchParams 是 Promise，需要 await
  const query = (await searchParams) || {};
  const lang = query.lang === 'zh' ? 'zh' : 'en';

  const texts = {
    zh: {
      title: "汉森马拉松训练法配速计算器 - PaceGuru",
      description: "根据您的马拉松目标生成汉森马拉松训练计划。专业的 18 周马拉松训练计划，包括有氧跑、节奏跑、长距离跑和速度训练。"
    },
    en: {
      title: "Hanson Marathon Method Pace Calculator - PaceGuru",
      description: "Generate your Hanson Marathon Method training plan based on your marathon goal. Professional 18-week marathon training plan with aerobic, tempo, long distance, and speed workouts."
    }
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
          url: absoluteUrl('/ograph.png'),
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
      images: [absoluteUrl('/ograph.png')],
    },
  };
}

export default function HansonLayout({ children }) {
  return children;
}
