'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function InstaOverlay() {
    const [isMenuOpen, setIsMenuOpen] = useState(false)

    return (
        <div className="absolute inset-0 pointer-events-none z-50 overflow-hidden">
            {/* 상단 프로필 바 */}
            <div className="absolute top-0 left-0 right-0 px-4 pt-3 pb-10 bg-gradient-to-b from-black/50 to-transparent pointer-events-auto">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-600 p-[2px]">
                            <div className="w-full h-full rounded-full bg-black border-2 border-black overflow-hidden relative">
                                {/* 로고 이미지 대용 */}
                                <div className="absolute inset-0 bg-primary-500 flex items-center justify-center text-[10px] text-white font-bold">
                                    BL
                                </div>
                            </div>
                        </div>
                        <div className="flex flex-col">
                            <span className="text-white text-sm font-semibold flex items-center gap-1">
                                balancelab_official
                                <svg className="w-3 h-3 text-blue-500" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
                                </svg>
                            </span>
                            <span className="text-white/70 text-xs">Sponsored</span>
                        </div>
                    </div>

                    <div className="flex items-center gap-4">
                        <button
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                            className="text-white/90"
                        >
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 12h.01M12 12h.01M19 12h.01M6 12a1 1 0 11-2 0 1 1 0 012 0zm7 0a1 1 0 11-2 0 1 1 0 012 0zm7 0a1 1 0 11-2 0 1 1 0 012 0z" />
                            </svg>
                        </button>
                        <button className="text-white/90">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>
                    </div>
                </div>
            </div>


            {/* 하단 캡션 영역 (CTA 포함) */}
            <div className="absolute bottom-0 left-0 right-0 px-4 pt-8 pb-4 bg-gradient-to-t from-black/60 to-transparent pointer-events-auto">
                <button
                    onClick={() => setIsMenuOpen(true)}
                    className="flex items-center gap-3 group text-left w-full"
                >
                    <div className="bg-black/50 backdrop-blur-md rounded-full px-3 py-1 flex items-center gap-2 border border-white/10 group-active:scale-95 transition-transform">
                        <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                        <span className="text-white text-xs">상담 가능</span>
                    </div>
                    <div className="text-white/80 text-xs border-b border-white/30 pb-0.5 group-active:text-white group-active:border-white transition-all">
                        내과 전문의 1:1 관리
                    </div>
                </button>
            </div>

            {/* 상담 신청 모달 (메뉴 클릭 시 등장) */}
            <AnimatePresence>
                {isMenuOpen && (
                    <>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setIsMenuOpen(false)}
                            className="absolute inset-0 bg-black/60 z-50 pointer-events-auto backdrop-blur-sm"
                        />
                        <motion.div
                            initial={{ y: '100%' }}
                            animate={{ y: 0 }}
                            exit={{ y: '100%' }}
                            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                            className="absolute bottom-0 left-0 right-0 bg-white rounded-t-2xl p-6 z-50 pointer-events-auto"
                        >
                            <div className="flex flex-col gap-4">
                                <div className="text-center">
                                    <h3 className="text-xl font-bold text-gray-900">무료 상담 신청</h3>
                                    <p className="text-gray-500 text-sm mt-1">전문가와 1:1 상담을 통해 솔루션을 받아보세요.</p>
                                </div>
                                <button className="w-full bg-[#0095f6] hover:bg-[#1877f2] text-white font-bold py-3.5 rounded-xl shadow-lg">
                                    지금 무료 상담 받기
                                </button>
                                <button
                                    onClick={() => setIsMenuOpen(false)}
                                    className="w-full bg-gray-100 text-gray-600 font-bold py-3.5 rounded-xl"
                                >
                                    닫기
                                </button>
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </div>
    )
}
