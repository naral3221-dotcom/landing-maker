# 모던 색상 팔레트

## 개요

전문적이고 현대적인 성형외과를 위한 색상 팔레트입니다.
- **특징**: 네이비/블루 기반, 신뢰감, 깔끔함
- **적합**: 의료 전문성 강조, 남녀 공통 타겟, 일반 클리닉

---

## 팔레트 1: 클래식 네이비

```css
:root {
  /* Primary */
  --color-primary: #1E3A5F;        /* 딥 네이비 */
  --color-primary-dark: #152A45;
  --color-primary-light: #2C4A6E;

  /* Secondary */
  --color-secondary: #4A90A4;      /* 틸 블루 */

  /* Neutral */
  --color-background: #FFFFFF;
  --color-surface: #F8F9FA;
  --color-surface-blue: #F0F4F8;

  /* Text */
  --color-text-primary: #1E3A5F;
  --color-text-secondary: #4A5568;
  --color-text-muted: #718096;

  /* Accent */
  --color-accent: #1E3A5F;
  --color-success: #38A169;
  --color-border: #E2E8F0;
}
```

### 적용 예시
```jsx
// 헤더
<header className="bg-[#1E3A5F] text-white">
  <nav>병원 로고</nav>
</header>

// CTA 버튼
<button className="
  bg-[#1E3A5F]
  text-white
  hover:bg-[#152A45]
  px-8 py-4
  rounded-lg
">
  무료 상담 예약
</button>

// 섹션
<section className="bg-[#F0F4F8]">
  <h2 className="text-[#1E3A5F]">전문의가 직접 상담합니다</h2>
</section>
```

---

## 팔레트 2: 스카이 블루

```css
:root {
  /* Primary */
  --color-primary: #2563EB;        /* 브라이트 블루 */
  --color-primary-dark: #1D4ED8;
  --color-primary-light: #3B82F6;

  /* Secondary */
  --color-secondary: #0EA5E9;      /* 스카이 */

  /* Neutral */
  --color-background: #FFFFFF;
  --color-surface: #F8FAFC;
  --color-surface-blue: #EFF6FF;

  /* Text */
  --color-text-primary: #1E293B;
  --color-text-secondary: #475569;
  --color-text-muted: #64748B;

  /* Accent */
  --color-accent: #2563EB;
  --color-border: #E2E8F0;
}
```

### 적용 예시
```jsx
// 신선하고 현대적인 느낌
<section className="bg-white">
  <h1 className="text-[#1E293B]">새로운 시작</h1>
  <button className="bg-[#2563EB] text-white rounded-full">
    시작하기
  </button>
</section>
```

---

## 팔레트 3: 슬레이트 그레이

```css
:root {
  /* Primary */
  --color-primary: #334155;        /* 슬레이트 */
  --color-primary-dark: #1E293B;
  --color-primary-light: #475569;

  /* Secondary */
  --color-secondary: #64748B;

  /* Neutral */
  --color-background: #FFFFFF;
  --color-surface: #F8FAFC;
  --color-surface-dark: #F1F5F9;

  /* Text */
  --color-text-primary: #0F172A;
  --color-text-secondary: #334155;
  --color-text-muted: #64748B;

  /* Accent */
  --color-accent: #0F172A;
  --color-border: #E2E8F0;
}
```

---

## 팔레트 4: 인디고

```css
:root {
  /* Primary */
  --color-primary: #4F46E5;        /* 인디고 */
  --color-primary-dark: #4338CA;
  --color-primary-light: #6366F1;

  /* Secondary */
  --color-secondary: #8B5CF6;      /* 바이올렛 */

  /* Neutral */
  --color-background: #FFFFFF;
  --color-surface: #FAFAFA;
  --color-surface-indigo: #EEF2FF;

  /* Text */
  --color-text-primary: #1E1B4B;
  --color-text-secondary: #3730A3;
  --color-text-muted: #6B7280;

  /* Accent */
  --color-accent: #4F46E5;
  --color-border: #E0E7FF;
}
```

---

## 팔레트 5: 그린 어센트

```css
:root {
  /* Primary */
  --color-primary: #1E3A5F;        /* 네이비 */
  --color-primary-light: #2C4A6E;

  /* Secondary - 그린 */
  --color-secondary: #059669;      /* 에메랄드 */
  --color-secondary-light: #10B981;

  /* Neutral */
  --color-background: #FFFFFF;
  --color-surface: #F8FAF9;
  --color-surface-green: #ECFDF5;

  /* Text */
  --color-text-primary: #1A1A1A;
  --color-text-secondary: #4B5563;
  --color-text-muted: #6B7280;

  /* Accent */
  --color-accent: #059669;
  --color-border: #D1FAE5;
}
```

### 적용 예시
```jsx
// 건강/다이어트에 적합
<section className="bg-[#ECFDF5]">
  <h2 className="text-[#1A1A1A]">건강한 변화의 시작</h2>
  <button className="bg-[#059669] text-white">
    무료 상담
  </button>
</section>
```

