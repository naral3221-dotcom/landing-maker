import HeroSection from '@/components/HeroSection'
import PainPointsSection from '@/components/PainPointsSection'
import WhySection from '@/components/WhySection'
import SolutionSection from '@/components/SolutionSection'
import TransformationSection from '@/components/TransformationSection'
import ProcessSection from '@/components/ProcessSection'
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

      {/* Why Section */}
      <WhySection />

      {/* Solution Section */}
      <SolutionSection />

      {/* Transformation Section (B/A) */}
      <TransformationSection />

      {/* Process Section */}
      <ProcessSection />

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
