'use client'

import { motion } from 'framer-motion'

const steps = [
  {
    step: '01',
    title: '1:1 맞춤 상담',
    description: '부위/지방량 체크 후 맞춤 플랜 제안',
    time: '약 10분',
  },
  {
    step: '02',
    title: '지방분해액 주입',
    description: '고농도 지방분해액으로 지방세포 분해',
    time: '약 10분',
  },
  {
    step: '03',
    title: '지방 직접 추출',
    description: '특수 기구로 분해된 지방을 직접 추출',
    time: '약 15분',
  },
  {
    step: '04',
    title: '마무리 케어',
    description: '압박 테이핑 및 관리 안내',
    time: '약 5분',
  },
]

export default function ProcessSection() {
  return (
    <section className="py-16 bg-surface-50">
      <div className="max-w-lg mx-auto px-5">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10"
        >
          <h2 className="text-2xl font-bold text-navy-900 mb-2">
            간단한 시술, <span className="text-blue-600">확실한 효과</span>
          </h2>
          <p className="text-slate-600 text-sm">
            총 40분이면 끝, 바로 일상생활 가능
          </p>
        </motion.div>

        <div className="relative">
          {/* Connection Line */}
          <div className="absolute left-[27px] top-8 bottom-8 w-0.5 bg-blue-200" />

          <div className="space-y-4">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative flex gap-4"
              >
                <div className="relative z-10 w-14 h-14 bg-navy-800 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-navy">
                  <span className="text-white font-bold text-sm">{step.step}</span>
                </div>
                <div className="flex-1 bg-white rounded-2xl p-4 shadow-sm border border-slate-100">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="font-semibold text-navy-900 mb-1">
                        {step.title}
                      </h3>
                      <p className="text-sm text-slate-600">
                        {step.description}
                      </p>
                    </div>
                    <span className="text-xs text-blue-600 font-medium bg-blue-50 px-2 py-1 rounded-full">
                      {step.time}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-8 bg-gradient-to-r from-navy-800 to-blue-800 rounded-2xl p-5 text-center text-white"
        >
          <p className="font-semibold mb-1">총 시술 시간 약 40분</p>
          <p className="text-sm text-blue-200">시술 직후 바로 일상생활 가능!</p>
        </motion.div>
      </div>
    </section>
  )
}
