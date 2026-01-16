'use client'

import HeroSection from '@/components/HeroSection'
import SnapSection from '@/components/layout/SnapSection'
import InstaOverlay from '@/components/layout/InstaOverlay'
import ProblemStory from '@/components/stories/ProblemStory'
import ProductStory from '@/components/stories/ProductStory'
import ReviewStory from '@/components/stories/ReviewStory'
import FAQStory from '@/components/stories/FAQStory'

export default function Home() {
  return (
    <main className="fixed inset-0 bg-black text-white">
      {/* 모바일 컨테이너 (Desktop에서도 모바일 비율 유지) */}
      <div className="max-w-mobile mx-auto h-full relative bg-dark shadow-2xl overflow-hidden">

        {/* 글로벌 오버레이 (Floating UI) */}
        <InstaOverlay />

        {/* 스크롤 스냅 컨테이너 */}
        <div className="w-full h-full overflow-y-scroll snap-y snap-mandatory scrollbar-hide">

          {/* 1. Intro Section (Video) */}
          <SnapSection>
            <div className="w-full h-full relative">
              <HeroSection />
            </div>
          </SnapSection>

          {/* 2. Empathy Section (Poll Sticker) */}
          <ProblemStory />

          {/* 3. Product Section (Tags Img) */}
          <ProductStory />

          {/* 4. Review Section (Tap Interaction) */}
          <ReviewStory />

          {/* 5. FAQ Section (Accordion) */}
          <FAQStory />

        </div>
      </div>
    </main>
  )
}