---

## 팔레트 6: 틸 블루

```css
:root {
  /* Primary */
  --color-primary: #0D9488;        /* 틸 */
  --color-primary-dark: #0F766E;
  --color-primary-light: #14B8A6;

  /* Secondary */
  --color-secondary: #06B6D4;      /* 시안 */

  /* Neutral */
  --color-background: #FFFFFF;
  --color-surface: #F0FDFA;
  --color-surface-dark: #CCFBF1;

  /* Text */
  --color-text-primary: #134E4A;
  --color-text-secondary: #115E59;
  --color-text-muted: #5EEAD4;

  /* Accent */
  --color-accent: #0D9488;
  --color-border: #99F6E4;
}
```

---

## 팔레트 7: 다크 모던

```css
:root {
  /* Primary */
  --color-primary: #18181B;        /* 징크 */
  --color-primary-light: #27272A;

  /* Secondary */
  --color-secondary: #3F3F46;      /* 징크 라이트 */

  /* Neutral */
  --color-background: #FFFFFF;
  --color-surface: #FAFAFA;
  --color-dark: #18181B;

  /* Text */
  --color-text-primary: #18181B;
  --color-text-secondary: #3F3F46;
  --color-text-muted: #71717A;
  --color-text-light: #FAFAFA;

  /* Accent */
  --color-accent: #18181B;
  --color-border: #E4E4E7;
}
```

---

## 팔레트 8: 오션 블루

```css
:root {
  /* Primary */
  --color-primary: #0077B6;        /* 오션 */
  --color-primary-dark: #005F8A;
  --color-primary-light: #0096C7;

  /* Secondary */
  --color-secondary: #48CAE4;      /* 라이트 시안 */

  /* Neutral */
  --color-background: #FFFFFF;
  --color-surface: #F8FDFF;
  --color-surface-blue: #E0F7FF;

  /* Text */
  --color-text-primary: #03045E;
  --color-text-secondary: #023E8A;
  --color-text-muted: #0077B6;

  /* Accent */
  --color-accent: #0077B6;
  --color-border: #CAF0F8;
}
```

---

## 팔레트 9: 쿨 그레이

```css
:root {
  /* Primary */
  --color-primary: #374151;        /* 쿨 그레이 */
  --color-primary-dark: #1F2937;
  --color-primary-light: #4B5563;

  /* Secondary */
  --color-secondary: #6B7280;

  /* Neutral */
  --color-background: #FFFFFF;
  --color-surface: #F9FAFB;
  --color-surface-gray: #F3F4F6;

  /* Text */
  --color-text-primary: #111827;
  --color-text-secondary: #374151;
  --color-text-muted: #6B7280;

  /* Accent */
  --color-accent: #2563EB;         /* 블루 액센트 */
  --color-border: #E5E7EB;
}
```

---

## 팔레트 10: 퍼플 모던

```css
:root {
  /* Primary */
  --color-primary: #7C3AED;        /* 바이올렛 */
  --color-primary-dark: #6D28D9;
  --color-primary-light: #8B5CF6;

  /* Secondary */
  --color-secondary: #A78BFA;

  /* Neutral */
  --color-background: #FFFFFF;
  --color-surface: #FAF5FF;
  --color-surface-purple: #EDE9FE;

  /* Text */
  --color-text-primary: #1E1B4B;
  --color-text-secondary: #4C1D95;
  --color-text-muted: #6B7280;

  /* Accent */
  --color-accent: #7C3AED;
  --color-border: #DDD6FE;
}
```

---

## Tailwind 설정 예시

```javascript
// tailwind.config.js
module.exports = {
  theme: {
    extend: {
      colors: {
        // 모던 팔레트 1: 클래식 네이비
        modern: {
          navy: {
            DEFAULT: '#1E3A5F',
            dark: '#152A45',
            light: '#2C4A6E',
          },
          teal: '#4A90A4',
          surface: '#F8F9FA',
          'surface-blue': '#F0F4F8',
        },
      },
    },
  },
}
```

---

## 사용 가이드

### 언제 사용하나요?

```
✓ 전문성/신뢰감 강조할 때
✓ 남녀 공통 타겟
✓ 의료 전문 클리닉
✓ 깔끔하고 정돈된 느낌 원할 때
✓ 범용적인 디자인 필요할 때
```

### 조합 팁

```
1. 네이비/블루는 신뢰감의 기본
2. 그린 액센트로 건강 느낌 추가
3. 화이트 배경 + 컬러 포인트
4. 텍스트는 다크 그레이 계열
5. 버튼은 Primary 색상으로 강조
```

### 시술별 추천

| 시술 | 추천 팔레트 |
|------|-----------|
| 지방흡입 | 클래식 네이비, 슬레이트 |
| 다이어트 | 그린 어센트, 틸 블루 |
| 실리프팅 | 스카이 블루, 인디고 |
| 일반 | 클래식 네이비, 쿨 그레이 |
