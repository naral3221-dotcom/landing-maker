'use client'

import { motion } from 'framer-motion'

const features = [
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: '합리적인 가격',
    description: '1보틀당 15.9만원',
    highlight: '부담 없이 시작하세요',
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" />
      </svg>
    ),
    title: '전 부위 가능',
    description: '복부/허벅지/팔/얼굴',
    highlight: '원하는 부위 어디든',
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: '확실한 효과',
    description: '분해+추출 방식',
    highlight: '눈으로 직접 확인',
  },
]

export default function SolutionSection() {
  const scrollToForm = () => {
    document.getElementById('lead-form')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="solution" className="py-16 bg-white">
      <div className="max-w-lg mx-auto px-5">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10"
        >
          <div className="inline-block bg-blue-100 text-blue-700 rounded-full px-4 py-1.5 mb-4 text-sm font-medium">
            해결책
          </div>
          <h2 className="text-2xl font-bold text-navy-900 mb-2">
            <span className="text-blue-600">OUT FIT</span>, 확실한 해결책
          </h2>
          <p className="text-slate-600 text-sm">
            지방세포를 직접 줄여 확실하게 해결합니다
          </p>
        </motion.div>

        <div className="space-y-4 mb-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-surface-50 rounded-2xl p-5 border border-slate-100"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center flex-shrink-0">
                  {feature.icon}
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-navy-900 mb-1">
                    {feature.title}
                  </h3>
                  <p className="text-navy-800 font-bold text-lg mb-0.5">
                    {feature.description}
                  </p>
                  <p className="text-sm text-slate-500">{feature.highlight}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <button
            onClick={scrollToForm}
            className="w-full bg-navy-800 hover:bg-navy-700 text-white py-4 rounded-2xl font-semibold text-lg transition-all duration-300 shadow-navy"
          >
            무료 상담 받기
          </button>
        </motion.div>
      </div>
    </section>
  )
}
