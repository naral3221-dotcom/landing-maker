'use client'

import { motion } from 'framer-motion'

// 전후사진 데이터 (실제 이미지로 교체 필요)
const beforeAfterData = [
  { id: 1, weight: '-12kg', period: '4주' },
  { id: 2, weight: '-15kg', period: '4주' },
]

export default function BeforeAfterSection() {
  return (
    <section className="story-section relative overflow-hidden h-full bg-gradient-to-br from-rose-50 to-pink-50">
      {/* Background Elements */}
      <div className="absolute top-10 -left-20 w-72 h-72 bg-rose-200/30 rounded-full blur-3xl" />
      <div className="absolute bottom-20 -right-20 w-56 h-56 bg-pink-200/30 rounded-full blur-3xl" />

      <div className="relative z-10 h-full w-full flex flex-col">
        {/* Instagram Story Profile Area - 좌측 상단 고정 */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="absolute top-8 left-4 z-20"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-r from-rose-500 to-pink-500 p-[2px]">
              <div className="w-full h-full rounded-full bg-white flex items-center justify-center">
                <span className="text-sm">📸</span>
              </div>
            </div>
            <div>
              <p className="text-gray-800 text-sm font-semibold">balancelab_diet</p>
              <p className="text-rose-500 text-xs font-medium">실제 변화 💕</p>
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
            <span className="inline-block px-4 py-2 bg-gradient-to-r from-rose-500 to-pink-500 text-white rounded-lg text-sm font-bold shadow-lg">
              📸 Before & After
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-2xl xs:text-3xl font-black text-gray-900 text-center mb-2"
          >
            4주 후,
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-xl font-bold text-rose-500 mb-6"
          >
            이렇게 달라졌어 ✨
          </motion.p>

          {/* Before/After Cards */}
          <div className="w-full max-w-sm space-y-3">
            {beforeAfterData.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.4 + index * 0.2 }}
                className="bg-white rounded-2xl p-4 shadow-sm border border-rose-100"
              >
                <div className="flex gap-3 items-center">
                  {/* Before */}
                  <div className="flex-1">
                    <div className="aspect-[3/4] bg-gray-100 rounded-xl flex items-center justify-center">
                      <span className="text-gray-400 text-sm">Before</span>
                    </div>
                    <p className="text-gray-400 text-xs text-center mt-2">시작 전</p>
                  </div>

                  {/* Arrow */}
                  <div className="flex items-center">
                    <span className="text-2xl text-rose-400">→</span>
                  </div>

                  {/* After */}
                  <div className="flex-1">
                    <div className="aspect-[3/4] bg-gradient-to-br from-rose-100 to-pink-100 rounded-xl flex items-center justify-center">
                      <span className="text-rose-400 text-sm">After</span>
                    </div>
                    <p className="text-rose-500 text-xs text-center font-semibold mt-2">{item.period} 후</p>
                  </div>
                </div>

                {/* Weight Loss Badge */}
                <div className="mt-3 text-center">
                  <span className="inline-block bg-gradient-to-r from-rose-500 to-pink-500 text-white text-lg font-bold px-4 py-1 rounded-full">
                    {item.weight}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="text-gray-400 text-xs text-center mt-4"
          >
            * 개인별 결과는 다를 수 있습니다
          </motion.p>
        </div>

        {/* Bottom Space */}
        <div className="pb-28" />
      </div>
    </section>
  )
}
