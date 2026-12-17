import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  metadataBase: new URL('https://browniebase.com'),
  // './' = 페이지마다 자기 주소가 대표 주소 — /index.html 로도 열려 구글이 중복으로 봤다(2026-12-17)
  alternates: { canonical: './' },
  title: 'Browniebase – Caring digital tools',
  description: 'Browniebase builds caring digital tools. Badapong — underwater visibility & ocean weather forecast.',
  openGraph: {
    title: 'Browniebase – Caring digital tools',
    description: 'Badapong — small tools that look closer at everyday life.',
    url: 'https://browniebase.com',
    siteName: 'Browniebase',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
