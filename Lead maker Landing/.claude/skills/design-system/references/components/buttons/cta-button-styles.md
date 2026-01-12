# CTA 버튼 스타일 가이드

## 개요

DB 수집 랜딩페이지의 핵심인 CTA 버튼 스타일 모음입니다.

---

## 기본 버튼 스타일

### 1. 솔리드 (Solid)

```jsx
// Primary - 가장 중요한 CTA
<button className="
  bg-[#C9A962]
  text-white
  px-8 py-4
  font-semibold
  rounded-lg
  hover:bg-[#A88B4A]
  transition-colors
  duration-200
">
  무료 상담 예약하기
</button>

// Secondary
<button className="
  bg-[#1E3A5F]
  text-white
  px-6 py-3
  font-medium
  rounded-lg
  hover:bg-[#152A45]
  transition-colors
">
  자세히 보기
</button>
```

### 2. 아웃라인 (Outline)

```jsx
// Primary Outline
<button className="
  border-2 border-[#C9A962]
  text-[#C9A962]
  px-8 py-4
  font-semibold
  rounded-lg
  hover:bg-[#C9A962]
  hover:text-white
  transition-all
  duration-200
">
  상담 신청하기
</button>

// Dark Outline
<button className="
  border-2 border-[#1A1A1A]
  text-[#1A1A1A]
  px-6 py-3
  font-medium
  rounded-lg
  hover:bg-[#1A1A1A]
  hover:text-white
  transition-all
">
  더 알아보기
</button>
```

### 3. 고스트 (Ghost/Text)

```jsx
// 텍스트 버튼
<button className="
  text-[#C9A962]
  font-medium
  hover:underline
  underline-offset-4
">
  프로그램 상세보기 →
</button>

// 화살표 포함
<button className="
  text-[#1E3A5F]
  font-medium
  flex items-center gap-2
  hover:gap-3
  transition-all
">
  자세히 보기
  <ArrowRight className="w-4 h-4" />
</button>
```

---

## 크기별 스타일

### Extra Large (히어로용)

```jsx
<button className="
  px-12 py-5
  text-lg
  font-bold
  rounded-xl
  min-w-[280px]
">
  무료 상담 예약하기
</button>
```

### Large

```jsx
<button className="
  px-8 py-4
  text-base
  font-semibold
  rounded-lg
  min-w-[200px]
">
  상담 신청
</button>
```

### Medium (기본)

```jsx
<button className="
  px-6 py-3
  text-sm
  font-medium
  rounded-lg
">
  상담하기
</button>
```

### Small

```jsx
<button className="
  px-4 py-2
  text-xs
  font-medium
  rounded-md
">
  자세히
</button>
```

---

## 스타일별 CTA 버튼

### 스타일 1: 럭셔리 골드

```jsx
<button className="
  bg-gradient-to-r from-[#C9A962] to-[#D4AF37]
  text-white
  px-10 py-4
  font-semibold
  rounded-lg
  shadow-lg
  shadow-[#C9A962]/30
  hover:shadow-xl
  hover:shadow-[#C9A962]/40
  hover:-translate-y-0.5
  transition-all
  duration-300
">
  VIP 상담 예약하기
</button>
```

### 스타일 2: 네이비 프로페셔널

```jsx
<button className="
  bg-[#1E3A5F]
  text-white
  px-8 py-4
  font-medium
  rounded-lg
  border border-[#1E3A5F]
  hover:bg-[#152A45]
  active:scale-[0.98]
  transition-all
  duration-200
">
  전문가 상담 받기
</button>
```

### 스타일 3: 소프트 로즈

```jsx
<button className="
  bg-[#8B5A6B]
  text-white
  px-8 py-4
  font-medium
  rounded-full
  shadow-md
  hover:bg-[#724A59]
  hover:shadow-lg
  transition-all
  duration-200
">
  상담 신청하기
</button>
```

### 스타일 4: 민트 클리닉

```jsx
<button className="
  bg-[#1ABC9C]
  text-white
  px-8 py-4
  font-semibold
  rounded-lg
  hover:bg-[#16A085]
  transition-colors
">
  무료 체중 분석 받기
</button>
```

### 스타일 5: 다크 모던

```jsx
<button className="
  bg-[#1A1A1A]
  text-white
  px-8 py-4
  font-medium
  rounded-none
  hover:bg-[#333333]
  transition-colors
">
  지금 시작하기
</button>
```

### 스타일 6: 그라데이션 트렌디

```jsx
<button className="
  bg-gradient-to-r from-[#667eea] to-[#764ba2]
  text-white
  px-8 py-4
  font-semibold
  rounded-full
  hover:opacity-90
  transition-opacity
">
  무료 상담
</button>
```

### 스타일 7: 화이트 반전

```jsx
// 다크 배경에서 사용
<button className="
  bg-white
  text-[#1E3A5F]
  px-8 py-4
  font-semibold
  rounded-lg
  hover:bg-gray-100
  transition-colors
">
  상담 예약하기
</button>
```

### 스타일 8: 테두리 강조

