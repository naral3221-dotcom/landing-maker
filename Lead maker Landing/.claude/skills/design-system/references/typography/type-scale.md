# 타입 스케일 시스템

## 개요

일관된 타이포그래피 계층을 위한 스케일 시스템입니다.

---

## 기본 타입 스케일

### 데스크탑 스케일

```css
:root {
  /* Display - 히어로 헤드라인 */
  --text-display-xl: 4.5rem;   /* 72px */
  --text-display-lg: 3.75rem;  /* 60px */
  --text-display-md: 3rem;     /* 48px */

  /* Heading - 섹션 제목 */
  --text-heading-xl: 2.5rem;   /* 40px */
  --text-heading-lg: 2rem;     /* 32px */
  --text-heading-md: 1.5rem;   /* 24px */
  --text-heading-sm: 1.25rem;  /* 20px */

  /* Body - 본문 */
  --text-body-lg: 1.125rem;    /* 18px */
  --text-body-md: 1rem;        /* 16px */
  --text-body-sm: 0.875rem;    /* 14px */

  /* Caption - 보조 */
  --text-caption: 0.75rem;     /* 12px */
  --text-overline: 0.75rem;    /* 12px, uppercase */
}
```

### 모바일 스케일

```css
@media (max-width: 768px) {
  :root {
    /* Display */
    --text-display-xl: 2.5rem;   /* 40px */
    --text-display-lg: 2rem;     /* 32px */
    --text-display-md: 1.75rem;  /* 28px */

    /* Heading */
    --text-heading-xl: 1.75rem;  /* 28px */
    --text-heading-lg: 1.5rem;   /* 24px */
    --text-heading-md: 1.25rem;  /* 20px */
    --text-heading-sm: 1.125rem; /* 18px */

    /* Body - 유지 */
    --text-body-lg: 1rem;        /* 16px */
    --text-body-md: 1rem;        /* 16px */
    --text-body-sm: 0.875rem;    /* 14px */
  }
}
```

---

## 시맨틱 스케일

### 용도별 정의

```css
:root {
  /* 히어로 */
  --text-hero-title: var(--text-display-lg);      /* 60px */
  --text-hero-subtitle: var(--text-body-lg);      /* 18px */

  /* 섹션 */
  --text-section-title: var(--text-heading-xl);   /* 40px */
  --text-section-subtitle: var(--text-body-md);   /* 16px */

  /* 카드 */
  --text-card-title: var(--text-heading-sm);      /* 20px */
  --text-card-body: var(--text-body-md);          /* 16px */

  /* 버튼 */
  --text-button-lg: var(--text-body-lg);          /* 18px */
  --text-button-md: var(--text-body-md);          /* 16px */
  --text-button-sm: var(--text-body-sm);          /* 14px */

  /* 폼 */
  --text-label: var(--text-body-sm);              /* 14px */
  --text-input: var(--text-body-md);              /* 16px */
  --text-helper: var(--text-caption);             /* 12px */

  /* 기타 */
  --text-badge: var(--text-caption);              /* 12px */
  --text-nav: var(--text-body-sm);                /* 14px */
}
```

---

## Tailwind 클래스 매핑

### 데스크탑

| 용도 | Tailwind 클래스 | 크기 |
|------|----------------|------|
| 히어로 제목 | `text-6xl` / `text-5xl` | 60px / 48px |
| 섹션 제목 | `text-4xl` / `text-3xl` | 36px / 30px |
| 서브 제목 | `text-2xl` | 24px |
| 강조 텍스트 | `text-xl` / `text-lg` | 20px / 18px |
| 본문 | `text-base` | 16px |
| 캡션 | `text-sm` | 14px |
| 작은 텍스트 | `text-xs` | 12px |

### 반응형 예시

```jsx
// 히어로 제목
<h1 className="text-4xl md:text-5xl lg:text-6xl font-bold">
  프리미엄 뷰티 케어
</h1>

// 섹션 제목
<h2 className="text-2xl md:text-3xl lg:text-4xl font-semibold">
  이런 고민이 있으신가요?
</h2>

// 서브 제목
<h3 className="text-xl md:text-2xl font-medium">
  전문의 직접 상담
</h3>

// 본문
<p className="text-base text-gray-600">
  본문 내용입니다.
</p>
```

---

## 계층 구조 예시

### 히어로 섹션

```jsx
<section className="py-20">
  {/* 오버라인 */}
  <p className="text-xs uppercase tracking-widest text-gold-500 mb-4">
    Premium Beauty Care
  </p>

  {/* 메인 타이틀 */}
  <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
    당신의 아름다움을
    <br />
    완성합니다
  </h1>

  {/* 서브타이틀 */}
  <p className="text-lg md:text-xl text-gray-600 mb-8 max-w-2xl">
    10년 경력 전문의의 1:1 맞춤 상담으로
    안전하고 확실한 변화를 경험하세요.
  </p>

  {/* CTA */}
  <button className="text-lg font-medium px-8 py-4">
    무료 상담 예약
  </button>
</section>
```

