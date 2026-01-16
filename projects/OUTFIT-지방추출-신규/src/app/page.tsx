import HeroSection from '@/components/HeroSection'
import PainPointsSection from '@/components/PainPointsSection'
import WhySection from '@/components/WhySection'
import SolutionSection from '@/components/SolutionSection'
import ProcessSection from '@/components/ProcessSection'
import TestimonialsSection from '@/components/TestimonialsSection'
import LeadFormSection from '@/components/LeadFormSection'
import FAQSection from '@/components/FAQSection'
import FloatingCTA from '@/components/FloatingCTA'

export default function Home() {
  return (
    <main className="max-w-screen overflow-x-hidden">
      {/* Hero Section - 메인 헤드라인 + CTA */}
      <HeroSection />

      {/* Pain Points Section - 고민 공감 */}
      <PainPointsSection />

      {/* Why Section - 왜 안 빠지는지 설명 */}
      <WhySection />

      {/* Solution Section - OUT FIT 해결책 */}
      <SolutionSection />

      {/* Process Section - 시술 과정 */}
      <ProcessSection />

      {/* Testimonials Section - 후기 */}
      <TestimonialsSection />

      {/* Lead Form Section - 상담 신청 폼 */}
      <LeadFormSection />

      {/* FAQ Section - 자주 묻는 질문 */}
      <FAQSection />

      {/* Footer */}
      <footer className="bg-navy-900 text-slate-400 py-8 px-5">
        <div className="max-w-lg mx-auto text-center space-y-4">
          <div className="space-y-1">
            <p className="text-white font-semibold">밸런스랩 성형외과</p>
            <p className="text-xs text-blue-300">OUT FIT 지방추출주사 전문</p>
          </div>

          <div className="space-y-1 text-xs">
            <p>진료시간: 월-금 10:00-20:00 / 토 10:00-16:30</p>
            <p>일요일 및 공휴일 휴무</p>
          </div>

          <div className="pt-4 border-t border-navy-700">
            <p className="text-xs text-slate-500">
              본 페이지의 시술 효과는 개인에 따라 차이가 있을 수 있습니다.
            </p>
          </div>
        </div>
      </footer>

      {/* Floating CTA (Mobile) */}
      <FloatingCTA />
    </main>
  )
}
