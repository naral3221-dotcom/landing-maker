'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import SnapSection from '@/components/layout/SnapSection'
import { SAFE_AREA } from '@/components/layout/SafeArea'

const reviews = [
    {
        id: 1,
        name: "lovely_diet",
        content: "위고비 맞고 3주만에 -5kg 감량했어요! 진짜 식욕이 뚝 떨어짐... 신기해요",
        time: "2시간 전"
    },
    {
        id: 2,
        name: "gym_rat_korea",
        content: "운동해도 안 빠지던 뱃살이 마운자로 병행하니까 쑥 빠지네요. 내과 쌤 상담도 너무 친절하심",
        time: "5시간 전"
    },
    {
        id: 3,
        name: "summer_ready",
        content: "주사 안 아프냐고 물어보시는데 진짜 1도 안 아파요 ㅎㅎ 그냥 톡 하고 끝!",
        time: "어제"
    }
]

export default function ReviewStory() {
    const [index, setIndex] = useState(0)

    const nextReview = () => {
        setIndex((prev) => (prev + 1) % reviews.length)
    }

    return (
        <SnapSection className="bg-gradient-to-br from-indigo-900 to-purple-900 text-white">
            <div
                className={`w-full h-full flex flex-col ${SAFE_AREA.top} ${SAFE_AREA.bottom} ${SAFE_AREA.padding} max-w-md mx-auto`}
                onClick={nextReview}
            >
                {/* 상단 타이틀 */}
                <div className="text-center mb-4">
                    <span className="inline-block px-3 py-1 bg-white/10 rounded-full text-[11px] text-white/80 mb-1.5">
                        REAL REVIEW
                    </span>
                    <h2 className="text-xl font-black text-white">
                        실제 후기
                    </h2>
                    <p className="text-white/50 text-xs mt-1">
                        탭해서 더 보기
                    </p>
                </div>

                {/* 리뷰 카드 영역 */}
                <div className="flex-1 relative min-h-0">
                    <AnimatePresence mode="popLayout">
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.9, rotate: -3 }}
                            animate={{ opacity: 1, scale: 1, rotate: 0 }}
                            exit={{ opacity: 0, scale: 1.1, x: 150 }}
                            transition={{ type: "spring", damping: 20 }}
                            className="absolute inset-0 flex items-center justify-center"
                        >
                            <div className="bg-black/40 backdrop-blur-md p-5 rounded-2xl border border-white/10 shadow-2xl w-full max-w-sm">
                                {/* 프로필 */}
                                <div className="flex items-center gap-3 mb-4">
                                    <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-600 p-[2px]">
                                        <div className="w-full h-full rounded-full bg-gray-600 flex items-center justify-center text-white text-xs font-bold">
                                            {reviews[index].name[0].toUpperCase()}
                                        </div>
                                    </div>
                                    <div>
                                        <div className="font-bold text-sm">{reviews[index].name}</div>
                                        <div className="text-[10px] text-white/50">{reviews[index].time}</div>
                                    </div>
                                </div>

                                {/* 내용 */}
                                <p className="text-base leading-relaxed mb-4">
                                    "{reviews[index].content}"
                                </p>

                                {/* 별점 */}
                                <div className="flex gap-0.5">
                                    {[...Array(5)].map((_, i) => (
                                        <span key={i} className="text-yellow-400 text-sm">★</span>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    </AnimatePresence>

                    {/* 뒤 카드 효과 */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-sm h-48 bg-white/5 rounded-2xl -z-10 rotate-2 scale-95" />
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-sm h-48 bg-white/5 rounded-2xl -z-20 rotate-4 scale-90" />
                </div>

                {/* 인디케이터 */}
                <div className="flex justify-center gap-1.5 mt-3">
                    {reviews.map((_, i) => (
                        <div
                            key={i}
                            className={`w-1.5 h-1.5 rounded-full transition-colors ${i === index ? 'bg-white' : 'bg-white/30'}`}
                        />
                    ))}
                </div>
            </div>
        </SnapSection>
    )
}