```jsx
<button className="
  bg-transparent
  border-2 border-[#C9A962]
  text-[#C9A962]
  px-8 py-4
  font-semibold
  rounded-lg
  hover:bg-[#C9A962]
  hover:text-white
  transition-all
  duration-300
">
  무료 상담
</button>
```

### 스타일 9: 그림자 강조

```jsx
<button className="
  bg-[#2563EB]
  text-white
  px-8 py-4
  font-semibold
  rounded-lg
  shadow-lg
  shadow-blue-500/50
  hover:shadow-xl
  hover:shadow-blue-500/60
  hover:-translate-y-1
  transition-all
  duration-300
">
  지금 신청하기
</button>
```

### 스타일 10: 애니메이션 화살표

```jsx
<button className="
  group
  bg-[#1E3A5F]
  text-white
  px-8 py-4
  font-semibold
  rounded-lg
  flex items-center gap-3
  hover:bg-[#152A45]
  transition-colors
">
  상담 예약하기
  <span className="
    group-hover:translate-x-1
    transition-transform
  ">
    →
  </span>
</button>
```

---

## 상태별 스타일

### Hover 효과

```jsx
// 색상 변화
hover:bg-[darker-color]

// 그림자 추가
hover:shadow-lg

// 살짝 올라감
hover:-translate-y-0.5

// 스케일 확대
hover:scale-105

// 조합
hover:bg-[darker] hover:shadow-lg hover:-translate-y-0.5
```

### Active 효과

```jsx
// 눌림 효과
active:scale-[0.98]

// 색상 더 진하게
active:bg-[darkest-color]
```

### Disabled 상태

```jsx
<button
  disabled
  className="
    bg-gray-300
    text-gray-500
    cursor-not-allowed
    opacity-60
    px-8 py-4
    rounded-lg
  "
>
  상담 신청
</button>
```

### Loading 상태

```jsx
<button
  disabled
  className="
    bg-[#C9A962]
    text-white
    px-8 py-4
    rounded-lg
    flex items-center justify-center gap-2
    cursor-wait
  "
>
  <Spinner className="animate-spin w-5 h-5" />
  처리 중...
</button>
```

---

## CTA + 부가 요소

### 혜택 배지 포함

```jsx
<div className="relative inline-block">
  <span className="
    absolute -top-3 -right-3
    bg-red-500 text-white
    text-xs font-bold
    px-2 py-1
    rounded-full
  ">
    무료
  </span>
  <button className="
    bg-[#C9A962] text-white
    px-8 py-4
    rounded-lg
    font-semibold
  ">
    상담 예약하기
  </button>
</div>
```

### 안심 문구 포함

```jsx
<div className="text-center">
  <button className="
    bg-[#1E3A5F] text-white
    px-10 py-4
    rounded-lg
    font-semibold
    mb-3
  ">
    무료 상담 신청하기
  </button>
  <p className="text-sm text-gray-500">
    상담만 받으셔도 됩니다
  </p>
</div>
```

### 아이콘 포함

```jsx
<button className="
  bg-[#C9A962] text-white
  px-8 py-4
  rounded-lg
  font-semibold
  flex items-center gap-3
">
  <PhoneIcon className="w-5 h-5" />
  전화 상담 신청
</button>
```

---

## 모바일 스타일

### 전체 너비 버튼

```jsx
<button className="
  w-full
  bg-[#C9A962] text-white
  py-4
  rounded-lg
  font-semibold
  text-lg
">
  무료 상담 신청
</button>
```

### Sticky 하단 버튼

```jsx
<div className="
  fixed bottom-0 left-0 right-0
  p-4
  bg-white
  border-t
  md:hidden
">
  <button className="
    w-full
    bg-[#C9A962] text-white
    py-4
    rounded-lg
    font-semibold
  ">
    무료 상담 신청
  </button>
</div>
```

---

## Tailwind 컴포넌트 정의

```javascript
// tailwind.config.js의 플러그인으로 추가
const plugin = require('tailwindcss/plugin')

module.exports = {
  plugins: [
    plugin(function({ addComponents }) {
      addComponents({
        '.btn-primary': {
          '@apply bg-gold-500 text-white px-8 py-4 font-semibold rounded-lg hover:bg-gold-600 transition-colors': {},
        },
        '.btn-secondary': {
          '@apply border-2 border-gold-500 text-gold-500 px-6 py-3 font-medium rounded-lg hover:bg-gold-500 hover:text-white transition-all': {},
        },
        '.btn-cta-xl': {
          '@apply bg-gold-500 text-white px-12 py-5 text-lg font-bold rounded-xl shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all': {},
        },
      })
    })
  ]
}
```

---

## 체크리스트

```
□ CTA 색상이 배경과 충분히 대비되는가?
□ 버튼 크기가 터치하기 충분한가? (최소 44px)
□ 호버/액티브 상태가 있는가?
□ 텍스트가 명확하게 읽히는가?
□ 모바일에서도 눌리기 쉬운가?
□ 로딩/비활성화 상태가 있는가?
```
