'use client'

import { motion } from 'framer-motion'

const sideEffects = [
  { icon: '🤢', title: '메스꺼움/구토', desc: '초기 적응기간 동안 심한 경우도' },
  { icon: '😵', title: '두통/피로감', desc: '일상생활에 지장을 줄 수 있음' },
  { icon: '💪', title: '근육량 감소', desc: '지방뿐 아니라 근육도 빠짐' },
  { icon: '🔄', title: '요요 현상', desc: '중단 시 체중 다시 증가' },
]

export default function CelebSection() {
  return (
    <section className="story-section relative overflow-hidden h-full bg-gradient-to-br from-orange-50 to-red-50">
      {/* Warning Background */}
      <div className="absolute top-10 left-0 w-72 h-72 bg-orange-200/30 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-0 w-56 h-56 bg-red-200/30 rounded-full blur-3xl" />

      <div className="relative z-10 h-full w-full flex flex-col">
        {/* Instagram Story Profile Area - 좌측 상단 고정 */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="absolute top-8 left-4 z-20 pointer-events-none"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-r from-orange-500 to-red-500 p-[2px]">
              <div className="w-full h-full rounded-full bg-white flex items-center justify-center">
                <span className="text-sm">⚠️</span>
              </div>
            </div>
            <div>
              <p className="text-gray-800 text-sm font-semibold">balancelab_diet</p>
              <p className="text-orange-500 text-xs font-medium">중요 정보 ⚡</p>
            </div>
          </div>
        </motion.div>

        {/* Main Content */}
        <div className="flex-1 flex flex-col justify-center items-center px-6">
          {/* Warning Sticker */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mb-4"
          >
            <span className="inline-block px-4 py-2 bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-lg text-sm font-bold shadow-lg">
              ⚠️ 잠깐만!
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-3xl xs:text-4xl font-black text-gray-900 text-center mb-2"
          >
            근데 너...
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-xl font-bold text-orange-500 mb-6"
          >
            부작용 생각해봤어? 😰
          </motion.p>

          {/* Side Effects Grid */}
          <div className="w-full max-w-sm grid grid-cols-2 gap-2">
            {sideEffects.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.4 + index * 0.1 }}
                className="bg-white rounded-xl p-3 shadow-sm border border-orange-100"
              >
                <span className="text-2xl block mb-2">{item.icon}</span>
                <p className="text-gray-800 font-semibold text-sm">{item.title}</p>
                <p className="text-gray-500 text-xs mt-1">{item.desc}</p>
              </motion.div>
            ))}
          </div>

          {/* Chat Bubble */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1 }}
            className="mt-6"
          >
            <div className="bg-white rounded-3xl px-6 py-3 shadow-md border border-gray-100">
              <p className="text-gray-700 font-medium">그래서 셀럽들은 이것만 맞은 게 아니야 👀</p>
            </div>
          </motion.div>
        </div>

        {/* Bottom Space */}
        <div className="pb-28" />
      </div>
    </section>
  )
}
