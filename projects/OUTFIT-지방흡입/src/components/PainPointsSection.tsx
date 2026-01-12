'use client'

import { motion } from 'framer-motion'

const painPoints = [
  {
    icon: '😰',
    text: '다이어트해도 특정 부위만 안 빠져요',
  },
  {
    icon: '😓',
    text: '운동으로는 한계가 있어요',
  },
  {
    icon: '😔',
    text: '옷이 예쁘게 안 떨어져요',
  },
  {
    icon: '😢',
    text: '거울 보기가 싫어요',
  },
  {
    icon: '😞',
    text: '매년 다이어트만 반복하고 있어요',
  },
  {
    icon: '😩',
    text: '살 빼도 빼도 요요가 와요',
  },
]

export default function PainPointsSection() {
  return (
    <section className="py-20 md:py-28 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-heading text-3xl md:text-5xl font-bold text-zinc-900 mb-4">
            이런 고민 있으신가요?
          </h2>
          <p className="text-lg text-zinc-600">
            많은 분들이 같은 고민을 하고 있습니다
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {painPoints.map((point, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-zinc-50 rounded-2xl p-6 flex items-center gap-4 hover:bg-zinc-100 transition-colors"
            >
              <div className="text-3xl">{point.icon}</div>
              <p className="text-zinc-700 font-medium">{point.text}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-12 text-center"
        >
          <p className="text-xl text-zinc-600">
            <span className="text-violet-600 font-semibold">저도 그랬습니다.</span> 하지만 이제 해결책이 있습니다.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
