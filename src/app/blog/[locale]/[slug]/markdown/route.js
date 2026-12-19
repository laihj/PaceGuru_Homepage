import { isSupportedLocale } from '../../../../../lib/i18n';
import { getPostBySlug } from '../../../../../lib/posts';
import { absoluteUrl } from '../../../../../lib/site';

export async function GET(_request, { params }) {
  const { locale, slug } = await params;
  const post = isSupportedLocale(locale) ? getPostBySlug('blog', locale, slug) : null;

  if (!post) {
    return new Response('Article not found.\n', {
      status: 404,
      headers: { 'Content-Type': 'text/plain; charset=utf-8' },
    });
  }

  const canonicalUrl = absoluteUrl(`/blog/${locale}/${slug}`);
  const markdown = `# ${post.frontmatter.title}\n\n[Original article](${canonicalUrl})\n\n${post.content.trim()}\n`;

  return new Response(markdown, {
    headers: {
      'Content-Type': 'text/markdown; charset=utf-8',
      'Content-Language': locale === 'zh' ? 'zh-CN' : locale,
      'Link': `<${canonicalUrl}>; rel="canonical"`,
      'X-Robots-Tag': 'noindex',
    },
  });
}
