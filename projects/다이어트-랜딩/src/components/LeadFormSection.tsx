'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { leadFormSchema, LeadFormData, ageOptions, goalOptions } from '@/lib/schema'

export default function LeadFormSection() {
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
      <section id="lead-form" className="py-20 bg-gradient-to-br from-cyan-50 to-emerald-50">
        <div className="max-w-lg mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-2xl p-10 shadow-lg"
          >
            <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg className="w-8 h-8 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-3">상담 신청 완료!</h3>
            <p className="text-gray-600 mb-6">
              빠른 시일 내에 연락드리겠습니다.<br />
              감사합니다.
            </p>
            <button
              onClick={() => setIsSubmitted(false)}
              className="text-primary hover:underline"
            >
              새로운 상담 신청하기
            </button>
          </motion.div>
        </div>
      </section>
    )
  }

  return (
    <section id="lead-form" className="py-20 bg-gradient-to-br from-cyan-50 to-emerald-50">
      <div className="max-w-lg mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-10"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            무료 상담 신청
          </h2>
          <p className="text-gray-600">
            전문 상담사가 친절하게 안내해드립니다
          </p>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          onSubmit={handleSubmit(onSubmit)}
          className="bg-white rounded-2xl p-8 shadow-lg"
        >
          {/* Name */}
          <div className="mb-5">
            <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
              이름
            </label>
            <input
              type="text"
              id="name"
              placeholder="홍길동"
              {...register('name')}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
            />
            {errors.name && (
              <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
            )}
          </div>

          {/* Phone */}
          <div className="mb-5">
            <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
              연락처
            </label>
            <input
              type="tel"
              id="phone"
              placeholder="010-1234-5678"
              {...register('phone')}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
            />
            {errors.phone && (
              <p className="text-red-500 text-sm mt-1">{errors.phone.message}</p>
            )}
          </div>

          {/* Age */}
          <div className="mb-5">
            <label htmlFor="age" className="block text-sm font-medium text-gray-700 mb-2">
              연령대
            </label>
            <select
              id="age"
              {...register('age')}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all bg-white"
            >
              <option value="">선택해주세요</option>
              {ageOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
            {errors.age && (
              <p className="text-red-500 text-sm mt-1">{errors.age.message}</p>
            )}
          </div>

          {/* Goal */}
          <div className="mb-5">
            <label htmlFor="goal" className="block text-sm font-medium text-gray-700 mb-2">
              감량 목표
            </label>
            <select
              id="goal"
              {...register('goal')}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all bg-white"
            >
              <option value="">선택해주세요</option>
              {goalOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
            {errors.goal && (
              <p className="text-red-500 text-sm mt-1">{errors.goal.message}</p>
            )}
          </div>

          {/* Consent */}
          <div className="mb-6">
            <label className="flex items-start gap-3 cursor-pointer">
              <input
                type="checkbox"
                {...register('consent')}
                className="mt-1 w-5 h-5 rounded border-gray-300 text-primary focus:ring-primary"
              />
              <span className="text-sm text-gray-600">
                개인정보 수집 및 이용에 동의합니다. 수집된 정보는 상담 목적으로만 사용됩니다.
              </span>
            </label>
            {errors.consent && (
              <p className="text-red-500 text-sm mt-1">{errors.consent.message}</p>
            )}
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-primary hover:bg-primary-dark text-white py-4 rounded-xl font-semibold text-lg transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-primary/25"
          >
            {isSubmitting ? '신청 중...' : '무료 상담 신청하기'}
          </button>

          <p className="text-center text-gray-400 text-sm mt-4">
            또는 전화 상담 <a href="tel:1661-8581" className="text-primary font-semibold">1661-8581</a>
          </p>
        </motion.form>
      </div>
    </section>
  )
}
