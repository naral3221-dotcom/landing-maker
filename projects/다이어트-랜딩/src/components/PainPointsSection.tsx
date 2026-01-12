'use client'

import { motion } from 'framer-motion'

const painPoints = [
  {
    emoji: '😩',
    text: '다이어트 해도 요요가 반복돼요',
  },
  {
    emoji: '🤷',
    text: '왜 살이 안 빠지는지 모르겠어요',
  },
  {
    emoji: '⏰',
    text: '바빠서 운동할 시간이 없어요',
  },
  {
    emoji: '😔',
    text: '혼자서는 의지력이 부족해요',
  },
  {
    emoji: '🍽️',
    text: '식단 관리가 너무 힘들어요',
  },
]

export default function PainPointsSection() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            혹시 이런 고민 있으신가요?
          </h2>
          <p className="text-gray-600 text-lg">
            하나라도 해당된다면, 당신에게 필요한 건 <span className="text-primary font-semibold">개념원리 다이어트</span>입니다
          </p>
        </motion.div>

        <div className="space-y-4">
          {painPoints.map((point, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="flex items-center gap-4 bg-gray-50 hover:bg-cyan-50 rounded-xl p-5 transition-colors duration-300 border border-gray-100"
            >
              <span className="text-3xl">{point.emoji}</span>
              <span className="text-gray-700 text-lg">{point.text}</span>
              <svg className="w-5 h-5 text-primary ml-auto" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="text-center mt-10 text-gray-500"
        >
          다이어트 실패, <span className="text-primary font-semibold">당신 탓이 아닙니다.</span><br />
          방법이 잘못된 것일 수 있어요.
        </motion.p>
      </div>
    </section>
  )
}
