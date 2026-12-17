'use client';

import { useEffect, useMemo, useState } from 'react';
import { getAppStoreUrl } from '../lib/app-store';

/**
 * 移动端底部粘性下载条。
 * 只在用户向下滚动一段后出现（避免遮挡 hero 首屏），可关闭；
 * 博客长文里用户在文章中部被说服时也能随时点下载。
 */
export default function MobileStickyCTA({ locale, placement = 'sticky', title, action }) {
  const [visible, setVisible] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  const texts = {
    en: { title: 'Train smarter with PaceGuru', action: 'Get the app' },
    zh: { title: '用 PaceGuru 跑得更明白', action: '免费下载' },
    ja: { title: 'PaceGuruで賢く走る', action: '無料で入手' },
  };
  const t = texts[locale] || texts.en;
  const resolvedTitle = title || t.title;
  const resolvedAction = action || t.action;

  const appStoreUrl = useMemo(
    () => getAppStoreUrl({ locale, placement }),
    [locale, placement]
  );

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 600);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (dismissed || !visible) {
    return null;
  }

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 md:hidden border-t border-white/10 bg-[#111]/95 backdrop-blur px-4 py-3 flex items-center gap-3">
      <div className="flex-1 min-w-0">
        <div className="text-sm font-semibold text-white truncate">{resolvedTitle}</div>
      </div>
      <a
        href={appStoreUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="flex-shrink-0 inline-flex items-center gap-2 bg-white text-black font-bold rounded-xl px-4 py-2 text-sm active:scale-95 transition-transform"
      >
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
          <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
        </svg>
        {resolvedAction}
      </a>
      <button
        type="button"
        onClick={() => setDismissed(true)}
        aria-label="Close"
        className="flex-shrink-0 w-8 h-8 -mr-1 flex items-center justify-center text-gray-500 hover:text-white"
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
    </div>
  );
}
