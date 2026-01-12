'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'

const transformations = [
  { id: 1, area: '복부', reduction: '-8cm' },
  { id: 2, area: '허벅지', reduction: '-5cm' },
  { id: 3, area: '팔뚝', reduction: '-3cm' },
  { id: 4, area: '턱선', reduction: 'V라인' },
]

export default function TransformationSection() {
  const [activeTab, setActiveTab] = useState(0)

  return (
    <section className="py-20 md:py-28 bg-zinc-50">
      <div className="max-w-6xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="font-heading text-3xl md:text-5xl font-bold text-zinc-900 mb-4">
            실제 변화를 확인하세요
          </h2>
          <p className="text-lg text-zinc-600">
            OUT FIT으로 달라진 실제 사례입니다
          </p>
        </motion.div>

        {/* Tab Navigation */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {transformations.map((item, index) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(index)}
              className={`px-6 py-3 rounded-full font-medium transition-all ${
                activeTab === index
                  ? 'bg-zinc-900 text-white'
                  : 'bg-white text-zinc-600 hover:bg-zinc-100'
              }`}
            >
              {item.area}
            </button>
          ))}
        </div>

        {/* Before/After Placeholder */}
        <motion.div
          key={activeTab}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
          className="max-w-4xl mx-auto"
        >
          <div className="bg-white rounded-3xl overflow-hidden shadow-xl">
            {/* Placeholder for B/A Image */}
            <div className="aspect-[16/9] bg-gradient-to-br from-zinc-200 to-zinc-300 flex items-center justify-center">
              <div className="text-center p-8">
                <div className="w-20 h-20 bg-zinc-400 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-10 h-10 text-zinc-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
                <p className="text-zinc-500 font-medium mb-2">Before / After 사진</p>
                <p className="text-zinc-400 text-sm">실제 이미지로 교체 필요</p>
              </div>
            </div>

            {/* Info */}
            <div className="p-6 md:p-8 flex justify-between items-center">
              <div>
                <p className="text-zinc-500 text-sm mb-1">시술 부위</p>
                <p className="text-xl font-semibold text-zinc-900">
                  {transformations[activeTab].area}
                </p>
              </div>
              <div className="text-right">
                <p className="text-zinc-500 text-sm mb-1">변화</p>
                <p className="text-3xl font-bold text-violet-600">
                  {transformations[activeTab].reduction}
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Dots Navigation */}
        <div className="flex justify-center gap-2 mt-8">
          {transformations.map((_, index) => (
            <button
              key={index}
              onClick={() => setActiveTab(index)}
              className={`w-2 h-2 rounded-full transition-all ${
                activeTab === index ? 'bg-violet-600 w-6' : 'bg-zinc-300'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
