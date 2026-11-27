export const APP_STORE_APP_ID = '6468926049';

// 语言 → Apple 店面。页面语言与应用商店语言保持一致，
// 避免所有用户都被带到 /us 英文店面。
const STOREFRONT_BY_LOCALE = {
  en: 'us',
  zh: 'cn',
  ja: 'jp',
};

/**
 * 构建 App Store 下载链接。
 * placement 会写入 Apple 的 `ct`（campaign token），
 * 用于区分首页、博客文末、粘性条等入口的转化效果。
 * 注意：在没有真实 affiliate `pt` 之前不要带 pt 参数。
 */
export function getAppStoreUrl({ locale = 'en', placement = 'website' } = {}) {
  const storefront = STOREFRONT_BY_LOCALE[locale] || 'us';
  const url = new URL(`https://apps.apple.com/${storefront}/app/paceguru/id${APP_STORE_APP_ID}`);
  url.searchParams.set('ct', placement);
  url.searchParams.set('mt', '8'); // 8 = website
  return url.toString();
}
