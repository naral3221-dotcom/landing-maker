'use client'

import { motion } from 'framer-motion'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useState } from 'react'
import { leadFormSchema, LeadFormData, areaOptions } from '@/lib/schema'

export default function LeadFormSection() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<LeadFormData>({
    resolver: zodResolver(leadFormSchema),
    defaultValues: {
      name: '',
      phone: '',
      area: '',
      consent: false,
    },
  })

  const formatPhoneNumber = (value: string) => {
    const numbers = value.replace(/[^\d]/g, '')
    if (numbers.length <= 3) return numbers
    if (numbers.length <= 7) return `${numbers.slice(0, 3)}-${numbers.slice(3)}`
    return `${numbers.slice(0, 3)}-${numbers.slice(3, 7)}-${numbers.slice(7, 11)}`
  }

  const onSubmit = async (data: LeadFormData) => {
    setIsSubmitting(true)
    try {
      const response = await fetch('/api/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })

      if (response.ok) {
        setIsSuccess(true)
        reset()
      } else {
        alert('제출 중 오류가 발생했습니다. 다시 시도해주세요.')
      }
    } catch (error) {
      console.error('Submit error:', error)
      alert('제출 중 오류가 발생했습니다. 다시 시도해주세요.')
    } finally {
      setIsSubmitting(false)
    }
  }

  if (isSuccess) {
    return (
      <section id="lead-form" className="py-20 md:py-28 bg-gradient-to-br from-violet-600 to-violet-800 text-white">
        <div className="max-w-xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
          >
            <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4">
              신청이 완료되었습니다!
            </h2>
            <p className="text-xl text-violet-100 mb-8">
              빠른 시간 내에 전문 상담사가 연락드리겠습니다.
            </p>
            <button
              onClick={() => setIsSuccess(false)}
              className="bg-white text-violet-600 px-6 py-3 rounded-full font-semibold hover:bg-violet-50 transition-colors"
            >
              다른 문의하기
            </button>
          </motion.div>
        </div>
      </section>
    )
  }

  return (
    <section id="lead-form" className="py-20 md:py-28 bg-gradient-to-br from-zinc-900 to-zinc-800 text-white">
      <div className="max-w-xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4">
            지금 무료 상담 받으세요
          </h2>
          <p className="text-lg text-zinc-400">
            전문 상담사가 친절하게 안내해드립니다
          </p>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          onSubmit={handleSubmit(onSubmit)}
          className="bg-zinc-800 rounded-3xl p-6 md:p-8 space-y-6"
        >
          {/* Name Field */}
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-zinc-300 mb-2">
              이름 <span className="text-violet-400">*</span>
            </label>
            <input
              id="name"
              type="text"
              placeholder="홍길동"
              {...register('name')}
              className={`w-full px-4 py-4 bg-zinc-700 border rounded-xl text-white placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-violet-500 transition-all ${
                errors.name ? 'border-red-500' : 'border-zinc-600'
              }`}
            />
            {errors.name && (
              <p className="mt-2 text-sm text-red-400">{errors.name.message}</p>
            )}
          </div>

          {/* Phone Field */}
          <div>
            <label htmlFor="phone" className="block text-sm font-medium text-zinc-300 mb-2">
              연락처 <span className="text-violet-400">*</span>
            </label>
            <input
              id="phone"
              type="tel"
              placeholder="010-1234-5678"
              {...register('phone')}
              onChange={(e) => {
                e.target.value = formatPhoneNumber(e.target.value)
              }}
              className={`w-full px-4 py-4 bg-zinc-700 border rounded-xl text-white placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-violet-500 transition-all ${
                errors.phone ? 'border-red-500' : 'border-zinc-600'
              }`}
            />
            {errors.phone && (
              <p className="mt-2 text-sm text-red-400">{errors.phone.message}</p>
            )}
          </div>

          {/* Area Field */}
          <div>
            <label htmlFor="area" className="block text-sm font-medium text-zinc-300 mb-2">
              관심 부위 <span className="text-violet-400">*</span>
            </label>
            <select
              id="area"
              {...register('area')}
              className={`w-full px-4 py-4 bg-zinc-700 border rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-violet-500 transition-all appearance-none ${
                errors.area ? 'border-red-500' : 'border-zinc-600'
              }`}
            >
              <option value="">선택해주세요</option>
              {areaOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
            {errors.area && (
              <p className="mt-2 text-sm text-red-400">{errors.area.message}</p>
            )}
          </div>

          {/* Consent Checkbox */}
          <div>
            <label className="flex items-start gap-3 cursor-pointer">
              <input
                type="checkbox"
                {...register('consent')}
                className="w-5 h-5 mt-0.5 rounded border-zinc-600 bg-zinc-700 text-violet-500 focus:ring-violet-500 focus:ring-offset-0"
              />
              <span className="text-sm text-zinc-400">
                개인정보 수집 및 이용에 동의합니다.{' '}
                <span className="text-violet-400">*</span>
              </span>
            </label>
            {errors.consent && (
              <p className="mt-2 text-sm text-red-400">{errors.consent.message}</p>
            )}
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-violet-500 hover:bg-violet-600 disabled:bg-violet-500/50 text-white py-4 rounded-xl font-semibold text-lg transition-all duration-300 flex items-center justify-center gap-2"
          >
            {isSubmitting ? (
              <>
                <svg className="animate-spin w-5 h-5" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                제출 중...
              </>
            ) : (
              '무료 상담 신청하기'
            )}
          </button>

          {/* Note */}
          <p className="text-center text-sm text-zinc-500">
            상담은 무료입니다. 부담 없이 문의하세요.
          </p>
        </motion.form>
      </div>
    </section>
  )
}
