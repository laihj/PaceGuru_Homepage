export const SITE_URL = 'https://paceguru.app';

export function ogImagePath(locale = 'en') {
  if (locale === 'zh') return '/ograph-zh.png';
  if (locale === 'ja') return '/ograph-ja.png';
  return '/ograph.png';
}

export function absoluteUrl(pathname = '/') {
  if (pathname.startsWith('http://') || pathname.startsWith('https://')) {
    return pathname;
  }

  const normalizedPath = pathname.startsWith('/') ? pathname : `/${pathname}`;
  return new URL(normalizedPath, `${SITE_URL}/`).toString();
}
