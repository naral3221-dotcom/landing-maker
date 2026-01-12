# 히어로 섹션 디자인 가이드

## 개요

랜딩페이지 첫 화면인 히어로 섹션의 디자인 패턴 모음입니다.

---

## 패턴 1: 센터 정렬형

```jsx
<section className="
  min-h-screen
  flex items-center justify-center
  bg-white
  px-4
">
  <div className="text-center max-w-4xl">
    {/* 오버라인 */}
    <p className="text-sm uppercase tracking-widest text-gold-500 mb-4">
      Premium Beauty Care
    </p>

    {/* 메인 타이틀 */}
    <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
      당신의 아름다움을
      <br />
      완성합니다
    </h1>

    {/* 서브타이틀 */}
    <p className="text-lg md:text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
      10년 경력 전문의의 1:1 맞춤 상담으로
      안전하고 확실한 변화를 경험하세요.
    </p>

    {/* 신뢰 배지 */}
    <div className="flex items-center justify-center gap-6 text-sm text-gray-500 mb-8">
      <span>✓ 10,000건+ 시술</span>
      <span>✓ 만족도 97%</span>
      <span>✓ FDA 승인</span>
    </div>

    {/* CTA */}
    <button className="
      bg-gold-500 text-white
      px-10 py-4
      text-lg font-semibold
      rounded-lg
      hover:bg-gold-600
      transition-colors
    ">
      무료 상담 예약하기
    </button>
  </div>
</section>
```

**적합**: 텍스트 중심, 미니멀, 고급 클리닉

---

## 패턴 2: 좌측 정렬 + 우측 이미지

```jsx
<section className="min-h-screen flex items-center">
  <div className="container mx-auto px-4">
    <div className="grid lg:grid-cols-2 gap-12 items-center">
      {/* 좌측 텍스트 */}
      <div>
        <p className="text-sm text-gold-500 font-medium mb-4">
          의료 다이어트 전문
        </p>
        <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
          3개월 -10kg
          <br />
          <span className="text-gold-500">요요 없이 유지</span>
        </h1>
        <p className="text-lg text-gray-600 mb-8">
          FDA 승인 GLP-1 약물과 전문의 관리로
          안전하고 확실하게 감량하세요.
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
          <button className="bg-gold-500 text-white px-8 py-4 rounded-lg font-semibold">
            무료 상담 예약
          </button>
          <button className="border-2 border-gray-300 text-gray-700 px-8 py-4 rounded-lg font-medium">
            프로그램 보기
          </button>
        </div>
      </div>

      {/* 우측 이미지 */}
      <div className="relative">
        <img
          src="/hero-image.jpg"
          alt="Hero"
          className="rounded-2xl shadow-2xl"
        />
        {/* 플로팅 뱃지 */}
        <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-xl shadow-lg">
          <p className="text-3xl font-bold text-gold-500">97%</p>
          <p className="text-sm text-gray-600">고객 만족도</p>
        </div>
      </div>
    </div>
  </div>
</section>
```

**적합**: 이미지 강조, Before/After, 결과 중심

---

## 패턴 3: 다크 배경 오버레이

```jsx
<section className="
  min-h-screen
  relative
  flex items-center
  bg-cover bg-center
"
  style={{ backgroundImage: "url('/hero-bg.jpg')" }}
>
  {/* 다크 오버레이 */}
  <div className="absolute inset-0 bg-black/60" />

  {/* 콘텐츠 */}
  <div className="relative z-10 container mx-auto px-4 text-center text-white">
    <h1 className="text-4xl md:text-6xl font-bold mb-6">
      당신만을 위한
      <br />
      프리미엄 케어
    </h1>
    <p className="text-xl text-gray-200 mb-8 max-w-2xl mx-auto">
      10년 경력 전문의가 직접 상담합니다
    </p>
    <button className="
      bg-gold-500 text-white
      px-10 py-4
      text-lg font-semibold
      rounded-lg
    ">
      VIP 상담 예약
    </button>
  </div>
</section>
```

**적합**: 임팩트, 프리미엄, 강렬한 첫인상

---

## 패턴 4: 그라데이션 배경

