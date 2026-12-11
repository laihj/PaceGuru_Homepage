import { NextResponse } from 'next/server';
import { reportA7sCrawler } from './lib/a7s';

const SUPPORTED_LOCALES = ['en', 'zh', 'ja'];
// 不带语言前缀的入口页，按语言偏好 307 到对应语言版本
const LOCALIZABLE_PATHS = new Set([
  '/',
  '/about',
  '/blog',
  '/tools/heart-rate-zones',
  '/tools/marathon-pace-splits',
]);

// 语言优先级：用户手动选过的 cookie > Accept-Language > 英文
function pickLocale(request) {
  const cookieLocale = request.cookies.get('preferred-locale')?.value;
  if (SUPPORTED_LOCALES.includes(cookieLocale)) {
    return cookieLocale;
  }

  const acceptLanguage = request.headers.get('accept-language') || '';
  for (const part of acceptLanguage.split(',')) {
    const tag = part.split(';')[0].trim().toLowerCase();
    if (!tag) continue;
    if (tag.startsWith('zh')) return 'zh';
    if (tag.startsWith('ja')) return 'ja';
    if (tag.startsWith('en')) return 'en';
  }

  return 'en';
}

// 把当前请求的 pathname 注入到 request header，让根 layout 能据此设置 <html lang>；
// 同时处理 /、/about、/blog 的语言跳转（服务端 307，比客户端跳转更利于收录）。
// （根 layout 是所有路由的公共祖先，无法直接拿到 [locale] 子段参数）
export function middleware(request, event) {
  const requestHeaders = new Headers(request.headers);
  requestHeaders.set('x-pathname', request.nextUrl.pathname);

  let response;
  const hostname = (request.headers.get('host') || '').split(':')[0].toLowerCase();
  if (hostname === 'vdot.paceguru.app') {
    requestHeaders.set('x-vdot-site', '1');
    const localeMatch = request.nextUrl.pathname.match(/^\/(en|zh|ja)$/);
    const locale = localeMatch?.[1] || 'zh';
    requestHeaders.set('x-vdot-locale', locale);

    if (request.nextUrl.pathname === '/') {
      const url = request.nextUrl.clone();
      url.pathname = '/vdot';
      response = NextResponse.rewrite(url, { request: { headers: requestHeaders } });
    } else if (localeMatch || request.nextUrl.pathname === '/robots.txt' || request.nextUrl.pathname === '/sitemap.xml') {
      const url = request.nextUrl.clone();
      url.pathname = `/vdot${request.nextUrl.pathname}`;
      response = NextResponse.rewrite(url, { request: { headers: requestHeaders } });
    }
  } else if (LOCALIZABLE_PATHS.has(request.nextUrl.pathname)) {
    const locale = pickLocale(request);
    const url = request.nextUrl.clone();
    url.pathname = `${request.nextUrl.pathname === '/' ? '' : request.nextUrl.pathname}/${locale}`;
    response = NextResponse.redirect(url, {
      status: 307,
      headers: {
        'Vary': 'Accept-Language, Cookie',
      },
    });
  }

  if (!response) {
    response = NextResponse.next({
      request: { headers: requestHeaders },
    });
  }

  reportA7sCrawler({ request, response, event });
  return response;
}

export const config = {
  // 匹配所有路由，但排除 Next 内部资产、API、静态文件
  matcher: ['/((?!_next/static|_next/image|favicon.ico|api/).*)'],
};
