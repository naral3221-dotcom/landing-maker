'use client'

import { motion } from 'framer-motion'
import SnapSection from '@/components/layout/SnapSection'
import InBodySheet from '@/components/stickers/InBodySheet'
import { SAFE_AREA } from '@/components/layout/SafeArea'

export default function ProductStory() {
    return (
        <SnapSection className="bg-gradient-to-br from-blue-900 via-slate-900 to-slate-900 relative overflow-hidden">
            {/* 배경 장식 */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-20 left-10 w-32 h-32 bg-blue-500/20 rounded-full blur-3xl" />
                <div className="absolute bottom-40 right-10 w-40 h-40 bg-purple-500/10 rounded-full blur-3xl" />
            </div>

            {/* 컨텐츠 - Safe Area 적용 */}
            <div className={`relative z-10 w-full h-full flex flex-col ${SAFE_AREA.top} ${SAFE_AREA.bottom} ${SAFE_AREA.padding} max-w-md mx-auto`}>
                {/* 상단 타이틀 */}
                <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    className="text-center mb-3"
                >
                    <span className="inline-block px-3 py-1 bg-white/10 rounded-full text-[11px] text-white/80 mb-1.5">
                        실제 회원 데이터
                    </span>
                    <h2 className="text-xl font-black text-white">
                        75일간의 변화
                    </h2>
                </motion.div>

                {/* 인바디 카드 - 메인 */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.1 }}
                    className="flex-1 bg-white rounded-2xl shadow-2xl overflow-hidden min-h-0"
                >
                    <InBodySheet />
                </motion.div>

                {/* 하단 안내 */}
                <motion.p
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ delay: 0.3 }}
                    className="text-center text-white/50 text-[11px] mt-3"
                >
                    위고밸런스 프로그램 75일 진행 결과
                </motion.p>
            </div>
        </SnapSection>
    )
}
