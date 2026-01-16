'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import SnapSection from '@/components/layout/SnapSection'
import QuestionSticker from '@/components/stickers/QuestionSticker'
import { SAFE_AREA } from '@/components/layout/SafeArea'

const faqs = [
    { q: "정말 2주 만에 효과가 있나요?", a: "네! 평균적으로 2-4주 내에 식욕 감소와 체중 변화를 경험하십니다." },
    { q: "요요 현상은 없나요?", a: "근육량 유지와 식습관 개선을 병행하여 요요를 최소화하는 프로그램입니다." },
    { q: "비용은 얼마인가요?", a: "현재 프로모션 진행 중입니다! 하단 상담 신청을 통해 맞춤 견적을 받아보세요." }
]

export default function FAQStory() {
    const [openIndex, setOpenIndex] = useState<number | null>(null)

    return (
        <SnapSection className="bg-warm-100 text-dark">
            <div className={`w-full h-full flex flex-col ${SAFE_AREA.top} ${SAFE_AREA.bottom} ${SAFE_AREA.padding} max-w-md mx-auto`}>

                <QuestionSticker title="궁금한 점을 물어보세요" placeholder="Type something..." />

                <div className="w-full max-w-sm mx-auto space-y-3 mt-4 flex-1 min-h-0 overflow-y-auto">
                    {faqs.map((faq, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: idx * 0.1 }}
                            className="bg-white rounded-xl shadow-sm overflow-hidden"
                        >
                            <button
                                onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                                className="w-full px-4 py-3 text-left font-bold text-sm flex justify-between items-center"
                            >
                                <span className="flex items-center gap-2">
                                    <span className="text-primary-500">Q.</span>
                                    {faq.q}
                                </span>
                                <motion.span
                                    animate={{ rotate: openIndex === idx ? 180 : 0 }}
                                    className="text-gray-400"
                                >
                                    ▼
                                </motion.span>
                            </button>
                            <AnimatePresence>
                                {openIndex === idx && (
                                    <motion.div
                                        initial={{ height: 0 }}
                                        animate={{ height: "auto" }}
                                        exit={{ height: 0 }}
                                        className="bg-gray-50 border-t border-gray-100"
                                    >
                                        <div className="px-4 py-3 text-sm text-gray-600 leading-relaxed">
                                            {faq.a}
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </motion.div>
                    ))}
                </div>

                <div className="mt-3 text-center">
                    <p className="text-gray-400 text-xs mb-2">더 많은 질문이 있다면?</p>
                    <button className="px-6 py-2 bg-black text-white rounded-full text-xs font-bold">
                        1:1 카톡 상담하기
                    </button>
                </div>
            </div>
        </SnapSection>
    )
}
