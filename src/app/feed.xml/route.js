import { getBlogPosts } from '../../lib/posts';
import { absoluteUrl } from '../../lib/site';

// 构建期生成即可，文章变动随下次部署更新
export const dynamic = 'force-static';

const escapeXml = (value = '') =>
  String(value).replace(/[<>&'"]/g, (char) => ({
    '<': '&lt;',
    '>': '&gt;',
    '&': '&amp;',
    "'": '&apos;',
    '"': '&quot;',
  }[char]));

// 英文博客 RSS 2.0：给订阅器和聚合工具一个稳定入口，
// 页面 <head> 通过 alternates.types 自动发现 /feed.xml。
export async function GET() {
  const posts = getBlogPosts('en').slice(0, 30);

  const items = posts
    .map((post) => {
      const url = absoluteUrl(`/blog/en/${post.slug}`);
      const pubDate = new Date(post.frontmatter.date);
      return `    <item>
      <title>${escapeXml(post.frontmatter.title)}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <pubDate>${isNaN(pubDate.getTime()) ? new Date().toUTCString() : pubDate.toUTCString()}</pubDate>
      <description>${escapeXml(post.frontmatter.excerpt)}</description>${
        post.frontmatter.category
          ? `\n      <category>${escapeXml(post.frontmatter.category)}</category>`
          : ''
      }
    </item>`;
    })
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>PaceGuru Running Blog</title>
    <link>${absoluteUrl('/blog/en')}</link>
    <description>Training tips, Apple Watch guides, and running insights from PaceGuru.</description>
    <language>en</language>
    <atom:link href="${absoluteUrl('/feed.xml')}" rel="self" type="application/rss+xml" />
${items}
  </channel>
</rss>`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/rss+xml; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
}
