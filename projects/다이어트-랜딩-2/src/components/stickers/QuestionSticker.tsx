'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'

interface QuestionStickerProps {
    title?: string
    placeholder?: string
}

export default function QuestionSticker({
    title = "무엇이든 물어보세요",
    placeholder = "질문을 입력하세요..."
}: QuestionStickerProps) {
    const [typed, setTyped] = useState("")
    const [isFocused, setIsFocused] = useState(false)

    return (
        <div className="max-w-[280px] w-full mx-auto my-6">
            <div className="bg-white rounded-xl overflow-hidden shadow-lg p-4 pb-6">
                <div className="flex items-center gap-3 mb-3">
                    <div className="w-8 h-8 rounded-full bg-gray-200 overflow-hidden">
                        {/* Placeholder Avatar */}
                        <div className="w-full h-full bg-gradient-to-br from-primary-500 to-coral-500" />
                    </div>
                    <span className="text-sm font-bold text-black">{title}</span>
                </div>

                <div
                    className={`bg-gray-100 rounded-lg p-4 min-h-[80px] transition-colors ${isFocused ? 'bg-gray-50 ring-2 ring-primary-200' : ''}`}
                >
                    <input
                        type="text"
                        value={typed}
                        onChange={(e) => setTyped(e.target.value)}
                        onFocus={() => setIsFocused(true)}
                        onBlur={() => setIsFocused(false)}
                        placeholder={placeholder}
                        className="w-full bg-transparent border-none outline-none text-black placeholder-gray-400 text-sm font-medium"
                    />
                </div>
            </div>
        </div>
    )
}
