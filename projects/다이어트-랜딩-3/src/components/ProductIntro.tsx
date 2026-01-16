'use client'

import { motion } from 'framer-motion'

const solutions = [
  { problem: '메스꺼움/구토', solution: '맞춤 수액으로 케어', icon: '💧' },
  { problem: '근육량 감소', solution: '맞춤 처방약으로 보완', icon: '💊' },
  { problem: '요요 현상', solution: '주간 코칭으로 관리', icon: '📋' },
  { problem: '체형 불균형', solution: '다이어트 기기 관리', icon: '✨' },
]

export default function ProductIntro() {
  return (
    <section className="story-section relative overflow-hidden h-full bg-gradient-to-br from-green-50 to-teal-50">
      {/* Background Elements */}
      <div className="absolute top-20 -left-20 w-64 h-64 bg-green-200/30 rounded-full blur-3xl" />
      <div className="absolute bottom-20 -right-20 w-56 h-56 bg-teal-200/30 rounded-full blur-3xl" />

      <div className="relative z-10 h-full w-full flex flex-col">
        {/* Instagram Story Profile Area - 좌측 상단 고정 */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="absolute top-8 left-4 z-20 pointer-events-none"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-r from-green-500 to-teal-500 p-[2px]">
              <div className="w-full h-full rounded-full bg-white flex items-center justify-center">
                <span className="text-sm">💡</span>
              </div>
            </div>
            <div>
              <p className="text-gray-800 text-sm font-semibold">balancelab_diet</p>
              <p className="text-green-600 text-xs font-medium">진짜 비결 공개 ✨</p>
            </div>
          </div>
        </motion.div>

        {/* Main Content */}
        <div className="flex-1 flex flex-col justify-center items-center px-6">
          {/* Sticker */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mb-4"
          >
            <span className="inline-block px-4 py-2 bg-gradient-to-r from-green-500 to-teal-500 text-white rounded-lg text-sm font-bold shadow-lg">
              💡 진짜 비결
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-2xl xs:text-3xl font-black text-gray-900 text-center mb-2"
          >
            셀럽들의 진짜 비결은
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-xl font-bold text-green-600 mb-6"
          >
            4주 다이어트 프로그램 🌿
          </motion.p>

          {/* Solutions */}
          <div className="w-full max-w-sm space-y-2">
            {solutions.map((item, index) => (
              <motion.div
                key={item.problem}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 + index * 0.1 }}
                className="bg-white rounded-xl p-3 flex items-center gap-3 shadow-sm border border-green-100"
              >
                <span className="text-2xl">{item.icon}</span>
                <div className="flex-1">
                  <p className="text-gray-400 text-xs line-through">{item.problem}</p>
                  <p className="text-gray-800 font-medium text-sm">{item.solution}</p>
                </div>
                <span className="text-green-500 text-lg">✓</span>
              </motion.div>
            ))}
          </div>

          {/* Result Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1 }}
            className="mt-6 w-full max-w-sm"
          >
            <div className="bg-white rounded-2xl p-4 text-center shadow-md border border-gray-100">
              <p className="text-gray-500 text-sm mb-2">결국 정답은</p>
              <p className="text-lg font-bold">
                <span className="text-pink-500">GLP-1 주사제</span>
                <span className="text-gray-400 mx-2">+</span>
                <span className="text-green-500">4주 프로그램</span>
              </p>
            </div>
          </motion.div>
        </div>

        {/* Bottom Space */}
        <div className="pb-28" />
      </div>
    </section>
  )
}
