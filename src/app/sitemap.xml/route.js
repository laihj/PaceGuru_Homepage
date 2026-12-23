import { getBlogPosts, getPostBySlug } from '../../lib/posts';
import { getAboutContent } from '../../lib/about';
import { SITE_URL } from '../../lib/site';
import { getHreflang } from '../../lib/i18n';

export async function GET() {
  const baseUrl = SITE_URL;
  const locales = ['en', 'zh', 'ja'];
  
  // Build the sitemap XML
  let sitemap = '<?xml version="1.0" encoding="UTF-8"?>\n';
  sitemap += '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n';
  
  // Helper function to format date to YYYY-MM-DD
  const formatDate = (dateString) => {
    if (!dateString) return new Date().toISOString().split('T')[0];
    
    // Handle both YYYY-MM-DD and YYYY-MM-DD HH:MM:SS formats
    const date = new Date(dateString);
    if (isNaN(date.getTime())) {
      return new Date().toISOString().split('T')[0];
    }
    
    return date.toISOString().split('T')[0];
  };

  // Helper function to add URLs to sitemap
  const addUrl = (loc, lastmod, changefreq = 'weekly', priority = '0.8', alternateUrls = {}) => {
    const formattedDate = formatDate(lastmod);
    sitemap += '  <url>\n';
    sitemap += `    <loc>${loc}</loc>\n`;
    sitemap += `    <lastmod>${formattedDate}</lastmod>\n`;
    sitemap += `    <changefreq>${changefreq}</changefreq>\n`;
    sitemap += `    <priority>${priority}</priority>\n`;
    
    Object.entries(alternateUrls).forEach(([locale, alternateUrl]) => {
      sitemap += `    <xhtml:link rel="alternate" hreflang="${locale}" href="${alternateUrl}" />\n`;
    });
    sitemap += '  </url>\n';
  };
  
  // hreflang 用 zh-CN，并补 x-default 指向英文版
  const alternatesFor = (pathForLocale) => ({
    ...Object.fromEntries(
      locales.map(locale => [getHreflang(locale), pathForLocale(locale)])
    ),
    'x-default': pathForLocale('en'),
  });

  const homeAlternates = alternatesFor(locale => `${baseUrl}/${locale}`);
  const aboutAlternates = alternatesFor(locale => `${baseUrl}/about/${locale}`);
  const blogAlternates = alternatesFor(locale => `${baseUrl}/blog/${locale}`);

  // Add homepage URLs
  locales.forEach(locale => {
    const homeUrl = `${baseUrl}/${locale}`;
    addUrl(homeUrl, new Date().toISOString().split('T')[0], 'daily', '1.0', homeAlternates);
  });
  
  // Add about page URLs
  locales.forEach(locale => {
    const aboutUrl = `${baseUrl}/about/${locale}`;
    const aboutContent = getAboutContent(locale);
    const lastmod = formatDate(aboutContent?.frontmatter?.date);
    addUrl(aboutUrl, lastmod, 'monthly', '0.8', aboutAlternates);
  });
  
  // Add blog listing URLs
  locales.forEach(locale => {
    const blogUrl = `${baseUrl}/blog/${locale}`;
    const posts = getBlogPosts(locale);
    const latestPost = posts[0];
    const lastmod = formatDate(latestPost?.frontmatter?.date);
    addUrl(blogUrl, lastmod, 'weekly', '0.9', blogAlternates);
  });
  
  // Add individual blog post URLs
  locales.forEach(locale => {
    const posts = getBlogPosts(locale);
    posts.forEach(post => {
      const postUrl = `${baseUrl}/blog/${locale}/${post.slug}`;
      const availableLocales = locales.filter(availableLocale =>
        getPostBySlug('blog', availableLocale, post.slug)
      );
      const postAlternates = Object.fromEntries(
        availableLocales.map(availableLocale => [
          getHreflang(availableLocale),
          `${baseUrl}/blog/${availableLocale}/${post.slug}`,
        ])
      );
      postAlternates['x-default'] = availableLocales.includes('en')
        ? `${baseUrl}/blog/en/${post.slug}`
        : postUrl;
      addUrl(postUrl, post.frontmatter.date, 'monthly', '0.7', postAlternates);
    });
  });

  // Hansons 马拉松计划落地页（补齐中英 hreflang 与较高权重）
  addUrl(`${baseUrl}/plans/hanson`, new Date().toISOString().split('T')[0], 'monthly', '0.8', {
    en: `${baseUrl}/plans/hanson?lang=en`,
    'zh-CN': `${baseUrl}/plans/hanson?lang=zh`,
    'x-default': `${baseUrl}/plans/hanson?lang=en`,
  });

  // 免费跑步 SEO 工具（心率区间计算器 / 马拉松配速分段表 / VDOT 跑力计算器）
  const today = new Date().toISOString().split('T')[0];
  for (const toolSlug of ['heart-rate-zones', 'marathon-pace-splits', 'vdot', 'daniels-2q']) {
    const toolAlternates = alternatesFor(locale => `${baseUrl}/tools/${toolSlug}/${locale}`);
    locales.forEach(locale => {
      addUrl(`${baseUrl}/tools/${toolSlug}/${locale}`, today, 'monthly', '0.9', toolAlternates);
    });
  }

  // 英文商业意图专题页
  addUrl(`${baseUrl}/training-load-apple-watch`, today, 'monthly', '0.9');
  addUrl(`${baseUrl}/apple-watch-vs-garmin-for-running`, today, 'monthly', '0.9');
  addUrl(`${baseUrl}/best-running-apps-for-apple-watch`, today, 'monthly', '0.9');

  sitemap += '</urlset>';
  
  return new Response(sitemap, {
    headers: {
      'Content-Type': 'application/xml',
    },
  });
}
