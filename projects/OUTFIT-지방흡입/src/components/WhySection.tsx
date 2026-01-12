'use client'

import { motion } from 'framer-motion'

export default function WhySection() {
  return (
    <section className="py-20 md:py-28 bg-zinc-900 text-white">
      <div className="max-w-6xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-heading text-3xl md:text-5xl font-bold mb-4">
            왜 <span className="text-violet-400">빠지지 않을까요?</span>
          </h2>
          <p className="text-lg text-zinc-400">
            과학적으로 증명된 이유가 있습니다
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Step 1 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="bg-zinc-800 rounded-2xl p-8 text-center"
          >
            <div className="w-16 h-16 bg-violet-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
              <span className="text-2xl font-bold text-violet-400">1</span>
            </div>
            <h3 className="font-heading text-xl font-semibold mb-4">
              지방세포 수는 정해져 있어요
            </h3>
            <p className="text-zinc-400">
              성인이 된 후 지방세포의 수는 거의 변하지 않습니다. 다이어트를 해도 세포의 크기만 줄어들 뿐이에요.
            </p>
          </motion.div>

          {/* Step 2 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="bg-zinc-800 rounded-2xl p-8 text-center"
          >
            <div className="w-16 h-16 bg-violet-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
              <span className="text-2xl font-bold text-violet-400">2</span>
            </div>
            <h3 className="font-heading text-xl font-semibold mb-4">
              다이어트는 크기만 줄여요
            </h3>
            <p className="text-zinc-400">
              식이 조절과 운동으로는 지방세포의 크기만 줄일 수 있어요. 멈추면 다시 커지는 이유입니다.
            </p>
          </motion.div>

          {/* Step 3 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="bg-zinc-800 rounded-2xl p-8 text-center"
          >
            <div className="w-16 h-16 bg-violet-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
              <span className="text-2xl font-bold text-violet-400">3</span>
            </div>
            <h3 className="font-heading text-xl font-semibold mb-4">
              특정 부위는 끝까지 남아요
            </h3>
            <p className="text-zinc-400">
              유전적으로 지방이 잘 빠지지 않는 부위가 있어요. 복부, 허벅지, 팔뚝 등이 대표적입니다.
            </p>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 text-center"
        >
          <div className="inline-block bg-violet-500/20 border border-violet-500/30 rounded-2xl px-8 py-6">
            <p className="text-xl md:text-2xl font-medium">
              지방세포를 <span className="text-violet-400 font-bold">직접 줄여야</span> 진짜 해결입니다
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
