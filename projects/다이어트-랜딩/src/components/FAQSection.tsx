'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const faqs = [
  {
    question: '개념원리 다이어트는 어떤 프로그램인가요?',
    answer: '개념원리 다이어트는 정밀 검사를 통해 개인의 체질, 대사량, 호르몬 상태를 분석하고, 그 결과를 바탕으로 1:1 맞춤형 다이어트 프로그램을 설계하는 과학적 접근 방식의 다이어트입니다.',
  },
  {
    question: '어떤 검사를 하나요?',
    answer: '체성분 분석, 인바디, 호르몬 혈액검사, 유기산검사, 비만유전자검사 등 총 9가지 정밀 검사를 진행합니다. 이를 통해 왜 살이 찌는지, 어떤 방법이 효과적인지 정확히 파악할 수 있습니다.',
  },
  {
    question: '부작용은 없나요?',
    answer: '내과 전문의가 직접 관리하며, 개인의 건강 상태에 맞게 안전한 방법으로 진행합니다. 정기적인 모니터링을 통해 부작용을 최소화합니다.',
  },
  {
    question: '얼마나 걸리나요?',
    answer: '개인의 목표와 상태에 따라 다르지만, 보통 3-6개월 프로그램을 권장합니다. 빠른 감량보다 건강한 감량과 유지를 목표로 합니다.',
  },
  {
    question: '요요가 오지 않나요?',
    answer: '개념원리 다이어트는 단순 체중 감량이 아닌 체질 개선을 목표로 합니다. 또한 감량 후에도 유지 프로그램을 통해 요요를 방지합니다.',
  },
]

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  const scrollToForm = () => {
    document.getElementById('lead-form')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-3xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <span className="text-primary font-semibold text-sm tracking-wider uppercase">FAQ</span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2 mb-4">
            자주 묻는 질문
          </h2>
        </motion.div>

        <div className="space-y-3">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
              className="bg-white rounded-xl overflow-hidden shadow-sm"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full px-6 py-5 text-left flex items-center justify-between hover:bg-gray-50 transition-colors"
              >
                <span className="font-semibold text-gray-900 pr-4">{faq.question}</span>
                <svg
                  className={`w-5 h-5 text-primary flex-shrink-0 transition-transform duration-300 ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="px-6 pb-5 text-gray-600 leading-relaxed">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

        {/* Final CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-16 text-center bg-white rounded-2xl p-10 shadow-sm"
        >
          <h3 className="text-2xl font-bold text-gray-900 mb-4">
            더 궁금한 점이 있으신가요?
          </h3>
          <p className="text-gray-600 mb-6">
            전문 상담사가 친절하게 답변해드립니다.<br />
            부담 없이 문의해주세요.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={scrollToForm}
              className="bg-primary hover:bg-primary-dark text-white px-8 py-4 rounded-full font-semibold transition-all duration-300 shadow-lg hover:shadow-primary/25"
            >
              무료 상담 신청하기
            </button>
            <a
              href="tel:1661-8581"
              className="border-2 border-primary text-primary hover:bg-primary hover:text-white px-8 py-4 rounded-full font-semibold transition-all duration-300"
            >
              1661-8581
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
