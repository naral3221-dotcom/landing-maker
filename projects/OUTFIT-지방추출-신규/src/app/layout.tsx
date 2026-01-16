import type { Metadata, Viewport } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'OUT FIT | 지방추출주사 전문 - 1보틀 15.9만원',
  description: '진짜 빠지는 지방추출주사. 분해만 하지 않습니다, 직접 빼드립니다. 1보틀 15.9만원의 합리적인 가격으로 확실한 효과를 경험하세요.',
  openGraph: {
    title: 'OUT FIT | 지방추출주사 전문',
    description: '진짜 빠지는 지방추출주사. 분해+추출로 확실하게.',
    type: 'website',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: '#1E3A5F',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ko">
      <body className="antialiased bg-white">{children}</body>
    </html>
  )
}
