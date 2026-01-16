'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'

const testimonials = [
  {
    id: 1,
    name: '김**',
    age: '30대 여성',
    area: '복부',
    rating: 5,
    content: '다이어트 정말 많이 했는데 뱃살만 안 빠져서 스트레스였어요. OUT FIT 받고 나서 옷 핏이 달라졌어요! 1달 정도 지나니까 확실히 라인이 살아났어요.',
    date: '2024.01',
  },
  {
    id: 2,
    name: '이**',
    age: '20대 여성',
    area: '허벅지',
    rating: 5,
    content: '허벅지가 너무 두꺼워서 스키니진을 못 입었는데, 시술 후 허벅지 라인이 예뻐져서 이제 자신있게 입어요. 생각보다 안 아프고 회복도 빨랐어요!',
    date: '2024.02',
  },
  {
    id: 3,
    name: '박**',
    age: '40대 여성',
    area: '팔뚝',
    rating: 5,
    content: '팔뚝살이 흔들려서 민소매를 못 입었는데, 이제는 자신있게 입어요. 가격도 합리적이고 효과도 확실해서 주변에 많이 추천하고 있어요.',
    date: '2024.01',
  },
  {
    id: 4,
    name: '최**',
    age: '30대 남성',
    area: '옆구리',
    rating: 5,
    content: '운동해도 옆구리 살만 안 빠져서 고민이었는데, 시술 후 확실히 라인이 살아났어요. 남자도 받을 수 있어서 좋았습니다.',
    date: '2024.03',
  },
]

export default function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0)

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length)
  }

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  return (
    <section className="py-16 bg-white">
      <div className="max-w-lg mx-auto px-5">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8"
        >
          <h2 className="text-2xl font-bold text-navy-900 mb-2">
            실제 고객님들의 <span className="text-blue-600">후기</span>
          </h2>
          <p className="text-slate-600 text-sm">
            OUT FIT으로 달라진 분들의 이야기
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative"
        >
          <div className="bg-surface-50 rounded-3xl p-6 border border-slate-100">
            {/* Rating Stars */}
            <div className="flex gap-1 mb-3">
              {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                <svg key={i} className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>

            {/* Content */}
            <p className="text-slate-700 leading-relaxed mb-4 min-h-[80px]">
              "{testimonials[currentIndex].content}"
            </p>

            {/* Author Info */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                  <span className="text-navy-800 font-semibold text-sm">
                    {testimonials[currentIndex].name.charAt(0)}
                  </span>
                </div>
                <div>
                  <p className="font-medium text-navy-900 text-sm">
                    {testimonials[currentIndex].name}
                  </p>
                  <p className="text-xs text-slate-500">
                    {testimonials[currentIndex].age} · {testimonials[currentIndex].area}
                  </p>
                </div>
              </div>
              <span className="text-xs text-slate-400">
                {testimonials[currentIndex].date}
              </span>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-4 mt-6">
            <button
              onClick={prevTestimonial}
              className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center hover:bg-slate-200 transition-colors"
            >
              <svg className="w-5 h-5 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>

            {/* Dots */}
            <div className="flex gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-2 h-2 rounded-full transition-all ${
                    index === currentIndex ? 'bg-navy-800 w-6' : 'bg-slate-300'
                  }`}
                />
              ))}
            </div>

            <button
              onClick={nextTestimonial}
              className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center hover:bg-slate-200 transition-colors"
            >
              <svg className="w-5 h-5 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
