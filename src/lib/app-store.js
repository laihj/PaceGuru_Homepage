export const APP_STORE_APP_ID = '6468926049';
export const APP_STORE_PROVIDER_TOKEN = '511549';

/**
 * 构建 Apple App Store Connect 官方 Campaign 归因链接：
 * https://apps.apple.com/app/apple-store/id6468926049?pt=511549&ct=<placement>&mt=8
 * 不限定国家 storefront，由 Apple 自动按用户账号所在区路由；
 * 仍可通过参数 providerToken 或环境变量 NEXT_PUBLIC_APP_STORE_PT 覆盖默认 pt。
 */
export function getAppStoreUrl({ locale = 'en', placement = 'website', providerToken } = {}) {
  void locale;
  const url = new URL(`https://apps.apple.com/app/apple-store/id${APP_STORE_APP_ID}`);
  const pt = (providerToken ?? process.env.NEXT_PUBLIC_APP_STORE_PT ?? APP_STORE_PROVIDER_TOKEN).trim();
  if (pt) {
    url.searchParams.set('pt', pt);
  }
  url.searchParams.set('ct', placement);
  url.searchParams.set('mt', '8'); // 8 = website
  return url.toString();
}