```jsx
<section className="
  min-h-screen
  flex items-center
  bg-gradient-to-br from-[#1E3A5F] to-[#2C4A6E]
  text-white
  px-4
">
  <div className="container mx-auto">
    <div className="max-w-3xl">
      <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
        전문의가 관리하는
        <br />
        체중 감량
      </h1>
      <p className="text-xl text-blue-100 mb-8">
        혼자서 힘드셨죠? 이제 전문가와 함께하세요.
      </p>

      {/* CTA + 부가 정보 */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
        <button className="bg-white text-[#1E3A5F] px-8 py-4 rounded-lg font-semibold">
          무료 상담 신청
        </button>
        <div className="flex items-center gap-4 text-sm">
          <span>✓ 무료 인바디 측정</span>
          <span>✓ 1:1 맞춤 상담</span>
        </div>
      </div>
    </div>
  </div>
</section>
```

**적합**: 전문적, 의료 클리닉, 네이비 브랜드

---

## 패턴 5: 비디오 배경

```jsx
<section className="min-h-screen relative flex items-center">
  {/* 비디오 배경 */}
  <video
    autoPlay
    muted
    loop
    playsInline
    className="absolute inset-0 w-full h-full object-cover"
  >
    <source src="/hero-video.mp4" type="video/mp4" />
  </video>

  {/* 오버레이 */}
  <div className="absolute inset-0 bg-black/50" />

  {/* 콘텐츠 */}
  <div className="relative z-10 container mx-auto px-4 text-white text-center">
    <h1 className="text-5xl md:text-7xl font-bold mb-6">
      새로운 시작
    </h1>
    <p className="text-xl mb-8">
      당신의 변화를 응원합니다
    </p>
    <button className="bg-white text-gray-900 px-10 py-4 rounded-full font-semibold">
      시작하기
    </button>
  </div>
</section>
```

**적합**: 트렌디, 젊은 타겟, 동적인 느낌

---

## 패턴 6: 스플릿 레이아웃

```jsx
<section className="min-h-screen grid lg:grid-cols-2">
  {/* 좌측 - 이미지 */}
  <div className="relative h-64 lg:h-auto">
    <img
      src="/hero-left.jpg"
      alt=""
      className="absolute inset-0 w-full h-full object-cover"
    />
  </div>

  {/* 우측 - 콘텐츠 */}
  <div className="flex items-center justify-center p-8 lg:p-16 bg-[#FBF9F6]">
    <div className="max-w-lg">
      <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
        아름다움의
        <br />
        새로운 기준
      </h1>
      <p className="text-lg text-gray-600 mb-8">
        10년 경력 전문의의 프리미엄 케어로
        자연스러운 아름다움을 완성하세요.
      </p>
      <button className="bg-[#C9A962] text-white px-8 py-4 rounded-lg font-semibold">
        프리미엄 상담 예약
      </button>
    </div>
  </div>
</section>
```

**적합**: 고급, 여성 타겟, 이미지 + 텍스트 균형

---

## 패턴 7: 숫자 강조형

```jsx
<section className="min-h-screen flex items-center bg-white px-4">
  <div className="container mx-auto text-center">
    {/* 숫자 강조 */}
    <div className="flex justify-center gap-12 mb-12">
      <div>
        <p className="text-5xl md:text-7xl font-bold text-gold-500">-10kg</p>
        <p className="text-sm text-gray-500 mt-2">평균 감량</p>
      </div>
      <div>
        <p className="text-5xl md:text-7xl font-bold text-gold-500">97%</p>
        <p className="text-sm text-gray-500 mt-2">만족도</p>
      </div>
      <div>
        <p className="text-5xl md:text-7xl font-bold text-gold-500">10년</p>
        <p className="text-sm text-gray-500 mt-2">전문의 경력</p>
      </div>
    </div>

    {/* 메인 메시지 */}
    <h1 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6">
      숫자가 증명합니다
    </h1>
    <p className="text-lg text-gray-600 mb-8">
      10,000명 이상이 경험한 변화를 당신도
    </p>
    <button className="bg-gold-500 text-white px-10 py-4 rounded-lg font-semibold">
      나도 시작하기
    </button>
  </div>
</section>
```

**적합**: 결과 중심, 데이터 강조, 신뢰 구축

---

## 패턴 8: 따뜻한 케어형

