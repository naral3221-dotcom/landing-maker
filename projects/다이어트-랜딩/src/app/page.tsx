import HeroSection from '@/components/HeroSection'
import PainPointsSection from '@/components/PainPointsSection'
import WhyFailSection from '@/components/WhyFailSection'
import SolutionSection from '@/components/SolutionSection'
import ProcessSection from '@/components/ProcessSection'
import StatsSection from '@/components/StatsSection'
import TestimonialsSection from '@/components/TestimonialsSection'
import LeadFormSection from '@/components/LeadFormSection'
import FAQSection from '@/components/FAQSection'
import FloatingCTA from '@/components/FloatingCTA'

export default function Home() {
  return (
    <main>
      {/* Hero Section */}
      <HeroSection />

      {/* Pain Points Section */}
      <PainPointsSection />

      {/* Why Fail Section */}
      <WhyFailSection />

      {/* Solution Section */}
      <SolutionSection />

      {/* Process Section */}
      <ProcessSection />

      {/* Stats Section */}
      <StatsSection />

      {/* Testimonials Section */}
      <TestimonialsSection />

      {/* Lead Form Section */}
      <LeadFormSection />

      {/* FAQ Section */}
      <FAQSection />

      {/* Floating CTA (Mobile) */}
      <FloatingCTA />
    </main>
  )
}
