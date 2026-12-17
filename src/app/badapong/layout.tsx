import type { Metadata } from 'next'

const title = '바다퐁 Badapong – 수중 시야 · 바다 날씨 예보'
const description = '파고 · 조류 · 너울 · 바람 · 강수에 수중 시야 예보까지. 해수욕, 스노클링, 프리다이빙, 스쿠버 다이빙 활동별로 A~E 등급으로 알려주는 바다 예보 앱.'

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, url: 'https://browniebase.com/badapong/', siteName: 'Browniebase', type: 'website' },
}

export default function BadapongLayout({ children }: { children: React.ReactNode }) {
  return children
}
