'use client'

import { motion } from 'framer-motion'

const steps = [
  {
    step: '01',
    title: '초기 상담',
    description: '건강 상태와 목표를 파악하고 적합한 프로그램을 안내합니다.',
  },
  {
    step: '02',
    title: '정밀 검사',
    description: '체성분, 호르몬, 대사 등 9가지 정밀 검사를 진행합니다.',
  },
  {
    step: '03',
    title: '맞춤 설계',
    description: '검사 결과를 분석하여 1:1 맞춤 다이어트 전략을 수립합니다.',
  },
  {
    step: '04',
    title: '프로그램 진행',
    description: '약물, 수액, 식단 관리를 병행하며 정기적으로 모니터링합니다.',
  },
]

export default function ProcessSection() {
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
          <span className="text-primary font-semibold text-sm tracking-wider uppercase">Process</span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2 mb-4">
            진행 과정
          </h2>
          <p className="text-gray-600 text-lg">
            체계적인 4단계 프로세스로 진행됩니다
          </p>
        </motion.div>

        <div className="relative">
          {/* Connection Line */}
          <div className="hidden md:block absolute top-1/2 left-0 right-0 h-0.5 bg-cyan-200 -translate-y-1/2" />

          <div className="grid md:grid-cols-4 gap-6">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className="relative bg-white rounded-2xl p-6 text-center shadow-sm"
              >
                <div className="w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center text-lg font-bold mx-auto mb-4 relative z-10">
                  {step.step}
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{step.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
