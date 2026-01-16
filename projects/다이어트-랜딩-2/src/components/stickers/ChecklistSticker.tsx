'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import clsx from 'clsx'

interface ChecklistItem {
    text: string
    percentage: number // 공감 퍼센트
    count?: string // 참여 인원 (옵션)
}

interface ChecklistStickerProps {
    title: string
    items: ChecklistItem[]
}

export default function ChecklistSticker({ title, items }: ChecklistStickerProps) {
    const [checkedItems, setCheckedItems] = useState<number[]>([])

    const toggleItem = (index: number) => {
        if (checkedItems.includes(index)) {
            setCheckedItems(checkedItems.filter((i) => i !== index))
        } else {
            setCheckedItems([...checkedItems, index])
        }
    }

    const allChecked = items.length > 0 && checkedItems.length === items.length

    return (
        <div className="max-w-[340px] sm:max-w-[400px] w-full mx-auto my-4 relative z-20">
            <div className="bg-white rounded-xl overflow-hidden shadow-xl transform rotate-1 transition-transform duration-300 hover:rotate-0">
                {/* 헤더 */}
                <div className={clsx(
                    "p-5 pb-4 text-center border-b-2 border-dashed transition-colors duration-300",
                    allChecked ? "bg-primary-50 border-primary-100" : "bg-white border-gray-100"
                )}>
                    <h3 className="text-2xl font-black text-black leading-tight">
                        {title}
                    </h3>
                    <p className="text-xs text-gray-400 mt-1.5 font-medium">
                        {allChecked ? "🔥 당신은 변화가 필요해요! 🔥" : "해당되는 항목을 터치해보세요"}
                    </p>
                </div>

                {/* 리스트 */}
                <div className="p-3 bg-white space-y-2">
                    {items.map((item, index) => {
                        const isChecked = checkedItems.includes(index)
                        return (
                            <motion.button
                                key={index}
                                onClick={() => toggleItem(index)}
                                whileTap={{ scale: 0.98 }}
                                layout
                                className={clsx(
                                    "w-full block p-4 rounded-lg transition-all duration-300 relative overflow-hidden",
                                    isChecked ? "bg-gray-50 ring-1 ring-inset ring-gray-200" : "bg-transparent hover:bg-gray-50"
                                )}
                            >
                                <div className="flex items-center relative z-10">
                                    {/* 체크박스 */}
                                    <div className={clsx(
                                        "w-7 h-7 rounded-full border-2 mr-3 flex items-center justify-center shrink-0 transition-all duration-300",
                                        isChecked ? "bg-coral-500 border-coral-500" : "bg-white border-gray-300"
                                    )}>
                                        {isChecked && (
                                            <motion.svg
                                                initial={{ scale: 0 }}
                                                animate={{ scale: 1 }}
                                                className="w-4 h-4 text-white"
                                                fill="none"
                                                viewBox="0 0 24 24"
                                                stroke="currentColor"
                                                strokeWidth="3"
                                            >
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                                            </motion.svg>
                                        )}
                                    </div>

                                    {/* 텍스트 */}
                                    <span className={clsx(
                                        "text-base font-bold text-left flex-1 transition-colors",
                                        isChecked ? "text-gray-900" : "text-gray-800"
                                    )}>
                                        {item.text}
                                    </span>
                                </div>

                                {/* 통계 바 (확장) */}
                                <AnimatePresence>
                                    {isChecked && (
                                        <motion.div
                                            initial={{ height: 0, opacity: 0, marginTop: 0 }}
                                            animate={{ height: 'auto', opacity: 1, marginTop: 10 }}
                                            exit={{ height: 0, opacity: 0, marginTop: 0 }}
                                            className="w-full relative z-0"
                                        >
                                            <div className="flex items-center justify-between text-xs text-gray-500 mb-1.5 px-1">
                                                <span>{item.count || '2,400+'}명 공감</span>
                                                <span className="font-bold text-coral-500">{item.percentage}%</span>
                                            </div>
                                            <div className="w-full h-2.5 bg-gray-200 rounded-full overflow-hidden">
                                                <motion.div
                                                    initial={{ width: 0 }}
                                                    animate={{ width: `${item.percentage}%` }}
                                                    transition={{ delay: 0.1, duration: 0.8, ease: "easeOut" }}
                                                    className="h-full bg-gradient-to-r from-coral-400 to-coral-500 rounded-full"
                                                />
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </motion.button>
                        )
                    })}
                </div>
            </div>

            {/* 장식용 테이프 */}
            <div className="absolute top-[-10px] left-1/2 -translate-x-1/2 w-24 h-6 bg-white/30 backdrop-blur-sm -rotate-2 shadow-sm pointer-events-none" />
        </div>
    )
}
