'use client'

import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { SAFE_AREA } from '@/components/layout/SafeArea'

// 실시간 상담 현황 (랜덤)
function useLiveConsulting() {
  const [count, setCount] = useState(3)

  useEffect(() => {
    const interval = setInterval(() => {
      setCount(Math.floor(Math.random() * 4) + 2)
    }, 8000)
    return () => clearInterval(interval)
  }, [])

  return count
}

// 최근 신청자 (롤링)
const recentSignups = [
  { name: '김**', time: '방금 전', program: '위고밸런스' },
  { name: '이**', time: '2분 전', program: '마운밸런스' },
  { name: '박**', time: '5분 전', program: '개념원리' },
  { name: '최**', time: '8분 전', program: '4주 다이어트' },
  { name: '정**', time: '12분 전', program: '위고밸런스' },
]

export default function HeroSection() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [currentSignup, setCurrentSignup] = useState(0)
  const [showSignup, setShowSignup] = useState(true)
  const [liked, setLiked] = useState(false)
  const consultingCount = useLiveConsulting()

  // 비디오 자동 재생
  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play().catch(() => {
        if (videoRef.current) {
          videoRef.current.muted = true
          videoRef.current.play()
        }
      })
    }
  }, [])

  // 최근 신청자 롤링
  useEffect(() => {
    const interval = setInterval(() => {
      setShowSignup(false)
      setTimeout(() => {
        setCurrentSignup(prev => (prev + 1) % recentSignups.length)
        setShowSignup(true)
      }, 300)
    }, 4000)
    return () => clearInterval(interval)
  }, [])

  return (
    <>
      {/* 비디오 배경 */}
      <div className="absolute inset-0 z-0">
        <video
          ref={videoRef}
          className="w-full h-full object-cover"
          loop
          muted
          playsInline
          autoPlay
        >
          <source src="/videos/hero-model.webm" type="video/webm" />
          <source src="/videos/hero-model.mp4" type="video/mp4" />
        </video>

        {/* 그라데이션 오버레이 */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/90" />
      </div>

      {/* 우측 중앙 액션 버튼들 (Hero 전용) */}
      <div className="absolute top-1/2 right-4 -translate-y-1/2 z-30 flex flex-col gap-6 items-center">
        {/* 좋아요 */}
        <button onClick={() => setLiked(!liked)} className="flex flex-col items-center gap-1 group">
          <motion.div
            whileTap={{ scale: 0.8 }}
            animate={liked ? { scale: [1, 1.2, 1] } : {}}
            className="w-8 h-8 flex items-center justify-center"
          >
            <svg
              className={`w-7 h-7 transition-colors duration-300 ${liked ? 'text-red-500 fill-red-500' : 'text-white'}`}
              fill={liked ? "currentColor" : "none"}
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
          </motion.div>
          <span className="text-white text-xs font-medium">2.4K</span>
        </button>

        {/* 댓글/문의 */}
        <button className="flex flex-col items-center gap-1">
          <div className="w-8 h-8 flex items-center justify-center">
            <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
            </svg>
          </div>
          <span className="text-white text-xs font-medium">문의</span>
        </button>

        {/* 공유 */}
        <button className="flex flex-col items-center gap-1">
          <div className="w-8 h-8 flex items-center justify-center">
            <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
            </svg>
          </div>
          <span className="text-white text-xs font-medium">공유</span>
        </button>
      </div>

      {/* 하단 콘텐츠 영역 */}
      <div className={`absolute bottom-0 left-0 right-0 z-20 ${SAFE_AREA.padding} ${SAFE_AREA.bottom} flex flex-col justify-end h-full pointer-events-none`}>
        <div className="pointer-events-auto max-w-md mx-auto w-full">
          {/* 실시간 배지 */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="mb-3"
          >
            <div className="inline-flex items-center gap-2 bg-black/40 backdrop-blur-sm rounded-full px-3 py-1.5 border border-white/5">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
              </span>
              <span className="text-white text-xs font-medium">
                지금 <span className="text-primary-400 font-bold">{consultingCount}명</span> 상담 중
              </span>
            </div>
          </motion.div>

          {/* 메인 카피 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mb-4"
          >
            <h1 className="text-white text-3xl font-bold mb-2 leading-tight drop-shadow-lg">
              2026년,<br />진짜 다이어트 시작 ✨
            </h1>
            <p className="text-white/80 text-sm mb-3 font-light">
              내과 전문의가 직접 관리하는 안전한 체중감량
            </p>
            <div className="flex flex-wrap gap-2">
              {['#다이어트', '#비만클리닉', '#위고비', '#마운자로'].map((tag) => (
                <span key={tag} className="text-[#3897f0] text-sm font-medium">{tag}</span>
              ))}
            </div>
          </motion.div>

          {/* 핵심 수치 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white/10 backdrop-blur-md rounded-2xl p-4 mb-4 border border-white/10 shadow-lg"
          >
            <div className="grid grid-cols-3 gap-3 text-center divide-x divide-white/10">
              <div>
                <div className="text-white text-lg font-bold">15,847<span className="text-primary-400">+</span></div>
                <div className="text-white/60 text-[10px]">누적 고객</div>
              </div>
              <div>
                <div className="text-white text-lg font-bold"><span className="text-coral-400">-</span>12<span className="text-sm">kg</span></div>
                <div className="text-white/60 text-[10px]">평균 감량</div>
              </div>
              <div>
                <div className="text-accent-400 text-lg font-bold">98%</div>
                <div className="text-white/60 text-[10px]">만족도</div>
              </div>
            </div>
          </motion.div>

          {/* 최근 신청자 */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="bg-black/30 backdrop-blur-sm rounded-xl px-4 py-2.5 border border-white/5"
          >
            <AnimatePresence mode="wait">
              {showSignup && (
                <motion.div
                  key={currentSignup}
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -5 }}
                  className="flex items-center gap-2"
                >
                  <div className="w-6 h-6 rounded-full bg-gradient-to-r from-primary-500 to-coral-500 flex items-center justify-center text-white text-[10px] font-bold shadow-inner">
                    {recentSignups[currentSignup].name[0]}
                  </div>
                  <div className="text-xs text-white/90">
                    <span className="font-semibold">{recentSignups[currentSignup].name}</span>님이{' '}
                    <span className="text-primary-300 font-medium">{recentSignups[currentSignup].program}</span> 신청
                  </div>
                  <span className="ml-auto text-white/40 text-[10px]">{recentSignups[currentSignup].time}</span>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </>
  )
}
