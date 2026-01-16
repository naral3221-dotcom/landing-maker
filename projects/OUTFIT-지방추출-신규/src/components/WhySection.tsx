'use client'

import { motion } from 'framer-motion'

const reasons = [
  {
    number: '1',
    title: '지방세포 수는 정해져 있어요',
    description: '성인이 된 후 지방세포의 수는 거의 변하지 않습니다. 다이어트를 해도 세포의 크기만 줄어들 뿐이에요.',
  },
  {
    number: '2',
    title: '다이어트는 크기만 줄여요',
    description: '식이 조절과 운동으로는 지방세포의 크기만 줄일 수 있어요. 멈추면 다시 커지는 이유입니다.',
  },
  {
    number: '3',
    title: '특정 부위는 끝까지 남아요',
    description: '유전적으로 지방이 잘 빠지지 않는 부위가 있어요. 복부, 허벅지, 팔뚝 등이 대표적입니다.',
  },
]

export default function WhySection() {
  return (
    <section className="py-16 bg-gradient-to-br from-navy-900 to-slate-900 text-white">
      <div className="max-w-lg mx-auto px-5">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10"
        >
          <h2 className="text-2xl font-bold mb-2 text-white">
            왜 <span className="text-blue-400">빠지지 않을까요?</span>
          </h2>
          <p className="text-slate-400">
            과학적으로 증명된 이유가 있습니다
          </p>
        </motion.div>

        <div className="space-y-4">
          {reasons.map((reason, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white/10 backdrop-blur-sm rounded-2xl p-5 border border-white/10"
            >
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-blue-500/20 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-lg font-bold text-blue-400">{reason.number}</span>
                </div>
                <div>
                  <h3 className="font-semibold mb-2 text-white">
                    {reason.title}
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    {reason.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-8"
        >
          <div className="bg-blue-500/20 border border-blue-400/30 rounded-2xl px-5 py-4 text-center">
            <p className="font-medium text-white">
              지방세포를 <span className="text-blue-400 font-bold">직접 줄여야</span> 진짜 해결입니다
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
