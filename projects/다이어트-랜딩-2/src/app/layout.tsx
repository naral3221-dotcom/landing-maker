import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: '밸런스랩 다이어트 | 내과 전문의 1:1 맞춤 체중감량',
  description: '위고비, 마운자로, 개념원리 다이어트까지. 내과 전문의가 직접 관리하는 안전한 체중감량 프로그램. FDA 승인 약물만 사용, 요요 없는 건강한 다이어트.',
  keywords: '다이어트, 체중감량, 위고비, 마운자로, 비만클리닉, 강남다이어트, 내과전문의, 맞춤다이어트',
  openGraph: {
    title: '밸런스랩 다이어트 | 내과 전문의 1:1 맞춤 체중감량',
    description: '위고비, 마운자로, 개념원리 다이어트까지. 내과 전문의가 직접 관리하는 안전한 체중감량 프로그램.',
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
      <body>{children}</body>
    </html>
  )
}
