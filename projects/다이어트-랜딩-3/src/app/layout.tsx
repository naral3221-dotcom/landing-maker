import type { Metadata, Viewport } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: '셀럽들의 다이어트 비결 | 밸런스랩',
  description: '연예인들의 체중 감량 비결! 위고비, 마운자로 + 4주 다이어트 프로그램. 내과 전문의가 직접 관리하는 FDA 승인 비만치료제.',
  keywords: ['다이어트', '위고비', '마운자로', '체중감량', '비만치료', '밸런스랩'],
  openGraph: {
    title: '셀럽들의 다이어트 비결 | 밸런스랩',
    description: '먹어도 먹어도 살이 빠지는 비결, 지금 공개합니다',
    type: 'website',
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ko">
      <head>
        <link rel="preconnect" href="https://cdn.jsdelivr.net" />
      </head>
      <body className="antialiased bg-black overflow-hidden">
        <div className="max-w-mobile mx-auto relative h-[100dvh] bg-black">
          {children}
        </div>
      </body>
    </html>
  )
}
