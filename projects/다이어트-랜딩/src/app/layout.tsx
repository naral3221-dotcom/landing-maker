import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: '개념원리 다이어트 | 밸런스랩',
  description: '다이어트도 개념부터 확실하게. 내과 전문의가 관리하는 체계적인 맞춤 다이어트 프로그램. 요요 걱정 없는 과학적 솔루션.',
  openGraph: {
    title: '개념원리 다이어트 | 밸런스랩',
    description: '다이어트도 개념부터 확실하게. 내과 전문의 관리 맞춤 프로그램.',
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
