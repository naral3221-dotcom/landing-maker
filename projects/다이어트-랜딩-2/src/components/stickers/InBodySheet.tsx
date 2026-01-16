import { motion } from 'framer-motion'

export default function InBodySheet() {
    return (
        <div className="w-full h-full bg-gradient-to-br from-gray-50 to-white p-3 flex flex-col select-none">
            {/* 헤더 */}
            <div className="flex items-center justify-between mb-1.5">
                <div className="flex items-center gap-1.5">
                    <div className="w-1 h-4 bg-red-500 rounded-full" />
                    <span className="text-base font-black text-gray-900">InBody</span>
                </div>
                <span className="text-[10px] text-gray-400">체성분 분석</span>
            </div>

            {/* 기간 정보 */}
            <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                className="bg-blue-50 rounded-lg px-2.5 py-1.5 mb-2"
            >
                <div className="flex items-center justify-between">
                    <span className="text-[10px] text-blue-600 font-medium">25.01.14 → 25.03.11</span>
                    <span className="text-xs text-blue-700 font-bold">56일간의 여정</span>
                </div>
            </motion.div>

            {/* 핵심 성과 2개 */}
            <div className="grid grid-cols-2 gap-1.5 mb-2">
                <motion.div
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    className="bg-red-500 rounded-xl p-2.5 text-white text-center"
                >
                    <div className="text-[10px] opacity-80 mb-0.5">체중 감량</div>
                    <div className="text-2xl font-black leading-none">-10.3<span className="text-sm">kg</span></div>
                    <div className="text-[9px] opacity-70 mt-1">87.1kg → 76.8kg</div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, x: 10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    className="bg-gray-800 rounded-xl p-2.5 text-white text-center"
                >
                    <div className="text-[10px] opacity-80 mb-0.5">체지방 감소</div>
                    <div className="text-2xl font-black leading-none">-4.5<span className="text-sm">kg</span></div>
                    <div className="text-[9px] opacity-70 mt-1">28.4kg → 18.7kg</div>
                </motion.div>
            </div>

            {/* 세부 지표 - 한 줄로 */}
            <div className="flex items-center justify-center gap-4 bg-white rounded-lg px-3 py-2.5 border border-gray-100 mb-2">
                <div className="text-center">
                    <div className="flex items-center justify-center gap-1">
                        <span className="text-lg font-bold text-gray-900">32.4<span className="text-xs text-gray-400">kg</span></span>
                        <span className="text-[10px] font-semibold text-red-500">-2%</span>
                    </div>
                    <div className="text-[10px] text-gray-400">골격근량</div>
                </div>
                <div className="w-px h-8 bg-gray-200" />
                <div className="text-center">
                    <div className="flex items-center justify-center gap-1">
                        <span className="text-lg font-bold text-gray-900">26.3</span>
                        <span className="text-[10px] font-semibold text-red-500">-12%</span>
                    </div>
                    <div className="text-[10px] text-gray-400">BMI</div>
                </div>
                <div className="w-px h-8 bg-gray-200" />
                <div className="text-center">
                    <div className="flex items-center justify-center gap-1">
                        <span className="text-lg font-bold text-gray-900">24.4<span className="text-xs text-gray-400">%</span></span>
                        <span className="text-[10px] font-semibold text-red-500">-25%</span>
                    </div>
                    <div className="text-[10px] text-gray-400">체지방률</div>
                </div>
            </div>

            {/* 이 결과가 나온 이유 */}
            <motion.div
                initial={{ opacity: 0, y: 5 }}
                whileInView={{ opacity: 1, y: 0 }}
                className="flex-1 bg-gradient-to-r from-slate-800 to-slate-700 rounded-xl p-3 text-white"
            >
                <div className="text-[10px] text-white/60 mb-2 font-medium">💡 이런 관리를 받았어요</div>
                <div className="space-y-1.5">
                    <div className="flex items-center gap-2">
                        <span className="w-1 h-1 rounded-full bg-green-400" />
                        <span className="text-[11px]">내과 전문의가 체질 분석 후 <b>맞춤 약물 처방</b></span>
                    </div>
                    <div className="flex items-center gap-2">
                        <span className="w-1 h-1 rounded-full bg-green-400" />
                        <span className="text-[11px]">주 1회 <b>식단 피드백</b>으로 요요 없이 감량</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <span className="w-1 h-1 rounded-full bg-green-400" />
                        <span className="text-[11px]">매일 체중 기록 & <b>실시간 1:1 코칭</b></span>
                    </div>
                </div>
            </motion.div>
        </div>
    )
}
