'use client'

import { motion } from 'framer-motion'

const stats = [
  {
    number: '12,000+',
    unit: 'kg',
    label: '3개월 평균 총 감량',
  },
  {
    number: '97',
    unit: '%',
    label: '고객 만족도',
  },
  {
    number: '9',
    unit: '가지',
    label: '정밀 검사 항목',
  },
  {
    number: '10',
    unit: '년+',
    label: '비만 치료 경력',
  },
]

export default function StatsSection() {
  return (
    <section className="py-20 bg-primary">
      <div className="max-w-5xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            숫자로 증명하는 신뢰
          </h2>
          <p className="text-cyan-100 text-lg">
            밸런스랩의 개념원리 다이어트 실적
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="text-center"
            >
              <div className="text-4xl md:text-5xl font-bold text-white mb-1">
                {stat.number}
                <span className="text-cyan-200 text-2xl">{stat.unit}</span>
              </div>
              <p className="text-cyan-100">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
