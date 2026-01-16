'use client'

import { motion } from 'framer-motion'

// 인바디 전후 데이터 (실제 데이터로 교체 필요)
const inbodyData = [
  { label: '체중', before: '78kg', after: '65kg', change: '-13kg', color: 'text-rose-500' },
  { label: '체지방량', before: '28kg', after: '18kg', change: '-10kg', color: 'text-green-500' },
  { label: '골격근량', before: '26kg', after: '27kg', change: '+1kg', color: 'text-blue-500' },
  { label: '체지방률', before: '35.9%', after: '27.7%', change: '-8.2%', color: 'text-purple-500' },
]

export default function InbodySection() {
  return (
    <section className="story-section relative overflow-hidden h-full bg-gradient-to-br from-blue-50 to-indigo-50">
      {/* Background Elements */}
      <div className="absolute top-20 -right-20 w-72 h-72 bg-blue-200/30 rounded-full blur-3xl" />
      <div className="absolute bottom-10 -left-20 w-64 h-64 bg-indigo-200/30 rounded-full blur-3xl" />

      <div className="relative z-10 h-full w-full flex flex-col">
        {/* Instagram Story Profile Area - 좌측 상단 고정 */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="absolute top-8 left-4 z-20"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-r from-blue-500 to-indigo-500 p-[2px]">
              <div className="w-full h-full rounded-full bg-white flex items-center justify-center">
                <span className="text-sm">📊</span>
              </div>
            </div>
            <div>
              <p className="text-gray-800 text-sm font-semibold">balancelab_diet</p>
              <p className="text-blue-500 text-xs font-medium">인바디 변화 📈</p>
            </div>
          </div>
        </motion.div>

        {/* Main Content */}
        <div className="flex-1 flex flex-col justify-center items-center px-6">
          {/* Sticker */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mb-4"
          >
            <span className="inline-block px-4 py-2 bg-gradient-to-r from-blue-500 to-indigo-500 text-white rounded-lg text-sm font-bold shadow-lg">
              📊 인바디 결과
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-2xl xs:text-3xl font-black text-gray-900 text-center mb-2"
          >
            숫자로 보는
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-xl font-bold text-blue-500 mb-6"
          >
            확실한 변화 💪
          </motion.p>

          {/* Inbody Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="w-full max-w-sm bg-white rounded-2xl p-4 shadow-sm border border-blue-100"
          >
            {/* Header */}
            <div className="flex justify-between items-center mb-4 pb-3 border-b border-gray-100">
              <span className="text-gray-500 text-sm">항목</span>
              <div className="flex gap-4">
                <span className="text-gray-400 text-xs w-14 text-center">Before</span>
                <span className="text-gray-400 text-xs w-14 text-center">After</span>
                <span className="text-gray-400 text-xs w-14 text-center">변화</span>
              </div>
            </div>

            {/* Data Rows */}
            {inbodyData.map((item, index) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 + index * 0.1 }}
                className="flex justify-between items-center py-3 border-b border-gray-50 last:border-0"
              >
                <span className="text-gray-800 font-medium text-sm">{item.label}</span>
                <div className="flex items-center gap-4">
                  <span className="text-gray-400 text-sm w-14 text-center">{item.before}</span>
                  <span className="text-gray-800 text-sm w-14 text-center font-semibold">{item.after}</span>
                  <span className={`${item.color} text-sm font-bold w-14 text-center`}>{item.change}</span>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Highlight */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1 }}
            className="mt-4 bg-white rounded-2xl px-6 py-3 shadow-md border border-gray-100"
          >
            <p className="text-gray-700 font-medium text-center">
              <span className="text-rose-500">체지방만</span> 빠지고
              <span className="text-green-500"> 근육은 유지!</span> 💪
            </p>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
            className="text-gray-400 text-xs text-center mt-4"
          >
            * 개인별 결과는 다를 수 있습니다
          </motion.p>
        </div>

        {/* Bottom Space */}
        <div className="pb-28" />
      </div>
    </section>
  )
}
