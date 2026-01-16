'use client'

import { ReactNode } from 'react'
import { motion } from 'framer-motion'

interface SnapSectionProps {
    children: ReactNode
    className?: string
    bgImage?: string
    overlay?: boolean
}

export default function SnapSection({
    children,
    className = '',
    bgImage,
    overlay = false
}: SnapSectionProps) {
    return (
        <section
            className={`relative w-full h-[100dvh] snap-start flex flex-col overflow-hidden shrink-0 ${className}`}
        >
            {/* 배경 이미지 (옵션) */}
            {bgImage && (
                <div
                    className="absolute inset-0 bg-cover bg-center z-0"
                    style={{ backgroundImage: `url(${bgImage})` }}
                />
            )}

            {/* 오버레이 (옵션) */}
            {overlay && (
                <div className="absolute inset-0 bg-black/40 z-0 user-select-none pointer-events-none" />
            )}

            {/* 컨텐츠 영역 */}
            <div className="relative z-10 w-full h-full flex flex-col">
                {children}
            </div>
        </section>
    )
}
