'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'

const faqs = [
  {
    question: '시술 시간은 얼마나 걸리나요?',
    answer: '부위에 따라 다르지만, 일반적으로 40분 내외로 진행됩니다. 시술 직후 바로 일상생활이 가능합니다.',
  },
  {
    question: '아프지 않나요?',
    answer: '시술 전 마취 크림을 도포하기 때문에 통증은 거의 느껴지지 않습니다. 개인에 따라 약간의 뻐근함이 있을 수 있지만 일상생활에 지장이 없는 정도입니다.',
  },
  {
    question: '효과는 언제부터 보이나요?',
    answer: '시술 후 1-2주 정도 지나면 붓기가 빠지면서 효과가 나타나기 시작합니다. 최종 결과는 약 4주 후에 확인할 수 있습니다.',
  },
  {
    question: '부작용은 없나요?',
    answer: '시술 후 일시적인 붓기, 멍, 약간의 뻣뻣함이 있을 수 있지만 대부분 1-2주 내에 사라집니다. 안전한 성분과 검증된 방법으로 시술합니다.',
  },
  {
    question: '몇 번 시술해야 하나요?',
    answer: '개인의 지방량과 희망하는 결과에 따라 다르지만, 일반적으로 2-4회 시술을 권장합니다. 상담 시 맞춤 플랜을 안내해드립니다.',
  },
  {
    question: '가격은 얼마인가요?',
    answer: '1보틀당 15.9만원입니다. 부위와 지방량에 따라 필요한 보틀 수가 달라지며, 상담 시 정확한 견적을 안내해드립니다.',
  },
]

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <section className="py-16 bg-surface-50">
      <div className="max-w-lg mx-auto px-5">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8"
        >
          <h2 className="text-2xl font-bold text-navy-900 mb-2">
            자주 묻는 <span className="text-blue-600">질문</span>
          </h2>
          <p className="text-slate-600 text-sm">
            궁금하신 점을 확인하세요
          </p>
        </motion.div>

        <div className="space-y-3">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-sm"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full px-5 py-4 flex items-center justify-between text-left"
              >
                <span className="font-medium text-navy-900 text-sm pr-4">
                  {faq.question}
                </span>
                <span className={`flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center transition-all ${
                  openIndex === index ? 'bg-navy-800 text-white' : 'bg-slate-100 text-slate-400'
                }`}>
                  <svg
                    className={`w-4 h-4 transition-transform ${openIndex === index ? 'rotate-180' : ''}`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </span>
              </button>
              <motion.div
                initial={false}
                animate={{
                  height: openIndex === index ? 'auto' : 0,
                  opacity: openIndex === index ? 1 : 0,
                }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden"
              >
                <p className="px-5 pb-4 text-sm text-slate-600 leading-relaxed">
                  {faq.answer}
                </p>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
