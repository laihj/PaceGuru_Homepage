import { absoluteUrl, ogImagePath } from '../../lib/site';

// /store 是带倒计时跳转的中转页，不需要进入搜索结果：
// 用服务端 metadata 声明 noindex + canonical，避免客户端页面返回空标题。
export const metadata = {
  title: 'PaceGuru - 正在前往 App Store',
  description: '记录跑步数据，制定训练计划，突破个人最佳成绩',
  alternates: {
    canonical: absoluteUrl('/store'),
  },
  robots: {
    index: false,
    follow: false,
  },
  openGraph: {
    title: 'PaceGuru',
    description: '记录跑步数据，制定训练计划，突破个人最佳成绩',
    url: absoluteUrl('/store'),
    siteName: 'PaceGuru',
    type: 'website',
    images: [
      {
        url: absoluteUrl(ogImagePath('zh')),
        width: 1200,
        height: 630,
        alt: 'PaceGuru - Running App',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'PaceGuru',
    description: '记录跑步数据，制定训练计划，突破个人最佳成绩',
    images: [absoluteUrl(ogImagePath('zh'))],
  },
};

export default function StoreLayout({ children }) {
  return children;
}
