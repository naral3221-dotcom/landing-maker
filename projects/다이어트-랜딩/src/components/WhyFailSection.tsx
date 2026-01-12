'use client'

import { motion } from 'framer-motion'

const reasons = [
  {
    title: '내 몸을 모르고 시작',
    description: '체질, 대사량, 호르몬 상태를 모르고 무작정 시작하면 효과가 없습니다.',
    icon: '🔬',
  },
  {
    title: '획일화된 방법',
    description: '남들이 좋다는 방법이 나에게도 맞는 건 아닙니다. 맞춤형이 필요합니다.',
    icon: '📋',
  },
  {
    title: '관리 없는 혼자 다이어트',
    description: '혼자서는 의지력만으로 버티기 힘들고, 올바른 방향인지 알 수 없습니다.',
    icon: '🧭',
  },
]

export default function WhyFailSection() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-5xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <span className="text-primary font-semibold text-sm tracking-wider uppercase">Why Diet Fails</span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2 mb-4">
            왜 다이어트는 실패할까요?
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            수많은 다이어트를 시도해도 실패하는 이유,<br />
            그 원인을 알아야 성공할 수 있습니다.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {reasons.map((reason, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-md transition-shadow duration-300"
            >
              <span className="text-4xl mb-4 block">{reason.icon}</span>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{reason.title}</h3>
              <p className="text-gray-600 leading-relaxed">{reason.description}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="text-center mt-12"
        >
          <div className="inline-block bg-primary/10 rounded-2xl px-8 py-6">
            <p className="text-primary font-semibold text-lg">
              그래서 필요한 것이<br />
              <span className="text-2xl font-bold">분석 기반 맞춤 다이어트</span>입니다
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
