'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'

interface PollStickerProps {
    question: string
    optionA: string
    optionB: string
}

export default function PollSticker({ question, optionA, optionB }: PollStickerProps) {
    const [selected, setSelected] = useState<'A' | 'B' | null>(null)

    // 랜덤 퍼센트 생성 (실감나는 연출)
    const [percentA] = useState(64)
    const percentB = 100 - percentA

    return (
        <div className="max-w-[280px] w-full mx-auto my-6">
            <div className="bg-white rounded-xl overflow-hidden shadow-lg transform rotate-[-2deg] hover:rotate-[0deg] transition-transform duration-300">
                {/* 질문 영역 */}
                <div className="p-4 pb-2 text-center">
                    <h3 className="text-lg font-bold text-black leading-tight">
                        {question}
                    </h3>
                </div>

                {/* 투표 버튼 영역 */}
                <div className="flex">
                    {/* 옵션 A */}
                    <button
                        onClick={() => !selected && setSelected('A')}
                        className="relative flex-1 h-12 border-t border-r border-gray-100 group"
                    >
                        {selected && (
                            <motion.div
                                initial={{ height: 0 }}
                                animate={{ height: `${percentA}%` }}
                                className="absolute bottom-0 left-0 right-0 bg-green-100 z-0 opacity-50 transition-all"
                            />
                        )}
                        <div className="relative z-10 w-full h-full flex flex-col items-center justify-center">
                            <span className={`font-medium ${selected === 'A' ? 'text-green-600' : 'text-gray-600'}`}>
                                {optionA}
                            </span>
                            {selected && <span className="text-xs font-bold text-black">{percentA}%</span>}
                        </div>
                    </button>

                    {/* 옵션 B */}
                    <button
                        onClick={() => !selected && setSelected('B')}
                        className="relative flex-1 h-12 border-t border-gray-100 group"
                    >
                        {selected && (
                            <motion.div
                                initial={{ height: 0 }}
                                animate={{ height: `${percentB}%` }}
                                className="absolute bottom-0 left-0 right-0 bg-red-100 z-0 opacity-50 transition-all"
                            />
                        )}
                        <div className="relative z-10 w-full h-full flex flex-col items-center justify-center">
                            <span className={`font-medium ${selected === 'B' ? 'text-red-600' : 'text-gray-600'}`}>
                                {optionB}
                            </span>
                            {selected && <span className="text-xs font-bold text-black">{percentB}%</span>}
                        </div>
                    </button>
                </div>
            </div>
        </div>
    )
}
