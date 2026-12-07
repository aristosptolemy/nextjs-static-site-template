// 設定
export const SITE_CONFIG = {
  name: '',
  url: 'http://localhost',
  author: '',
  locale: 'ja_JP',
  language: 'ja',
  tagline: '',
  description: `
  `
} as const;


export const staticPages = [
  {
    orderNum: 10,
    pageName: 'お問い合わせ',
    pagePath: '/contact'
  },
]