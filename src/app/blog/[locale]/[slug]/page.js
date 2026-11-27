import Link from 'next/link';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { getPostBySlug, getBlogPosts, getAdjacentPosts, getRelatedPosts } from '../../../../lib/posts';
import { notFound } from 'next/navigation';
import BlogNavigation from '../../../../components/BlogNavigation';
import AppStoreDownload from '../../../../components/AppStoreDownload';
import MobileStickyCTA from '../../../../components/MobileStickyCTA';
import LanguageSwitcher from '../../../../components/LanguageSwitcher';
import { isSupportedLocale, SUPPORTED_LOCALES, getHreflang, OG_LOCALE_BY_LOCALE } from '../../../../lib/i18n';
import { SITE_URL, absoluteUrl } from '../../../../lib/site';

// 长文正文中段插入下载 CTA：把 markdown 按二级标题切成若干段，
// 只有 >= 3 段（即至少 2 个完整章节）才插，避免短文被 CTA 打断。
function splitArticleForCta(content) {
  const sections = content.split(/\n(?=## )/);
  if (sections.length < 3) return null;
  return {
    before: sections.slice(0, 2).join('\n'),
    after: sections.slice(2).join('\n'),
  };
}

// 正文/中段拆分后需要渲染两次，组件映射提到模块级复用。
const markdownComponents = {
  h1: ({ children }) => <h1 className="text-3xl font-bold text-white mb-6">{children}</h1>,
  h2: ({ children }) => <h2 className="text-2xl font-semibold text-white mb-4 mt-8">{children}</h2>,
  h3: ({ children }) => <h3 className="text-xl font-semibold text-white mb-3 mt-6">{children}</h3>,
  p: ({ children }) => <p className="text-gray-300 mb-4 leading-relaxed">{children}</p>,
  a: ({ href, children }) => <a href={href} className="text-[#8172AD] hover:underline">{children}</a>,
  ul: ({ children }) => <ul className="list-disc pl-6 mb-4 text-gray-300">{children}</ul>,
  ol: ({ children }) => <ol className="list-decimal pl-6 mb-4 text-gray-300">{children}</ol>,
  li: ({ children }) => <li className="mb-2">{children}</li>,
  blockquote: ({ children }) => <blockquote className="border-l-4 border-[#8172AD] pl-4 italic text-gray-400 my-4">{children}</blockquote>,
  img: ({ src, alt }) => {
    const altText = alt || src?.split('/').pop()?.split('.')[0].replace(/[-_]/g, ' ') || 'PaceGuru running app screenshot';
    return <img src={src} alt={altText} className="w-4/5 max-w-full h-auto mx-auto block border border-white/10 rounded-lg" loading="lazy" decoding="async" />;
  },
  code: ({ inline, children }) => inline
    ? <code className="bg-white/10 px-2 py-1 rounded text-sm">{children}</code>
    : <code className="block bg-white/10 p-4 rounded text-sm overflow-x-auto">{children}</code>,
  table: ({ children }) => <div className="overflow-x-auto my-6"><table className="min-w-full border border-white/10 text-gray-300">{children}</table></div>,
  thead: ({ children }) => <thead className="bg-white/5">{children}</thead>,
  th: ({ children }) => <th className="border border-white/10 px-4 py-2 text-left font-semibold text-white">{children}</th>,
  td: ({ children }) => <td className="border border-white/10 px-4 py-2">{children}</td>,
};

export async function generateMetadata({ params }) {
  const { locale, slug } = await params;
  const post = getPostBySlug('blog', locale, slug);
  
  if (!post) {
    return {
      title: 'Post Not Found',
      description: 'The requested blog post could not be found.'
    };
  }

  const title = post.frontmatter.title;
  const description = post.frontmatter.excerpt || post.content.substring(0, 160).replace(/[#*`]/g, '').trim();
  const canonicalUrl = absoluteUrl(`/blog/${locale}/${slug}`);
  const imageUrl = absoluteUrl(post.frontmatter.featuredImage || '/ograph.png');
  const availableLocales = SUPPORTED_LOCALES.filter(
    (availableLocale) => getPostBySlug('blog', availableLocale, slug)
  );
  const alternateLanguages = Object.fromEntries(
    availableLocales.map((availableLocale) => [
      getHreflang(availableLocale),
      absoluteUrl(`/blog/${availableLocale}/${slug}`),
    ])
  );
  // x-default 指向英文版；没有英文版时回退当前页
  alternateLanguages['x-default'] = absoluteUrl(
    `/blog/${availableLocales.includes('en') ? 'en' : locale}/${slug}`
  );

  return {
    title: `${title} - PaceGuru Blog`,
    description: description,
    alternates: {
      canonical: canonicalUrl,
      languages: alternateLanguages,
      types: {
        'application/rss+xml': absoluteUrl('/feed.xml'),
      },
    },
    openGraph: {
      title: title,
      description: description,
      url: canonicalUrl,
      siteName: 'PaceGuru',
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: title,
        }
      ],
      locale: OG_LOCALE_BY_LOCALE[locale] || OG_LOCALE_BY_LOCALE.en,
      type: 'article',
      publishedTime: post.frontmatter.date,
      authors: ['PaceGuru Team'],
      section: post.frontmatter.category || 'General',
      tags: post.frontmatter.tags || [],
    },
    twitter: {
      card: 'summary_large_image',
      title: title,
      description: description,
      images: [imageUrl],
      creator: '@paceguru',
    },
    keywords: [
      'Apple Watch running',
      'running app',
      'pace tracking',
      ...(post.frontmatter.tags || []),
      ...(post.frontmatter.keywords || [])
    ].join(', '),
  };
}

export default async function BlogPost({ params }) {
  const { locale, slug } = await params;

  if (!isSupportedLocale(locale)) {
    notFound();
  }

  const post = getPostBySlug('blog', locale, slug);
  
  if (!post) {
    notFound();
  }

  const canonicalUrl = absoluteUrl(`/blog/${locale}/${slug}`);

  // Get adjacent posts for navigation
  const { previousPost, nextPost } = getAdjacentPosts('blog', locale, slug);
  
  // Get posts from the same day in previous years
  const relatedPosts = getRelatedPosts('blog', locale, slug);
  const availableLocales = SUPPORTED_LOCALES.filter((availableLocale) =>
    getPostBySlug('blog', availableLocale, slug)
  );

  // 本地化文本
  const texts = {
    en: {
      home: 'Home',
      about: 'About',
      backToBlog: '← Back to Blog'
    },
    zh: {
      home: '首页',
      about: '关于',
      backToBlog: '← 返回博客'
    },
    ja: {
      home: 'ホーム',
      about: 'About',
      backToBlog: '← ブログに戻る'
    }
  };

  const t = texts[locale] || texts.en;

  // Get full image URL for schema
  const getImageUrl = (imgPath) => {
    return absoluteUrl(imgPath || '/ograph.png');
  };

  const imageUrl = getImageUrl(post.frontmatter.featuredImage);

  // Generate article schema JSON-LD
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.frontmatter.title,
    description: post.frontmatter.excerpt || post.content.substring(0, 160).replace(/[#*`]/g, '').trim(),
    image: imageUrl,
    datePublished: post.frontmatter.date,
    dateModified: post.frontmatter.date,
    inLanguage: getHreflang(locale),
    author: {
      '@type': 'Organization',
      name: 'PaceGuru Team',
      url: absoluteUrl(`/about/${locale}`),
    },
    publisher: {
      '@type': 'Organization',
      name: 'PaceGuru',
      url: SITE_URL,
      logo: {
        '@type': 'ImageObject',
        url: absoluteUrl('/ograph.png'),
        width: 1200,
        height: 630,
      },
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': canonicalUrl,
    },
    articleSection: post.frontmatter.category || 'General',
    keywords: [
      'Apple Watch running',
      'running app',
      'pace tracking',
      ...(post.frontmatter.tags || [])
    ].filter(Boolean).join(', '),
  };

  // Breadcrumb：让搜索结果展示 首页 › 博客 › 文章 的路径
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: t.home,
        item: absoluteUrl(locale === 'en' ? '/' : `/${locale}`),
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Blog',
        item: absoluteUrl(`/blog/${locale}`),
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: post.frontmatter.title,
        item: canonicalUrl,
      },
    ],
  };

  // 正文中段 CTA（仅长文），文案随语言
  const inlineCtaText = {
    en: 'Want this on your wrist? PaceGuru runs right on Apple Watch.',
    zh: '想在手腕上试试？PaceGuru 直接运行在 Apple Watch 上。',
    ja: 'Apple Watchで試してみませんか？PaceGuruはApple Watchに対応しています。',
  }[locale] || 'Want this on your wrist? PaceGuru runs right on Apple Watch.';
  const ctaSplit = splitArticleForCta(post.content);

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(articleSchema, null, 2)
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbSchema, null, 2)
        }}
      />
      {/* Navigation */}
      <nav className="absolute top-0 right-0 p-6 z-10">
        <div className="flex gap-6 items-center">
          <Link
            href={locale === 'en' ? '/' : `/${locale}`}
            className="text-gray-400 hover:text-white font-medium transition-colors text-sm"
          >
            {t.home}
          </Link>
          <Link
            href={`/about/${locale}`}
            className="text-gray-400 hover:text-white font-medium transition-colors text-sm"
          >
            {t.about}
          </Link>
          <a
            href="https://www.laihjx.com/paceguru-privacy"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-white text-sm font-medium transition-colors"
          >
            {locale === 'en' ? 'Privacy' : locale === 'zh' ? '隐私' : 'プライバシー'}
          </a>
          <LanguageSwitcher availableLocales={availableLocales} />
        </div>
      </nav>

      {/* Purple glow */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[400px] bg-[#8172AD]/10 rounded-full blur-[120px] pointer-events-none" />

      <main className="relative max-w-4xl mx-auto px-4 py-28">
        <div className="mb-8">
          <Link
            href={`/blog/${locale}`}
            className="text-[#8172AD] hover:underline mb-4 inline-block"
          >
            {t.backToBlog}
          </Link>
        </div>

        <div className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden">
          <header className="p-8 pb-6">
            <h1 className="text-4xl font-black text-white mb-4 tracking-tight">
              {post.frontmatter.title}
            </h1>

            <div className="flex flex-wrap items-center gap-4 text-sm text-gray-400">
              <time dateTime={post.frontmatter.date}>
                {new Date(post.frontmatter.date).toLocaleDateString(
                  locale === 'zh' ? 'zh-CN' : locale === 'ja' ? 'ja-JP' : 'en-US',
                  {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  }
                )}
              </time>

              {post.frontmatter.category && (
                <span className="bg-[#8172AD]/20 text-[#8172AD] border border-[#8172AD]/30 px-3 py-1 rounded-full font-medium">
                  {post.frontmatter.category}
                </span>
              )}
            </div>
          </header>

          <hr className="border-white/10 mx-8" />

          <div className="prose prose-lg prose-invert max-w-none p-8 pt-6">
            {ctaSplit ? (
              <>
                <ReactMarkdown remarkPlugins={[remarkGfm]} components={markdownComponents}>
                  {ctaSplit.before}
                </ReactMarkdown>
                <div className="not-prose my-10 rounded-2xl border border-[#8172AD]/30 bg-[#8172AD]/10 px-6 py-8">
                  <p className="text-center text-sm text-gray-300 mb-5">{inlineCtaText}</p>
                  <AppStoreDownload locale={locale} placement="blog-inline" className="!mt-0" />
                </div>
                <ReactMarkdown remarkPlugins={[remarkGfm]} components={markdownComponents}>
                  {ctaSplit.after}
                </ReactMarkdown>
              </>
            ) : (
              <ReactMarkdown remarkPlugins={[remarkGfm]} components={markdownComponents}>
                {post.content}
              </ReactMarkdown>
            )}
          </div>

          {/* App Store Download CTA */}
          <div className="px-8 pb-8 not-prose">
            <AppStoreDownload locale={locale} placement="blog-end" className="mt-8" />
          </div>
        </div>

        {/* Blog Navigation - Previous/Next and Related Posts */}
        <BlogNavigation
          locale={locale}
          previousPost={previousPost}
          nextPost={nextPost}
          relatedPosts={relatedPosts}
          texts={texts}
        />
      </main>

      <MobileStickyCTA locale={locale} />
    </div>
  );
}

// Generate static params for all blog posts
export async function generateStaticParams() {
  const locales = ['en', 'zh', 'ja'];
  const params = [];
  
  for (const locale of locales) {
    const posts = getBlogPosts(locale);
    for (const post of posts) {
      params.push({
        locale,
        slug: post.slug
      });
    }
  }
  
  return params;
}