```jsx
<section className="min-h-screen flex items-center bg-[#FFFBF9] px-4">
  <div className="container mx-auto">
    <div className="grid lg:grid-cols-2 gap-12 items-center">
      <div>
        <h1 className="text-4xl lg:text-5xl font-medium text-[#2D2424] mb-6 leading-snug">
          당신의 고민,
          <br />
          <span className="text-[#8B5A6B]">저희도 알아요</span>
        </h1>
        <p className="text-lg text-[#5A4A4A] mb-8 leading-relaxed">
          혼자서 힘드셨죠?
          <br />
          이제 전문가와 함께 시작하세요.
        </p>
        <button className="bg-[#8B5A6B] text-white px-8 py-4 rounded-full font-medium">
          따뜻한 상담 받기
        </button>
      </div>
      <div>
        <img src="/warm-hero.jpg" alt="" className="rounded-3xl" />
      </div>
    </div>
  </div>
</section>
```

**적합**: 여성 타겟, 공감, 케어 중심

---

## 패턴 9: 미니멀 타이포

```jsx
<section className="
  min-h-screen
  flex items-center justify-center
  bg-white
  px-4
">
  <div className="text-center">
    <h1 className="text-6xl md:text-8xl font-light text-gray-900 mb-8 tracking-tight">
      Beauty
      <br />
      <span className="font-bold">Redefined</span>
    </h1>
    <button className="
      border border-gray-900 text-gray-900
      px-8 py-4
      text-sm uppercase tracking-widest
      hover:bg-gray-900 hover:text-white
      transition-all
    ">
      Discover
    </button>
  </div>
</section>
```

**적합**: 럭셔리, 미니멀, 패션 느낌

---

## 패턴 10: 폼 인라인형

```jsx
<section className="min-h-screen flex items-center bg-[#F0F4F8] px-4">
  <div className="container mx-auto">
    <div className="grid lg:grid-cols-2 gap-12">
      {/* 좌측 메시지 */}
      <div className="flex flex-col justify-center">
        <h1 className="text-4xl lg:text-5xl font-bold text-[#1E3A5F] mb-6">
          무료 체중 분석
          <br />
          지금 신청하세요
        </h1>
        <ul className="space-y-3 text-gray-600">
          <li className="flex items-center gap-2">
            <CheckIcon className="text-green-500" />
            인바디 측정 무료
          </li>
          <li className="flex items-center gap-2">
            <CheckIcon className="text-green-500" />
            전문의 1:1 상담
          </li>
          <li className="flex items-center gap-2">
            <CheckIcon className="text-green-500" />
            맞춤 프로그램 제안
          </li>
        </ul>
      </div>

      {/* 우측 폼 */}
      <div className="bg-white p-8 rounded-2xl shadow-xl">
        <h2 className="text-xl font-bold mb-6">무료 상담 신청</h2>
        <form className="space-y-4">
          <input
            type="text"
            placeholder="이름"
            className="w-full p-4 border rounded-lg"
          />
          <input
            type="tel"
            placeholder="연락처"
            className="w-full p-4 border rounded-lg"
          />
          <button className="w-full bg-[#1E3A5F] text-white p-4 rounded-lg font-semibold">
            무료 상담 신청하기
          </button>
        </form>
      </div>
    </div>
  </div>
</section>
```

**적합**: 전환 최적화, 폼 강조, 리드 수집

---

## 반응형 고려사항

```jsx
// 모바일 최적화
<section className="
  min-h-screen
  py-20 md:py-0  // 모바일에서 패딩
  flex items-center
">
  <div className="
    text-center md:text-left  // 모바일 중앙 정렬
    px-4 md:px-8
  ">
    <h1 className="
      text-3xl md:text-4xl lg:text-6xl  // 점진적 크기 증가
      mb-4 md:mb-6
    ">
      제목
    </h1>
    <button className="
      w-full md:w-auto  // 모바일 전체 너비
      py-4 px-8
    ">
      CTA
    </button>
  </div>
</section>
```

---

## 체크리스트

```
□ 스크롤 없이 핵심 메시지가 보이는가?
□ CTA가 눈에 띄는가?
□ 모바일에서도 적절한 크기인가?
□ 로딩이 빠른가? (이미지 최적화)
□ 스크롤 유도 요소가 있는가?
```
