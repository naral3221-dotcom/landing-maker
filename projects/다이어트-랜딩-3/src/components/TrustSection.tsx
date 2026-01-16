'use client'

import { motion } from 'framer-motion'

const programIncludes = [
  { icon: '👨‍⚕️', title: '내과 전문의 1:1 코칭', desc: '매주 직접 상담' },
  { icon: '💉', title: 'GLP-1 주사 처방', desc: '위고비/마운자로' },
  { icon: '💧', title: '맞춤 영양 수액', desc: '내 몸 영양성분 분석' },
  { icon: '💊', title: '1:1 맞춤 처방약', desc: '부작용 최소화' },
  { icon: '📊', title: '체성분 분석', desc: '주간 변화 체크' },
  { icon: '✨', title: '다이어트 기기 관리', desc: '체형 교정까지' },
]

export default function TrustSection() {
  return (
    <section className="story-section relative overflow-hidden h-full bg-gradient-to-br from-purple-50 to-pink-50">
      {/* Background Elements */}
      <div className="absolute top-10 -right-20 w-72 h-72 bg-purple-200/30 rounded-full blur-3xl" />
      <div className="absolute bottom-20 -left-20 w-56 h-56 bg-pink-200/30 rounded-full blur-3xl" />

      <div className="relative z-10 h-full w-full flex flex-col">
        {/* Instagram Story Profile Area - 좌측 상단 고정 */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="absolute top-8 left-4 z-20"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 p-[2px]">
              <div className="w-full h-full rounded-full bg-white flex items-center justify-center">
                <span className="text-sm">💜</span>
              </div>
            </div>
            <div>
              <p className="text-gray-800 text-sm font-semibold">balancelab_diet</p>
              <p className="text-purple-600 text-xs font-medium">밸런스랩 소개 💕</p>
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
            <span className="inline-block px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg text-sm font-bold shadow-lg">
              밸런스랩
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-2xl xs:text-3xl font-black text-gray-900 text-center mb-2"
          >
            4주 다이어트 프로그램
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-xl font-bold text-purple-600 mb-2"
          >
            이게 다 포함이야 😮
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-gray-500 text-sm mb-6"
          >
            FDA 승인 약물 · 향정신성 약물 미사용
          </motion.p>

          {/* Program Includes Grid */}
          <div className="w-full max-w-sm grid grid-cols-2 gap-2">
            {programIncludes.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5 + index * 0.08 }}
                className="bg-white rounded-xl p-3 text-center shadow-sm border border-purple-100"
              >
                <span className="text-2xl block mb-1">{item.icon}</span>
                <p className="text-gray-800 font-semibold text-xs">{item.title}</p>
                <p className="text-gray-500 text-xs mt-0.5">{item.desc}</p>
              </motion.div>
            ))}
          </div>

          {/* CTA Hint */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="mt-6 text-center"
          >
            <p className="text-gray-500 text-sm mb-2">스와이프해서 후기 보기 👀</p>
            <div className="inline-flex items-center gap-2 text-pink-500">
              <span>👉</span>
              <span className="font-semibold">실제 변화 확인하기</span>
            </div>
          </motion.div>
        </div>

        {/* Bottom Space */}
        <div className="pb-28" />
      </div>
    </section>
  )
}
