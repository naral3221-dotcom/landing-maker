'use client'

import { motion } from 'framer-motion'

// 후기 데이터 (실제 후기로 교체 필요)
const reviews = [
  {
    id: 1,
    name: '김○○',
    age: '30대',
    weight: '-11kg',
    content: '진짜 밥 먹는데도 살이 빠져요. 전문의 선생님이 매주 체크해주시니까 안심이 됐어요.',
    highlight: '밥 먹는데도 살이 빠져요',
  },
  {
    id: 2,
    name: '이○○',
    age: '40대',
    weight: '-14kg',
    content: '부작용 걱정했는데 수액이랑 처방약 덕분에 거의 없었어요. 체형도 같이 관리해줘서 만족!',
    highlight: '부작용 거의 없었어요',
  },
  {
    id: 3,
    name: '박○○',
    age: '20대',
    weight: '-9kg',
    content: '혼자 했으면 요요 왔을텐데 코칭 받으니까 유지되고 있어요. 강추합니다!',
    highlight: '요요 없이 유지 중',
  },
]

export default function ReviewSection() {
  return (
    <section className="story-section relative overflow-hidden h-full bg-gradient-to-br from-violet-50 to-purple-50">
      {/* Background Elements */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-80 h-80 bg-violet-200/30 rounded-full blur-3xl" />

      <div className="relative z-10 h-full w-full flex flex-col">
        {/* Instagram Story Profile Area - 좌측 상단 고정 */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="absolute top-8 left-4 z-20 pointer-events-none"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-r from-violet-500 to-purple-500 p-[2px]">
              <div className="w-full h-full rounded-full bg-white flex items-center justify-center">
                <span className="text-sm">💬</span>
              </div>
            </div>
            <div>
              <p className="text-gray-800 text-sm font-semibold">balancelab_diet</p>
              <p className="text-violet-500 text-xs font-medium">실제 후기 ⭐</p>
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
            <span className="inline-block px-4 py-2 bg-gradient-to-r from-violet-500 to-purple-500 text-white rounded-lg text-sm font-bold shadow-lg">
              💬 실제 후기
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-2xl xs:text-3xl font-black text-gray-900 text-center mb-2"
          >
            먼저 해본 사람들의
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-xl font-bold text-violet-500 mb-6"
          >
            솔직 후기 ✨
          </motion.p>

          {/* Reviews */}
          <div className="w-full max-w-sm space-y-3">
            {reviews.map((review, index) => (
              <motion.div
                key={review.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 + index * 0.15 }}
                className="bg-white rounded-2xl p-4 shadow-sm border border-violet-100"
              >
                {/* Header */}
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-r from-violet-500 to-purple-500 flex items-center justify-center">
                      <span className="text-white text-xs font-bold">{review.name.charAt(0)}</span>
                    </div>
                    <div>
                      <p className="text-gray-800 text-sm font-medium">{review.name} ({review.age})</p>
                    </div>
                  </div>
                  <span className="bg-violet-100 text-violet-600 text-xs font-bold px-2 py-1 rounded-full">
                    {review.weight}
                  </span>
                </div>

                {/* Content */}
                <p className="text-gray-600 text-sm leading-relaxed mb-2">
                  "{review.content}"
                </p>

                {/* Highlight */}
                <div className="flex items-center gap-2">
                  <span className="text-violet-500">✨</span>
                  <span className="text-violet-500 text-xs font-semibold">{review.highlight}</span>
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
            * 실제 참가자 후기이며, 개인별 결과는 다를 수 있습니다
          </motion.p>
        </div>

        {/* Bottom Space */}
        <div className="pb-28" />
      </div>
    </section>
  )
}
