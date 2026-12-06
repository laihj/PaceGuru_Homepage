// 支持的语言列表
export const SUPPORTED_LOCALES = ['en', 'zh', 'ja'];
export const DEFAULT_LOCALE = 'en';

export function isSupportedLocale(locale) {
  return SUPPORTED_LOCALES.includes(locale);
}

// hreflang / OpenGraph 使用带地区的语言标签，页面内统一从这里取，避免
// 有的页面写 zh、有的写 zh-CN 导致同一页面出现两套 hreflang。
export const HREFLANG_BY_LOCALE = {
  en: 'en',
  zh: 'zh-CN',
  ja: 'ja',
};

export const OG_LOCALE_BY_LOCALE = {
  en: 'en_US',
  zh: 'zh_CN',
  ja: 'ja_JP',
};

export function getHreflang(locale) {
  return HREFLANG_BY_LOCALE[locale] || HREFLANG_BY_LOCALE.en;
}

// 语言名称映射
export const LOCALE_NAMES = {
  'en': 'English',
  'zh': '中文',
  'ja': '日本語'
};

// 从客户端检测语言
export function detectLocaleFromBrowser() {
  if (typeof window === 'undefined') return DEFAULT_LOCALE;
  
  try {
    const languages = navigator.languages || [navigator.language];
    
    for (const language of languages) {
      const locale = language.toLowerCase();
      
      // 精确匹配
      if (SUPPORTED_LOCALES.includes(locale)) {
        return locale;
      }
      
      // 语言代码匹配
      const langCode = locale.split('-')[0];
      if (SUPPORTED_LOCALES.includes(langCode)) {
        return langCode;
      }
    }
    
    return DEFAULT_LOCALE;
  } catch (error) {
    console.error('Error detecting browser locale:', error);
    return DEFAULT_LOCALE;
  }
}

// 从localStorage获取用户选择的语言
export function getStoredLocale() {
  if (typeof window === 'undefined') return null;
  
  try {
    return localStorage.getItem('preferred-locale');
  } catch (error) {
    return null;
  }
}

// 存储用户选择的语言
export function setStoredLocale(locale) {
  if (typeof window === 'undefined') return;
  
  try {
    if (SUPPORTED_LOCALES.includes(locale)) {
      localStorage.setItem('preferred-locale', locale);
      // 同时写 cookie，让 middleware 在 /、/about、/blog 做服务端语言跳转时能读到
      document.cookie = `preferred-locale=${locale}; path=/; max-age=31536000; SameSite=Lax`;
    }
  } catch (error) {
    console.error('Error storing locale:', error);
  }
}

// 获取最佳语言（优先级：用户存储 > 浏览器检测 > 默认）
export function getBestLocale() {
  const stored = getStoredLocale();
  if (stored && SUPPORTED_LOCALES.includes(stored)) {
    return stored;
  }
  
  return detectLocaleFromBrowser();
}

// 构建带语言的URL
export function buildLocalizedUrl(path, locale) {
  // 移除开头的斜杠
  const cleanPath = path.replace(/^\/+/, '');
  
  // 如果路径已经包含语言，替换它
  const pathParts = cleanPath.split('/');
  if (SUPPORTED_LOCALES.includes(pathParts[0])) {
    pathParts[0] = locale;
    return '/' + pathParts.join('/');
  }
  
  // 否则添加语言前缀
  if (cleanPath) {
    return `/${locale}/${cleanPath}`;
  } else {
    return `/${locale}`;
  }
}

// 从URL中提取当前语言
export function extractLocaleFromPath(pathname) {
  const pathParts = pathname.split('/').filter(Boolean);
  
  // 处理 /tools/<slug>/<locale> 格式
  if (pathParts.length >= 3 && pathParts[0] === 'tools' && SUPPORTED_LOCALES.includes(pathParts[2])) {
    return pathParts[2];
  }

  // 处理 /blog/locale 和 /about/locale 格式
  if (pathParts.length >= 2) {
    if ((pathParts[0] === 'blog' || pathParts[0] === 'about') && SUPPORTED_LOCALES.includes(pathParts[1])) {
      return pathParts[1];
    }
  }
  
  // 处理 /locale 格式
  const firstPart = pathParts[0];
  if (SUPPORTED_LOCALES.includes(firstPart)) {
    return firstPart;
  }
  
  return DEFAULT_LOCALE;
}
