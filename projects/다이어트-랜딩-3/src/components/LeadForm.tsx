'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { leadFormSchema, LeadFormData, programOptions } from '@/lib/schema'

export default function LeadForm() {
  const [isSubmitted, setIsSubmitted] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<LeadFormData>({
    resolver: zodResolver(leadFormSchema),
  })

  const onSubmit = async (data: LeadFormData) => {
    try {
      const response = await fetch('/api/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })

      const result = await response.json()

      if (result.success) {
        setIsSubmitted(true)
        reset()
      } else {
        alert(result.error || '제출에 실패했습니다. 다시 시도해주세요.')
      }
    } catch {
      alert('오류가 발생했습니다. 다시 시도해주세요.')
    }
  }



  if (isSubmitted) {
    return (
      <section id="lead-form" className="story-section relative overflow-hidden h-full bg-gradient-to-br from-pink-50 to-purple-50">
        <div className="relative z-10 h-full w-full flex flex-col">
          {/* Profile Area - 좌측 상단 고정 */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="absolute top-8 left-4 z-20"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-r from-pink-500 to-purple-500 p-[2px]">
                <div className="w-full h-full rounded-full bg-white flex items-center justify-center">
                  <span className="text-sm">✅</span>
                </div>
              </div>
              <div>
                <p className="text-gray-800 text-sm font-semibold">balancelab_diet</p>
                <p className="text-green-600 text-xs font-medium">신청 완료! 🎉</p>
              </div>
            </div>
          </motion.div>

          <div className="flex-1 flex items-center justify-center px-6">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="w-full max-w-sm bg-white rounded-2xl p-8 text-center shadow-lg"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: 'spring' }}
                className="w-20 h-20 bg-gradient-to-r from-green-400 to-teal-400 rounded-full flex items-center justify-center mx-auto mb-6"
              >
                <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </motion.div>

              <h3 className="text-2xl font-bold text-gray-900 mb-3">신청 완료!</h3>
              <p className="text-gray-600 mb-6">
                곧 연락드릴게요 💕
              </p>

              <button
                onClick={() => setIsSubmitted(false)}
                className="text-gray-500 hover:text-gray-700 text-sm underline"
              >
                다시 신청하기
              </button>
            </motion.div>
          </div>

          <div className="pb-28" />
        </div>
      </section>
    )
  }

  return (
    <section id="lead-form" className="story-section relative overflow-hidden h-full bg-gradient-to-br from-pink-50 to-purple-50">
      {/* Background */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-80 h-80 bg-pink-200/30 rounded-full blur-3xl" />

      <div className="relative z-10 h-full w-full flex flex-col">
        {/* Profile Area - 좌측 상단 고정 */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="absolute top-8 left-4 z-20"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-r from-pink-500 to-purple-500 p-[2px]">
              <div className="w-full h-full rounded-full bg-white flex items-center justify-center">
                <span className="text-sm">📝</span>
              </div>
            </div>
            <div>
              <p className="text-gray-800 text-sm font-semibold">balancelab_diet</p>
              <p className="text-pink-500 text-xs font-medium">상담 신청하기 💕</p>
            </div>
          </div>
        </motion.div>

        {/* Main Content */}
        <div className="flex-1 flex flex-col justify-center items-center px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-4"
          >
            <span className="inline-block px-4 py-2 bg-gradient-to-r from-pink-500 to-purple-500 text-white rounded-lg text-sm font-bold shadow-lg mb-3">
              📝 상담 신청
            </span>
            <h2 className="text-2xl xs:text-3xl font-black text-gray-900">
              나도 해볼래?
            </h2>
            <p className="text-gray-500 mt-1 text-sm">
              30초면 끝나요 ⚡
            </p>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            onSubmit={handleSubmit(onSubmit)}
            className="w-full max-w-sm bg-white rounded-2xl p-5 shadow-lg"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Name */}
            <div className="mb-3">
              <label className="block text-gray-700 text-sm font-medium mb-1">이름</label>
              <input
                type="text"
                placeholder="홍길동"
                {...register('name')}
                className="form-input py-3"
              />
              {errors.name && (
                <p className="text-pink-500 text-xs mt-1">{errors.name.message}</p>
              )}
            </div>

            {/* Phone */}
            <div className="mb-3">
              <label className="block text-gray-700 text-sm font-medium mb-1">연락처</label>
              <input
                type="tel"
                placeholder="010-1234-5678"
                {...register('phone')}
                className="form-input py-3"
              />
              {errors.phone && (
                <p className="text-pink-500 text-xs mt-1">{errors.phone.message}</p>
              )}
            </div>

            {/* Program */}
            <div className="mb-4">
              <label className="block text-gray-700 text-sm font-medium mb-1">관심 프로그램</label>
              <div className="grid grid-cols-2 gap-2">
                {programOptions.map((option) => (
                  <label
                    key={option.value}
                    className="relative flex items-center gap-2 p-2.5 rounded-xl bg-gray-50 border border-gray-200 cursor-pointer hover:bg-pink-50 hover:border-pink-200 transition-all"
                  >
                    <input
                      type="radio"
                      value={option.value}
                      {...register('program')}
                      className="w-3.5 h-3.5 accent-pink-500"
                    />
                    <span className="text-xs text-gray-700">{option.label}</span>
                  </label>
                ))}
              </div>
              {errors.program && (
                <p className="text-pink-500 text-xs mt-1">{errors.program.message}</p>
              )}
            </div>

            {/* Consent */}
            <div className="mb-4">
              <label className="flex items-start gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  {...register('consent')}
                  className="mt-0.5 w-4 h-4 rounded accent-pink-500"
                />
                <span className="text-xs text-gray-500 leading-relaxed">
                  개인정보 수집 및 이용에 동의합니다
                </span>
              </label>
              {errors.consent && (
                <p className="text-pink-500 text-xs mt-1">{errors.consent.message}</p>
              )}
            </div>

            {/* Submit */}
            <motion.button
              type="submit"
              disabled={isSubmitting}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="cta-button w-full py-3 text-base disabled:opacity-50"
            >
              {isSubmitting ? (
                <span className="flex items-center justify-center gap-2">
                  <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                  신청 중...
                </span>
              ) : (
                '무료 상담 신청하기 💕'
              )}
            </motion.button>

            <p className="text-center text-gray-400 text-xs mt-3">
              신청 후 24시간 내 연락드려요
            </p>
          </motion.form>
        </div>

        {/* Bottom Space */}
        <div className="pb-28" />
      </div>
    </section>
  )
}
