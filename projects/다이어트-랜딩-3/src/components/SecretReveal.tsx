'use client'

import { motion } from 'framer-motion'

const celebs = [
  { name: '일론 머스크', loss: '-14kg', emoji: '🚀' },
  { name: '오프라 윈프리', loss: '-18kg', emoji: '⭐' },
  { name: '켈리 클락슨', loss: '-17kg', emoji: '🎤' },
  { name: '샤론 오스본', loss: '-14kg', emoji: '🎸' },
]

export default function SecretReveal() {
  return (
    <section className="story-section relative overflow-hidden h-full bg-black">
      {/* Dark Spotlight Effect */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-red-600/20 rounded-full blur-[100px] pointer-events-none transform translate-x-1/3 -translate-y-1/3" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-purple-900/20 rounded-full blur-[100px] pointer-events-none transform -translate-x-1/3 translate-y-1/3" />

      <div className="relative z-10 h-full w-full flex flex-col pointer-events-none"> {/* Make content clickable-through for nav */}
        {/* Instagram Story Profile Area - Dark Mode */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="absolute top-8 left-4 z-20"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-r from-gray-700 to-gray-600 p-[2px]">
              <div className="w-full h-full rounded-full bg-zinc-900 flex items-center justify-center">
                <span className="text-sm">💊</span>
              </div>
            </div>
            <div>
              <p className="text-white text-sm font-semibold">balancelab_diet</p>
              <p className="text-gray-400 text-xs">비밀 공개 💕</p>
            </div>
          </div>
        </motion.div>

        {/* Main Content */}
        <div className="flex-1 flex flex-col justify-center items-center px-6">
          {/* Sticker */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotate: 3 }}
            animate={{ opacity: 1, scale: 1, rotate: 2 }}
            className="mb-6"
          >
            <span className="inline-block px-4 py-2 bg-gradient-to-r from-red-600 to-pink-600 text-white rounded-lg text-sm font-bold shadow-lg shadow-red-900/50">
              TOP SECRET 🤫
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-3xl xs:text-4xl font-black text-white text-center mb-2 leading-tight"
          >
            할리우드는 지금
            <br />
            <span className="text-red-500">'이것'</span> 열풍
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-xl font-bold text-gray-400 mb-8"
          >
            GLP-1 다이어트 💉
          </motion.p>

          {/* Celeb Cards - Dark Mode */}
          <div className="w-full max-w-sm space-y-3">
            {celebs.map((celeb, index) => (
              <motion.div
                key={celeb.name}
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 + index * 0.1 }}
                className="bg-zinc-900/80 backdrop-blur-md rounded-xl p-4 flex items-center gap-4 border border-white/10"
              >
                <span className="text-2xl">{celeb.emoji}</span>
                <div className="flex-1 text-left">
                  <p className="text-white font-semibold text-sm">{celeb.name}</p>
                </div>
                <div className="text-right">
                  <span className="text-red-400 font-bold text-lg">{celeb.loss}</span>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9 }}
            className="text-gray-600 text-[10px] mt-6"
          >
            * 해외 언론 보도 및 공개 인터뷰 기반
          </motion.p>
        </div>

        {/* Bottom Space */}
        <div className="pb-28" />
      </div>
    </section>
  )
}
