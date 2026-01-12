# 레이아웃 템플릿

## 1. 단일 페이지 레이아웃 (권장)

모든 섹션이 하나의 페이지에 순차적으로 배치됩니다.

```tsx
// app/page.tsx
export default function LandingPage() {
  return (
    <main>
      <Hero />
      <Problem />
      <Solution />
      <Benefits />
      <Trust />
      <LeadForm />
      <FAQ />
      <FinalCTA />
      <Footer />
    </main>
  );
}
```

### 장점
- 스크롤하며 자연스러운 스토리텔링
- 이탈률 낮음
- 구현 단순

---

## 2. 히어로 + 폼 통합 레이아웃

폼을 히어로 섹션에 바로 배치하여 즉각적인 전환을 유도합니다.

```tsx
// components/sections/Hero.tsx
export function Hero() {
  return (
    <section className="min-h-screen flex items-center">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* 좌측: 헤드라인 */}
          <div>
            <h1 className="text-4xl md:text-5xl font-bold">
              주목을 끄는 헤드라인
            </h1>
            <p className="mt-4 text-xl text-gray-600">
              서브 헤드라인으로 가치 설명
            </p>
          </div>

          {/* 우측: 폼 */}
          <div className="bg-white p-8 rounded-2xl shadow-xl">
            <LeadForm />
          </div>
        </div>
      </div>
    </section>
  );
}
```

### 적합한 경우
- 간단한 리드 수집 (1-3 필드)
- 강력한 오퍼가 있을 때
- 긴급성이 있는 프로모션

---

## 3. 스티키 폼 레이아웃

스크롤해도 폼이 화면에 고정되어 항상 노출됩니다.

```tsx
// app/page.tsx
export default function LandingPage() {
  return (
    <div className="flex">
      {/* 좌측: 콘텐츠 */}
      <main className="flex-1">
        <Hero />
        <Problem />
        <Solution />
        <Benefits />
        <Trust />
        <FAQ />
      </main>

      {/* 우측: 고정 폼 (데스크톱) */}
      <aside className="hidden lg:block w-96 sticky top-0 h-screen p-8">
        <div className="bg-white p-6 rounded-2xl shadow-xl">
          <LeadForm />
        </div>
      </aside>
    </div>
  );
}
```

### 적합한 경우
- 정보량이 많은 페이지
- B2B 서비스
- 비교적 높은 관여도 제품

---

## 4. 멀티 스텝 폼 레이아웃

폼을 여러 단계로 나누어 심리적 부담을 줄입니다.

```tsx
// components/sections/MultiStepForm.tsx
"use client";
import { useState } from "react";

export function MultiStepForm() {
  const [step, setStep] = useState(1);
  const totalSteps = 3;

  return (
    <div className="max-w-md mx-auto">
      {/* 진행 표시 */}
      <div className="flex justify-between mb-8">
        {[1, 2, 3].map((s) => (
          <div
            key={s}
            className={`w-8 h-8 rounded-full flex items-center justify-center
              ${s <= step ? "bg-primary text-white" : "bg-gray-200"}`}
          >
            {s}
          </div>
        ))}
      </div>

      {/* 스텝별 폼 */}
      {step === 1 && <Step1 onNext={() => setStep(2)} />}
      {step === 2 && <Step2 onNext={() => setStep(3)} onBack={() => setStep(1)} />}
      {step === 3 && <Step3 onBack={() => setStep(2)} />}
    </div>
  );
}
```

### 적합한 경우
- 수집 필드가 5개 이상
- 조건부 질문이 있을 때
- 개인화된 결과 제공 시

---

## 5. 모바일 하단 고정 CTA

모바일에서 하단에 CTA 버튼을 고정합니다.

```tsx
// components/MobileCTA.tsx
"use client";

export function MobileCTA() {
  const scrollToForm = () => {
    document.getElementById("lead-form")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 p-4 bg-white border-t lg:hidden">
      <button
        onClick={scrollToForm}
        className="w-full bg-accent text-white py-4 rounded-lg font-bold"
      >
        무료 상담 신청하기
      </button>
    </div>
  );
}
```

---

## 섹션 간격 가이드

```css
/* 일관된 섹션 간격 */
.section {
  @apply py-16 md:py-24;
}

/* 컨테이너 너비 */
.container {
  @apply max-w-6xl mx-auto px-4;
}
```
