'use client'

import React from 'react'
import SnapSection from '@/components/layout/SnapSection'
import ChecklistSticker from '@/components/stickers/ChecklistSticker'
import { SAFE_AREA } from '@/components/layout/SafeArea'

export default function ProblemStory() {
    return (
        <SnapSection className="bg-gradient-to-b from-orange-50 to-white text-gray-900">
            <div className={`w-full h-full flex flex-col ${SAFE_AREA.top} ${SAFE_AREA.bottom} ${SAFE_AREA.padding} max-w-md mx-auto relative overflow-hidden`}>
                {/* 장식용 배경 요소 */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-orange-200/50 rounded-full blur-3xl" />
                <div className="absolute bottom-20 left-0 w-48 h-48 bg-red-100/50 rounded-full blur-3xl" />

                <div className="relative z-10 flex flex-col h-full">
                    {/* 상단 타이틀 */}
                    <div className="text-center mb-4">
                        <span className="inline-block px-3 py-1 bg-black text-white text-[11px] font-bold rounded-full mb-2">
                            SELF TEST
                        </span>
                        <h2 className="text-2xl font-black leading-tight text-gray-900">
                            다이어트 실패 유형
                        </h2>
                        <p className="text-gray-500 text-sm mt-1">
                            하나라도 해당된다면 꼭 상담 받아보세요!
                        </p>
                    </div>

                    {/* 체크리스트 */}
                    <div className="flex-1 min-h-0">
                        <ChecklistSticker
                            title="나의 고민 체크리스트"
                            items={[
                                { text: "식욕 참기가 너무 힘들어요", percentage: 92, count: "12,403" },
                                { text: "매번 요요가 와서 지쳐요", percentage: 87, count: "8,211" },
                                { text: "운동할 시간이 거의 없어요", percentage: 97, count: "6,932" },
                            ]}
                        />
                    </div>

                    {/* 하단 안내 */}
                    <p className="text-center text-gray-400 text-[11px] mt-3">
                        * 2개 이상 해당 시 전문 상담 권장
                    </p>
                </div>
            </div>
        </SnapSection>
    )
}