### 콘텐츠 섹션

```jsx
<section className="py-16">
  {/* 섹션 제목 */}
  <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
    이런 고민이 있으신가요?
  </h2>

  {/* 섹션 설명 */}
  <p className="text-base md:text-lg text-gray-600 text-center mb-12">
    혼자서 해결하기 어려운 고민, 전문가와 함께하세요.
  </p>

  {/* 카드 그리드 */}
  <div className="grid md:grid-cols-3 gap-6">
    <div className="p-6">
      {/* 카드 제목 */}
      <h3 className="text-xl font-semibold mb-2">
        요요 반복
      </h3>
      {/* 카드 본문 */}
      <p className="text-base text-gray-600">
        살 빼면 더 많이 찌는 요요가 반복돼요
      </p>
    </div>
  </div>
</section>
```

---

## 폰트 웨이트 가이드

```css
:root {
  --font-light: 300;
  --font-normal: 400;
  --font-medium: 500;
  --font-semibold: 600;
  --font-bold: 700;
}
```

### 용도별 웨이트

| 용도 | 웨이트 | Tailwind |
|------|--------|----------|
| 히어로 제목 | Bold (700) | `font-bold` |
| 섹션 제목 | Semibold (600) | `font-semibold` |
| 카드 제목 | Semibold (600) | `font-semibold` |
| 강조 텍스트 | Medium (500) | `font-medium` |
| 본문 | Normal (400) | `font-normal` |
| 캡션 | Normal (400) | `font-normal` |
| CTA 버튼 | Medium-Semibold | `font-medium` / `font-semibold` |

---

## 줄 간격 (Line Height)

```css
:root {
  --leading-tight: 1.25;    /* 제목 */
  --leading-snug: 1.375;    /* 큰 제목 */
  --leading-normal: 1.5;    /* 기본 */
  --leading-relaxed: 1.625; /* 본문 */
  --leading-loose: 2;       /* 넓은 간격 */
}
```

### 용도별 줄 간격

| 용도 | 줄 간격 | Tailwind |
|------|--------|----------|
| 큰 제목 | 1.1 - 1.25 | `leading-tight` |
| 섹션 제목 | 1.25 - 1.375 | `leading-snug` |
| 본문 | 1.6 - 1.75 | `leading-relaxed` |
| 긴 텍스트 | 1.75 - 2 | `leading-loose` |

```jsx
// 예시
<h1 className="text-5xl font-bold leading-tight">
  큰 제목은 줄 간격 좁게
</h1>

<p className="text-base leading-relaxed">
  본문 텍스트는 줄 간격을 넉넉하게 주어
  읽기 편하게 합니다.
</p>
```

---

## 자간 (Letter Spacing)

```css
:root {
  --tracking-tighter: -0.05em;
  --tracking-tight: -0.025em;
  --tracking-normal: 0;
  --tracking-wide: 0.025em;
  --tracking-wider: 0.05em;
  --tracking-widest: 0.1em;
}
```

### 용도별 자간

| 용도 | 자간 | Tailwind |
|------|------|----------|
| 큰 제목 | 약간 좁게 | `tracking-tight` |
| 본문 | 기본 | `tracking-normal` |
| 오버라인/배지 | 넓게 | `tracking-wider` / `tracking-widest` |
| 대문자 텍스트 | 넓게 | `tracking-wide` |

```jsx
// 오버라인 스타일
<p className="text-xs uppercase tracking-widest text-gold-500">
  Premium Service
</p>

// 큰 제목
<h1 className="text-6xl tracking-tight font-bold">
  타이틀
</h1>
```

---

## 줄 길이 (Measure)

```css
/* 최적 읽기 길이: 45-75자 (한글 25-40자) */
.prose {
  max-width: 65ch; /* 약 65글자 */
}

/* 또는 픽셀로 */
.text-container {
  max-width: 720px; /* 본문 컨테이너 */
}
```

```jsx
// 본문 영역
<div className="max-w-prose mx-auto">
  <p className="text-base leading-relaxed">
    긴 본문 텍스트는 적절한 너비로 제한하여
    읽기 편하게 합니다.
  </p>
</div>

// 또는 Tailwind 클래스로
<p className="max-w-xl text-base">
  본문 내용
</p>
```

---

## 반응형 타입 스케일 템플릿

```jsx
// globals.css 또는 tailwind 설정
const typography = {
  // 히어로
  hero: 'text-3xl sm:text-4xl md:text-5xl lg:text-6xl',
  heroSub: 'text-base sm:text-lg md:text-xl',

  // 섹션
  sectionTitle: 'text-2xl sm:text-3xl md:text-4xl',
  sectionSub: 'text-sm sm:text-base md:text-lg',

  // 카드
  cardTitle: 'text-lg sm:text-xl',
  cardBody: 'text-sm sm:text-base',

  // 버튼
  buttonLg: 'text-base sm:text-lg',
  buttonMd: 'text-sm sm:text-base',
  buttonSm: 'text-xs sm:text-sm',
};
```
