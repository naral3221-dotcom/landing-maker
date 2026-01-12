# 럭셔리 스타일 완성 템플릿

## 개요

프리미엄/고급 성형외과를 위한 완성형 디자인 템플릿입니다.

---

## 디자인 토큰

```javascript
// 색상
const colors = {
  primary: '#C9A962',       // 골드
  primaryDark: '#A88B4A',
  primaryLight: '#E5D4A8',

  background: '#FFFFFF',
  surface: '#FBF9F6',       // 웜 화이트
  surfaceDark: '#F5F0E8',

  text: {
    primary: '#1A1A1A',
    secondary: '#4A4A4A',
    muted: '#888888',
    light: '#FFFFFF',
  },

  border: '#E5E5E5',
  borderLight: '#F0F0F0',
}

// 폰트
const fonts = {
  heading: "'Noto Serif KR', serif",
  body: "'Pretendard', sans-serif",
}

// 간격
const spacing = {
  section: '120px',
  sectionMobile: '80px',
  container: '1200px',
}

// 테두리
const radius = {
  sm: '4px',
  md: '8px',
  lg: '16px',
  xl: '24px',
}
```

---

## 전체 페이지 구조

```jsx
export default function LuxuryLanding() {
  return (
    <div className="bg-white">
      <Header />
      <HeroSection />
      <TrustBadges />
      <ProblemSection />
      <SolutionSection />
      <BeforeAfterSection />
      <TestimonialSection />
      <DoctorSection />
      <FormSection />
      <FAQSection />
      <FinalCTASection />
      <Footer />
    </div>
  )
}
```

---

## 1. 헤더

```jsx
function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-100">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* 로고 */}
          <a href="/" className="text-xl font-serif font-semibold text-gray-900">
            Beauty Clinic
          </a>

          {/* 네비게이션 */}
          <nav className="hidden md:flex items-center gap-8">
            <a href="#" className="text-sm text-gray-600 hover:text-gold-500">시술 안내</a>
            <a href="#" className="text-sm text-gray-600 hover:text-gold-500">의료진</a>
            <a href="#" className="text-sm text-gray-600 hover:text-gold-500">후기</a>
          </nav>

          {/* CTA */}
          <button className="bg-gold-500 text-white px-6 py-2.5 text-sm font-medium rounded-lg hover:bg-gold-600 transition-colors">
            상담 예약
          </button>
        </div>
      </div>
    </header>
  )
}
```

---

## 2. 히어로 섹션

```jsx
function HeroSection() {
  return (
    <section className="min-h-screen flex items-center pt-20 bg-[#FBF9F6]">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* 텍스트 */}
          <div className="order-2 lg:order-1">
            <p className="text-sm uppercase tracking-[0.2em] text-gold-500 mb-4">
              Premium Beauty Care
            </p>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-semibold text-gray-900 leading-tight mb-6">
              당신의
              <br />
              아름다움을
              <br />
              완성합니다
            </h1>
            <p className="text-lg text-gray-600 mb-8 max-w-md">
              10년 경력 전문의의 섬세한 케어로
              자연스럽고 품격 있는 변화를 경험하세요.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <button className="bg-gold-500 text-white px-10 py-4 font-medium rounded-lg hover:bg-gold-600 transition-colors">
                VIP 상담 예약
              </button>
              <button className="border border-gray-300 text-gray-700 px-10 py-4 font-medium rounded-lg hover:bg-gray-50 transition-colors">
                시술 안내
              </button>
            </div>
          </div>

          {/* 이미지 */}
          <div className="order-1 lg:order-2 relative">
            <img
              src="/hero-image.jpg"
              alt="Premium Beauty"
              className="rounded-2xl shadow-2xl"
            />
            {/* 플로팅 배지 */}
            <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-lg">
              <p className="text-3xl font-serif font-semibold text-gold-500">15년</p>
              <p className="text-sm text-gray-500">전문의 경력</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
```

---

## 3. 신뢰 배지

```jsx
function TrustBadges() {
  return (
    <section className="py-12 bg-white border-y border-gray-100">
      <div className="container mx-auto px-4">
        <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16">
          <div className="text-center">
            <p className="text-3xl font-serif font-semibold text-gold-500">10,000+</p>
            <p className="text-sm text-gray-500 mt-1">시술 경험</p>
          </div>
          <div className="h-8 w-px bg-gray-200 hidden md:block" />
          <div className="text-center">
            <p className="text-3xl font-serif font-semibold text-gold-500">97%</p>
            <p className="text-sm text-gray-500 mt-1">고객 만족도</p>
          </div>
          <div className="h-8 w-px bg-gray-200 hidden md:block" />
          <div className="text-center">
            <p className="text-3xl font-serif font-semibold text-gold-500">15년</p>
            <p className="text-sm text-gray-500 mt-1">전문의 경력</p>
          </div>
        </div>
      </div>
    </section>
  )
}
```

