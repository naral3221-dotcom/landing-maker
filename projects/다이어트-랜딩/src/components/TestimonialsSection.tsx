'use client'

import { motion } from 'framer-motion'

const testimonials = [
  {
    name: '김**',
    age: '30대 여성',
    result: '-12kg (3개월)',
    content: '여러 다이어트를 시도했지만 번번이 요요가 왔어요. 개념원리 다이어트는 제 체질에 맞는 방법을 찾아주셔서 드디어 성공했습니다!',
    rating: 5,
  },
  {
    name: '이**',
    age: '40대 남성',
    result: '-15kg (4개월)',
    content: '건강검진에서 경고를 받고 시작했는데, 체중도 줄고 수치도 좋아졌습니다. 전문적인 관리가 확실히 다릅니다.',
    rating: 5,
  },
  {
    name: '박**',
    age: '20대 여성',
    result: '-8kg (2개월)',
    content: '바빠서 운동할 시간이 없었는데, 제 일정에 맞는 프로그램으로 무리 없이 감량했어요. 요요 없이 유지 중입니다!',
    rating: 5,
  },
]

export default function TestimonialsSection() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-5xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <span className="text-primary font-semibold text-sm tracking-wider uppercase">Reviews</span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2 mb-4">
            실제 고객 후기
          </h2>
          <p className="text-gray-600 text-lg">
            개념원리 다이어트로 변화를 경험한 분들의 이야기
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="bg-gray-50 rounded-2xl p-6 border border-gray-100"
            >
              {/* Rating */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <svg key={i} className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>

              {/* Result Badge */}
              <div className="inline-block bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-semibold mb-4">
                {testimonial.result}
              </div>

              {/* Content */}
              <p className="text-gray-600 mb-4 leading-relaxed">&ldquo;{testimonial.content}&rdquo;</p>

              {/* Author */}
              <div className="text-sm text-gray-500">
                <span className="font-semibold text-gray-700">{testimonial.name}</span> · {testimonial.age}
              </div>
            </motion.div>
          ))}
        </div>

        <p className="text-center text-gray-400 text-sm mt-8">
          * 실제 고객 후기이며, 결과는 개인에 따라 차이가 있을 수 있습니다.
        </p>
      </div>
    </section>
  )
}
