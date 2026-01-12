# OUT FIT 디자인 시스템

## 브랜드 성격
- **스타일**: 트렌디, 세련된, 모던
- **타겟**: 전 연령 범용
- **느낌**: 젊고 활기찬, 신뢰감 있는

---

## 색상 팔레트

### Primary Colors
```css
:root {
  /* Primary - 다크 모던 */
  --color-primary: #18181B;        /* 징크 블랙 */
  --color-primary-light: #27272A;

  /* Accent - 트렌디 포인트 */
  --color-accent: #8B5CF6;         /* 바이올렛 */
  --color-accent-light: #A78BFA;

  /* Background */
  --color-bg: #FFFFFF;
  --color-bg-dark: #18181B;
  --color-bg-surface: #FAFAFA;
  --color-bg-gradient: linear-gradient(135deg, #18181B 0%, #27272A 100%);

  /* Text */
  --color-text-primary: #18181B;
  --color-text-secondary: #3F3F46;
  --color-text-muted: #71717A;
  --color-text-light: #FAFAFA;

  /* Border */
  --color-border: #E4E4E7;
  --color-border-dark: #3F3F46;

  /* Status */
  --color-success: #10B981;
  --color-error: #EF4444;
}
```

### Tailwind 적용
```javascript
// tailwind.config.js
module.exports = {
  theme: {
    extend: {
      colors: {
        primary: '#18181B',
        'primary-light': '#27272A',
        accent: '#8B5CF6',
        'accent-light': '#A78BFA',
      },
    },
  },
}
```

---

## 타이포그래피

### 폰트 페어링: 트렌디 영
```css
/* SUIT + Poppins */
@import url('https://cdn.jsdelivr.net/gh/sun-typeface/SUIT/fonts/variable/woff2/SUIT-Variable.css');
@import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700;800&display=swap');

:root {
  --font-heading: 'Poppins', 'SUIT', sans-serif;
  --font-body: 'SUIT', -apple-system, sans-serif;
}
```

### 타입 스케일
| 요소 | Desktop | Mobile | Weight |
|------|---------|--------|--------|
| H1 | 48px (3rem) | 32px (2rem) | 700 |
| H2 | 36px (2.25rem) | 28px (1.75rem) | 600 |
| H3 | 24px (1.5rem) | 20px (1.25rem) | 600 |
| Body | 16px (1rem) | 16px (1rem) | 400 |
| Small | 14px (0.875rem) | 14px | 400 |

### 예시
```jsx
<h1 className="font-heading text-5xl md:text-6xl font-bold">
  OUT FIT
</h1>
<p className="font-body text-base text-zinc-600">
  확실한 변화, 합리적인 가격
</p>
```

---

## 버튼 스타일

### Primary CTA
```jsx
<button className="
  bg-zinc-900
  hover:bg-zinc-800
  text-white
  px-8 py-4
  rounded-full
  font-semibold
  text-lg
  transition-all
  duration-300
  shadow-lg
  hover:shadow-xl
">
  무료 상담 받기
</button>
```

### Accent CTA
```jsx
<button className="
  bg-violet-500
  hover:bg-violet-600
  text-white
  px-8 py-4
  rounded-full
  font-semibold
  transition-all
">
  지금 신청하기
</button>
```

### Outline Button
```jsx
<button className="
  border-2
  border-zinc-900
  text-zinc-900
  hover:bg-zinc-900
  hover:text-white
  px-6 py-3
  rounded-full
  font-medium
  transition-all
">
  자세히 보기
</button>
```

---

## 카드 스타일

### 기본 카드
```jsx
<div className="
  bg-white
  rounded-2xl
  p-6
  shadow-lg
  hover:shadow-xl
  transition-shadow
">
  카드 내용
</div>
```

### 다크 카드
```jsx
<div className="
  bg-zinc-900
  text-white
  rounded-2xl
  p-6
">
  다크 카드 내용
</div>
```

---

## 폼 스타일

### Input
```jsx
<input
  className="
    w-full
    px-4 py-4
    bg-zinc-50
    border border-zinc-200
    rounded-xl
    text-zinc-900
    placeholder-zinc-400
    focus:outline-none
    focus:ring-2
    focus:ring-violet-500
    focus:border-transparent
    transition-all
  "
  placeholder="이름을 입력하세요"
/>
```

### Select
```jsx
<select className="
  w-full
  px-4 py-4
  bg-zinc-50
  border border-zinc-200
  rounded-xl
  text-zinc-900
  focus:outline-none
  focus:ring-2
  focus:ring-violet-500
">
  <option>관심 부위 선택</option>
</select>
```

### Checkbox
```jsx
<label className="flex items-center gap-3 cursor-pointer">
  <input
    type="checkbox"
    className="
      w-5 h-5
      rounded
      border-zinc-300
      text-violet-500
      focus:ring-violet-500
    "
  />
  <span className="text-zinc-600">개인정보 수집에 동의합니다</span>
</label>
```

---

## 섹션 스타일

### Light Section
```jsx
<section className="py-20 bg-white">
  <div className="max-w-6xl mx-auto px-4">
    {/* 내용 */}
  </div>
</section>
```

### Dark Section
```jsx
<section className="py-20 bg-zinc-900 text-white">
  <div className="max-w-6xl mx-auto px-4">
    {/* 내용 */}
  </div>
</section>
```

### Gradient Section
```jsx
<section className="
  py-20
  bg-gradient-to-br
  from-zinc-900
  to-zinc-800
  text-white
">
  {/* 내용 */}
</section>
```

---

## 간격 시스템

### Spacing Scale (4px 기반)
```
4px  = 1   (gap-1, p-1)
8px  = 2   (gap-2, p-2)
16px = 4   (gap-4, p-4)
24px = 6   (gap-6, p-6)
32px = 8   (gap-8, p-8)
48px = 12  (gap-12, p-12)
64px = 16  (gap-16, p-16)
80px = 20  (gap-20, p-20)
```

### 섹션 간격
- 데스크톱: py-20 ~ py-24 (80px ~ 96px)
- 모바일: py-12 ~ py-16 (48px ~ 64px)

---

## 애니메이션

### Fade In Up
```css
@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.animate-fade-in-up {
  animation: fadeInUp 0.6s ease-out forwards;
}
```

### 호버 효과
```jsx
// 카드 호버
className="transition-all duration-300 hover:scale-105 hover:shadow-xl"

// 버튼 호버
className="transition-all duration-200 hover:bg-zinc-800"
```

---

## 반응형 브레이크포인트

```javascript
// tailwind.config.js
screens: {
  'sm': '640px',   // 모바일 가로
  'md': '768px',   // 태블릿
  'lg': '1024px',  // 데스크톱
  'xl': '1280px',  // 대형 데스크톱
}
```

---

## 컴포넌트 라이브러리

사용할 컴포넌트:
- Headless UI (Select, Dialog)
- Framer Motion (애니메이션)
- React Hook Form (폼)
- Zod (유효성 검증)

---

## 확정일
- **작성일**: 2026-01-11
- **상태**: STEP 5 완료