---

## 4. 고민 공감 섹션

```jsx
function ProblemSection() {
  const problems = [
    { icon: '😔', text: '나이 들면서 처지는 피부가 고민이에요' },
    { icon: '😣', text: '팔자주름이 깊어져서 인상이 피곤해 보여요' },
    { icon: '😢', text: '시술 받고 싶은데 티 나는 게 걱정돼요' },
    { icon: '🤔', text: '어디서 받아야 안전할지 모르겠어요' },
  ]

  return (
    <section className="py-20 md:py-28 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <p className="text-sm uppercase tracking-widest text-gold-500 mb-4">
            Your Concerns
          </p>
          <h2 className="font-serif text-3xl md:text-4xl font-semibold text-gray-900">
            이런 고민이 있으신가요?
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
          {problems.map((problem, index) => (
            <div
              key={index}
              className="bg-[#FBF9F6] rounded-xl p-6 text-center hover:shadow-lg transition-shadow"
            >
              <span className="text-4xl mb-4 block">{problem.icon}</span>
              <p className="text-gray-700">{problem.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
```

---

## 5. 솔루션/시술 소개 섹션

```jsx
function SolutionSection() {
  return (
    <section className="py-20 md:py-28 bg-[#FBF9F6]">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* 이미지 */}
          <div>
            <img
              src="/solution-image.jpg"
              alt="Premium Thread Lifting"
              className="rounded-2xl"
            />
          </div>

          {/* 텍스트 */}
          <div>
            <p className="text-sm uppercase tracking-widest text-gold-500 mb-4">
              The Solution
            </p>
            <h2 className="font-serif text-3xl md:text-4xl font-semibold text-gray-900 mb-6">
              프리미엄 실리프팅으로
              <br />
              자연스러운 동안을
            </h2>
            <p className="text-gray-600 mb-8 leading-relaxed">
              최신 녹는 실을 사용하여 처진 피부를 당기고,
              콜라겐 생성을 촉진하여 자연스러운 탄력을 되찾아 드립니다.
              티 나지 않는 변화를 원하시는 분께 적합합니다.
            </p>

            <ul className="space-y-4 mb-8">
              <li className="flex items-center gap-3">
                <span className="w-6 h-6 bg-gold-500/10 rounded-full flex items-center justify-center">
                  <CheckIcon className="w-4 h-4 text-gold-500" />
                </span>
                <span className="text-gray-700">자연스러운 리프팅 효과</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="w-6 h-6 bg-gold-500/10 rounded-full flex items-center justify-center">
                  <CheckIcon className="w-4 h-4 text-gold-500" />
                </span>
                <span className="text-gray-700">일상 복귀 3일 이내</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="w-6 h-6 bg-gold-500/10 rounded-full flex items-center justify-center">
                  <CheckIcon className="w-4 h-4 text-gold-500" />
                </span>
                <span className="text-gray-700">1-2년 지속 효과</span>
              </li>
            </ul>

            <button className="bg-gold-500 text-white px-8 py-4 font-medium rounded-lg hover:bg-gold-600 transition-colors">
              자세히 알아보기
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
```

---

## 6. Before/After 섹션

```jsx
function BeforeAfterSection() {
  return (
    <section className="py-20 md:py-28 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <p className="text-sm uppercase tracking-widest text-gold-500 mb-4">
            Real Results
          </p>
          <h2 className="font-serif text-3xl md:text-4xl font-semibold text-gray-900">
            실제 변화를 확인하세요
          </h2>
        </div>

        {/* B/A 갤러리 */}
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {[1, 2, 3].map((i) => (
            <div key={i} className="group cursor-pointer">
              <div className="relative rounded-xl overflow-hidden">
                <img
                  src={`/before-after-${i}.jpg`}
                  alt={`Before After ${i}`}
                  className="w-full group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="absolute bottom-4 left-4 text-white">
                    <p className="font-medium">실리프팅 50대</p>
                    <p className="text-sm text-white/80">3개월 후</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <p className="text-center text-sm text-gray-500 mt-8">
          * 실제 고객의 사진이며, 개인에 따라 결과가 다를 수 있습니다.
        </p>
      </div>
    </section>
  )
}
```

