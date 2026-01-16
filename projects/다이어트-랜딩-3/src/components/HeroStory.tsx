'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'

export default function HeroStory() {
  return (
    <section className="story-section relative overflow-hidden h-full p-0">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src="/images/hero-main.png"
          alt="다이어트 후기"
          fill
          className="object-cover"
          priority
        />
        {/* Subtle gradient for text readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/60" />
      </div>

      {/* Instagram Story Style UI */}
      <div className="relative z-10 h-full w-full">
        {/* Top Section - Profile & Username */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="absolute top-8 left-4 z-20"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-r from-pink-500 via-red-500 to-yellow-500 p-[2px]">
              <div className="w-full h-full rounded-full bg-white flex items-center justify-center">
                <span className="text-sm">💪</span>
              </div>
            </div>
            <div>
              <p className="text-white text-sm font-semibold text-shadow">balancelab_diet</p>
              <p className="text-white/70 text-xs text-shadow">Sponsored</p>
            </div>
          </div>
        </motion.div>

        {/* Right Side - Instagram Action Icons */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
          className="absolute right-4 bottom-40 z-20 flex flex-col items-center gap-5 pointer-events-none"
        >
          {/* Heart/Like */}
          <div className="flex flex-col items-center gap-1">
            <div className="w-12 h-12 flex items-center justify-center">
              <svg className="w-7 h-7 text-white drop-shadow-lg" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
            </div>
            <span className="text-white text-xs font-semibold text-shadow">2.4만</span>
          </div>

          {/* Comment */}
          <div className="flex flex-col items-center gap-1">
            <div className="w-12 h-12 flex items-center justify-center">
              <svg className="w-7 h-7 text-white drop-shadow-lg" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
            </div>
            <span className="text-white text-xs font-semibold text-shadow">1,842</span>
          </div>

          {/* Share/Send */}
          <div className="flex flex-col items-center gap-1">
            <div className="w-12 h-12 flex items-center justify-center">
              <svg className="w-7 h-7 text-white drop-shadow-lg" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
              </svg>
            </div>
            <span className="text-white text-xs font-semibold text-shadow">공유</span>
          </div>

          {/* Bookmark */}
          <div className="flex flex-col items-center gap-1">
            <div className="w-12 h-12 flex items-center justify-center">
              <svg className="w-7 h-7 text-white drop-shadow-lg" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
              </svg>
            </div>
          </div>
        </motion.div>

        {/* Bottom Left - Text Content */}
        <div className="absolute bottom-28 left-4 right-20 z-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            {/* Username & Caption */}
            <p className="text-white text-sm mb-2">
              <span className="font-bold">balancelab_diet</span>
            </p>

            {/* Main Text */}
            <motion.h1
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
              className="text-2xl xs:text-3xl font-black text-white leading-tight text-shadow-strong mb-3"
            >
              최근 셀럽들의
              <br />
              다이어트 성공비결
            </motion.h1>

            {/* CTA */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9 }}
            >
              <div className="inline-block bg-white rounded-full px-5 py-2.5 shadow-lg">
                <p className="text-gray-800 font-bold text-sm">지금 바로 확인하기 &gt;</p>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Bottom padding for navigation dots */}
        <div className="absolute bottom-0 left-0 right-0 h-24" />
      </div>
    </section>
  )
}
