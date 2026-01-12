'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'

const faqs = [
  {
    question: '아프지 않나요?',
    answer: '시술 부위에 국소 마취를 진행하므로 시술 중 통증은 거의 없습니다. 시술 후에는 약간의 불편감이 있을 수 있지만 처방된 진통제로 충분히 관리됩니다.',
  },
  {
    question: '회복 기간은 얼마나 되나요?',
    answer: '대부분 1-2주 후 일상생활 복귀가 가능합니다. 부위와 개인차에 따라 다를 수 있으며, 압박복 착용이 권장됩니다.',
  },
  {
    question: '요요가 없나요?',
    answer: '지방세포를 직접 제거하므로 해당 부위의 요요 현상이 거의 없습니다. 다만 식이 조절 없이 체중이 크게 증가하면 남은 지방세포가 커질 수 있습니다.',
  },
  {
    question: '부작용은 없나요?',
    answer: '일시적인 붓기, 멍, 감각 둔화 등이 있을 수 있지만 대부분 자연스럽게 회복됩니다. 안전한 시술을 위해 사전 상담을 통해 충분히 안내해드립니다.',
  },
  {
    question: '비용은 어떻게 되나요?',
    answer: '1보틀당 15.9만원이며, 부위와 추출량에 따라 필요한 보틀 수가 달라집니다. 정확한 비용은 무료 상담을 통해 안내받으실 수 있습니다.',
  },
]

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  const scrollToForm = () => {
    document.getElementById('lead-form')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="py-20 md:py-28 bg-white">
      <div className="max-w-3xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-zinc-900 mb-4">
            자주 묻는 질문
          </h2>
          <p className="text-lg text-zinc-600">
            궁금하신 점이 있으신가요?
          </p>
        </motion.div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              className="border border-zinc-200 rounded-2xl overflow-hidden"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full px-6 py-5 flex items-center justify-between text-left bg-zinc-50 hover:bg-zinc-100 transition-colors"
              >
                <span className="font-semibold text-zinc-900">{faq.question}</span>
                <svg
                  className={`w-5 h-5 text-zinc-500 transition-transform ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {openIndex === index && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  transition={{ duration: 0.3 }}
                  className="px-6 py-5 bg-white"
                >
                  <p className="text-zinc-600 leading-relaxed">{faq.answer}</p>
                </motion.div>
              )}
            </motion.div>
          ))}
        </div>

        {/* Final CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-16 text-center bg-zinc-900 rounded-3xl p-8 md:p-12"
        >
          <h3 className="font-heading text-2xl md:text-3xl font-bold text-white mb-4">
            지금 시작하세요
          </h3>
          <p className="text-zinc-400 mb-2">합리적인 가격으로 확실한 변화를</p>
          <p className="text-2xl font-bold text-violet-400 mb-8">1보틀 15.9만원</p>
          <button
            onClick={scrollToForm}
            className="bg-violet-500 hover:bg-violet-600 text-white px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 hover:scale-105"
          >
            무료 상담 받기
          </button>
        </motion.div>
      </div>
    </section>
  )
}