---

## 7. 후기 섹션

```jsx
function TestimonialSection() {
  return (
    <section className="py-20 md:py-28 bg-[#FBF9F6]">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <p className="text-sm uppercase tracking-widest text-gold-500 mb-4">
            Testimonials
          </p>
          <h2 className="font-serif text-3xl md:text-4xl font-semibold text-gray-900">
            고객님들의 이야기
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {[
            { name: '김○○', age: 52, text: '자연스럽게 달라져서 주변에서 뭔가 달라졌다고들 해요. 시술 티도 안 나고 만족합니다.' },
            { name: '이○○', age: 47, text: '팔자주름이 많이 개선됐어요. 10년은 젊어 보인다는 말을 들었습니다.' },
            { name: '박○○', age: 55, text: '처음엔 걱정했는데 선생님이 꼼꼼하게 상담해주셔서 안심하고 받았어요.' },
          ].map((review, index) => (
            <div key={index} className="bg-white rounded-xl p-8 shadow-sm">
              <div className="flex items-center gap-1 text-gold-500 mb-4">
                {[...Array(5)].map((_, i) => (
                  <StarIcon key={i} className="w-5 h-5 fill-current" />
                ))}
              </div>
              <p className="text-gray-700 mb-6 leading-relaxed">
                "{review.text}"
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gray-100 rounded-full" />
                <div>
                  <p className="font-medium text-gray-900">{review.name}</p>
                  <p className="text-sm text-gray-500">{review.age}세</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
```

---

## 8. 폼 섹션

```jsx
function FormSection() {
  return (
    <section className="py-20 md:py-28 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-xl mx-auto">
          <div className="bg-[#FBF9F6] rounded-3xl p-8 md:p-12 shadow-lg">
            <div className="text-center mb-8">
              <p className="text-sm uppercase tracking-widest text-gold-500 mb-2">
                Book Consultation
              </p>
              <h2 className="font-serif text-2xl md:text-3xl font-semibold text-gray-900">
                프리미엄 상담 예약
              </h2>
            </div>

            <form className="space-y-5">
              <div>
                <label className="block text-sm text-gray-600 mb-2">성함</label>
                <input
                  type="text"
                  className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-gold-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-600 mb-2">연락처</label>
                <input
                  type="tel"
                  className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-gold-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-600 mb-2">관심 시술</label>
                <select className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-gold-500">
                  <option>선택해주세요</option>
                  <option>실리프팅</option>
                  <option>지방흡입</option>
                </select>
              </div>
              <div className="flex items-start gap-2">
                <input type="checkbox" className="mt-1" />
                <span className="text-sm text-gray-500">
                  개인정보 수집 및 이용에 동의합니다.
                </span>
              </div>
              <button className="w-full py-4 bg-gold-500 text-white font-semibold rounded-lg hover:bg-gold-600 transition-colors">
                프리미엄 상담 신청
              </button>
            </form>

            <p className="text-center text-sm text-gray-500 mt-4">
              상담만 받으셔도 됩니다. 부담 갖지 마세요.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
```

---

## 9. 최종 CTA

```jsx
function FinalCTASection() {
  return (
    <section className="py-20 md:py-28 bg-[#1A1A1A] text-white">
      <div className="container mx-auto px-4 text-center">
        <h2 className="font-serif text-3xl md:text-4xl font-semibold mb-6">
          아름다움의 새로운 시작
        </h2>
        <p className="text-gray-400 mb-8 max-w-xl mx-auto">
          지금 상담을 예약하시고
          프리미엄 케어를 경험하세요.
        </p>
        <button className="bg-gold-500 text-white px-10 py-4 font-semibold rounded-lg hover:bg-gold-600 transition-colors">
          지금 예약하기
        </button>
      </div>
    </section>
  )
}
```

---

## Tailwind 설정

```javascript
// tailwind.config.js
module.exports = {
  theme: {
    extend: {
      colors: {
        gold: {
          50: '#FBF9F6',
          100: '#E5D4A8',
          500: '#C9A962',
          600: '#A88B4A',
        },
      },
      fontFamily: {
        serif: ['Noto Serif KR', 'serif'],
        sans: ['Pretendard', 'sans-serif'],
      },
    },
  },
}
```
