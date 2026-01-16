'use client'

import { motion } from 'framer-motion'

const painPoints = [
  {
    text: '다이어트해도 특정 부위만 안 빠져요',
    highlight: '특정 부위',
  },
  {
    text: '운동으로는 한계가 있어요',
    highlight: '한계',
  },
  {
    text: '옷이 예쁘게 안 떨어져요',
    highlight: '옷 핏',
  },
  {
    text: '거울 보기가 싫어요',
    highlight: '자신감',
  },
  {
    text: '매년 다이어트만 반복하고 있어요',
    highlight: '반복',
  },
  {
    text: '살 빼도 빼도 요요가 와요',
    highlight: '요요',
  },
]

export default function PainPointsSection() {
  return (
    <section className="py-16 bg-gradient-to-b from-slate-50 to-white">
      <div className="max-w-lg mx-auto px-5">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10"
        >
          <p className="text-blue-600 font-medium text-sm mb-2">PAIN POINTS</p>
          <h2 className="text-2xl font-bold text-navy-900 mb-2">
            혹시 이런 <span className="text-blue-600">고민</span> 있으신가요?
          </h2>
          <p className="text-slate-500 text-sm">
            많은 분들이 같은 어려움을 겪고 있습니다
          </p>
        </motion.div>

        <div className="space-y-4">
          {painPoints.map((point, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`flex ${index % 2 === 0 ? 'justify-start' : 'justify-end'}`}
            >
              <div
                className={`
                  relative max-w-[85%] bg-white rounded-2xl px-5 py-4
                  shadow-sm border border-slate-100
                  ${index % 2 === 0 ? 'rounded-bl-sm' : 'rounded-br-sm'}
                `}
              >
                {/* Quote mark */}
                <div className={`absolute top-3 ${index % 2 === 0 ? 'left-3' : 'right-3'} text-slate-200`}>
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                  </svg>
                </div>

                <p className="text-slate-700 text-[15px] leading-relaxed pl-5">
                  {point.text}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-10"
        >
          <div className="bg-navy-800 rounded-2xl p-5 text-center">
            <p className="text-white text-sm leading-relaxed">
              <span className="text-blue-300 font-semibold">저희도 같은 고민을 했습니다.</span>
              <br />
              <span className="text-slate-300">하지만 이제 확실한 해결책이 있습니다.</span>
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
