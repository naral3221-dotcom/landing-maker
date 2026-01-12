import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'OUT FIT | 지방추출 전문',
  description: '다이어트로 안 되는 그 살, OUT FIT으로 확실하게. 1보틀 15.9만원의 합리적인 가격으로 지방추출을 경험하세요.',
  openGraph: {
    title: 'OUT FIT | 지방추출 전문',
    description: '다이어트로 안 되는 그 살, OUT FIT으로 확실하게.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ko">
      <body className="antialiased">{children}</body>
    </html>
  )
}
