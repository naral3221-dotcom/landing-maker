# 클리니컬 색상 팔레트

## 개요

의료적 전문성을 강조하는 성형외과를 위한 색상 팔레트입니다.
- **특징**: 민트/그린 기반, 청결함, 의료적
- **적합**: 의료 전문 클리닉, 건강 중심, 안전성 강조

---

## 팔레트 1: 민트 클린

```css
:root {
  /* Primary */
  --color-primary: #48C9B0;        /* 민트 */
  --color-primary-dark: #3AB89F;
  --color-primary-light: #7DD3C0;

  /* Secondary */
  --color-secondary: #1ABC9C;      /* 틸 */

  /* Neutral */
  --color-background: #FFFFFF;
  --color-surface: #F8FDFB;
  --color-surface-mint: #E8F8F5;

  /* Text */
  --color-text-primary: #1A2E2A;
  --color-text-secondary: #34544D;
  --color-text-muted: #5A7A73;

  /* Accent */
  --color-accent: #1ABC9C;
  --color-success: #27AE60;
  --color-border: #D5F5E3;
}
```

### 적용 예시
```jsx
// 청결한 의료 느낌
<section className="bg-white">
  <h1 className="text-[#1A2E2A]">안전하고 깨끗한 시술</h1>
  <button className="bg-[#48C9B0] text-white rounded-lg">
    상담 예약하기
  </button>
</section>

// 신뢰 배지
<div className="flex items-center gap-2 text-[#1ABC9C]">
  <CheckIcon />
  <span>식약처 승인</span>
</div>
```

---

## 팔레트 2: 메디컬 블루

```css
:root {
  /* Primary */
  --color-primary: #5DADE2;        /* 메디컬 블루 */
  --color-primary-dark: #3498DB;
  --color-primary-light: #85C1E9;

  /* Secondary */
  --color-secondary: #2980B9;

  /* Neutral */
  --color-background: #FFFFFF;
  --color-surface: #F4F9FC;
  --color-surface-blue: #EBF5FB;

  /* Text */
  --color-text-primary: #1B2631;
  --color-text-secondary: #2C3E50;
  --color-text-muted: #5D6D7E;

  /* Accent */
  --color-accent: #3498DB;
  --color-border: #D4E6F1;
}
```

---

## 팔레트 3: 세이지 그린

```css
:root {
  /* Primary */
  --color-primary: #8FA58B;        /* 세이지 */
  --color-primary-dark: #7A917A;
  --color-primary-light: #A8BCA5;

  /* Secondary */
  --color-secondary: #6B8E6B;

  /* Neutral */
  --color-background: #FAFCFA;
  --color-surface: #F2F7F2;
  --color-surface-sage: #E8F0E8;

  /* Text */
  --color-text-primary: #2D352D;
  --color-text-secondary: #4A5A4A;
  --color-text-muted: #7A8A7A;

  /* Accent */
  --color-accent: #6B8E6B;
  --color-border: #D0E0D0;
}
```

---

## 팔레트 4: 클린 화이트

```css
:root {
  /* Primary */
  --color-primary: #FFFFFF;
  --color-primary-accent: #2ECC71; /* 그린 액센트 */

  /* Secondary */
  --color-secondary: #27AE60;

  /* Neutral */
  --color-background: #FFFFFF;
  --color-surface: #F8F9FA;
  --color-surface-light: #ECEFF1;

  /* Text */
  --color-text-primary: #212121;
  --color-text-secondary: #424242;
  --color-text-muted: #757575;

  /* Accent */
  --color-accent: #2ECC71;
  --color-border: #E0E0E0;
}
```

---

## 팔레트 5: 아쿠아

```css
:root {
  /* Primary */
  --color-primary: #00BCD4;        /* 시안 */
  --color-primary-dark: #00ACC1;
  --color-primary-light: #4DD0E1;

  /* Secondary */
  --color-secondary: #0097A7;

  /* Neutral */
  --color-background: #FFFFFF;
  --color-surface: #F5FDFF;
  --color-surface-aqua: #E0F7FA;

  /* Text */
  --color-text-primary: #1A3035;
  --color-text-secondary: #37474F;
  --color-text-muted: #607D8B;

  /* Accent */
  --color-accent: #00ACC1;
  --color-border: #B2EBF2;
}
```

---

## 팔레트 6: 포레스트

```css
:root {
  /* Primary */
  --color-primary: #2D5A45;        /* 포레스트 그린 */
  --color-primary-dark: #234536;
  --color-primary-light: #3D7A5A;

  /* Secondary */
  --color-secondary: #4A9A6A;

  /* Neutral */
  --color-background: #FFFFFF;
  --color-surface: #F5FAF7;
  --color-surface-green: #E8F5EC;

  /* Text */
  --color-text-primary: #1A2E22;
  --color-text-secondary: #344840;
  --color-text-muted: #5A7A68;

  /* Accent */
  --color-accent: #4A9A6A;
  --color-border: #C8E6D0;
}
```

---

## 팔레트 7: 라이트 틸

```css
:root {
  /* Primary */
  --color-primary: #80CBC4;        /* 라이트 틸 */
  --color-primary-dark: #4DB6AC;
  --color-primary-light: #B2DFDB;

  /* Secondary */
  --color-secondary: #26A69A;

  /* Neutral */
  --color-background: #FFFFFF;
  --color-surface: #F5FDFB;
  --color-surface-teal: #E0F2F1;

  /* Text */
  --color-text-primary: #1A2A28;
  --color-text-secondary: #37474F;
  --color-text-muted: #607D8B;

  /* Accent */
  --color-accent: #26A69A;
  --color-border: #B2DFDB;
}
```

---

## 팔레트 8: 클리니컬 그레이

```css
:root {
  /* Primary */
  --color-primary: #78909C;        /* 블루 그레이 */
  --color-primary-dark: #607D8B;
  --color-primary-light: #90A4AE;

  /* Secondary */
  --color-secondary: #546E7A;

  /* Neutral */
  --color-background: #FFFFFF;
  --color-surface: #FAFAFA;
  --color-surface-gray: #ECEFF1;

  /* Text */
  --color-text-primary: #263238;
  --color-text-secondary: #455A64;
  --color-text-muted: #78909C;

  /* Accent */
  --color-accent: #26A69A;         /* 틸 액센트 */
  --color-border: #CFD8DC;
}
```

---

## 팔레트 9: 에메랄드

```css
:root {
  /* Primary */
  --color-primary: #2ECC71;        /* 에메랄드 */
  --color-primary-dark: #27AE60;
  --color-primary-light: #58D68D;

  /* Secondary */
  --color-secondary: #1E8449;

  /* Neutral */
  --color-background: #FFFFFF;
  --color-surface: #F4FDF7;
  --color-surface-emerald: #D4EFDF;

  /* Text */
  --color-text-primary: #1A3024;
  --color-text-secondary: #2C5038;
  --color-text-muted: #5A8068;

  /* Accent */
  --color-accent: #27AE60;
  --color-border: #A9DFBF;
}
```

---

## 팔레트 10: 소프트 민트

```css
:root {
  /* Primary */
  --color-primary: #A8E6CF;        /* 소프트 민트 */
  --color-primary-dark: #88D8B0;
  --color-primary-light: #C8F0DD;

  /* Secondary */
  --color-secondary: #56C596;

  /* Neutral */
  --color-background: #FFFFFF;
  --color-surface: #F8FDF9;
  --color-surface-mint: #E8F8EF;

  /* Text */
  --color-text-primary: #1A2E24;
  --color-text-secondary: #34544A;
  --color-text-muted: #5A7A70;

  /* Accent */
  --color-accent: #56C596;
  --color-border: #C8E6D8;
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
        // 클리니컬 팔레트: 민트 클린
        clinical: {
          mint: {
            DEFAULT: '#48C9B0',
            dark: '#3AB89F',
            light: '#7DD3C0',
          },
          teal: '#1ABC9C',
          bg: '#FFFFFF',
          surface: '#F8FDFB',
          'surface-mint': '#E8F8F5',
          border: '#D5F5E3',
          success: '#27AE60',
        },
        'clinical-text': {
          primary: '#1A2E2A',
          secondary: '#34544D',
          muted: '#5A7A73',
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
✓ 의료 전문성 강조
✓ 건강/다이어트 프로그램
✓ 안전성 강조
✓ 깨끗하고 청결한 이미지
✓ 병원 시설 강조
```

### 조합 팁

```
1. 화이트 베이스로 청결감 유지
2. 민트/그린으로 건강 느낌
3. 텍스트는 다크 그린 계열
4. 성공/완료에 그린 사용
5. 의료 인증 배지와 함께
```

### 시술별 추천

| 시술 | 추천 팔레트 |
|------|-----------|
| 다이어트 | 민트 클린, 에메랄드 |
| 지방흡입 | 메디컬 블루, 클리니컬 그레이 |
| 건강 관리 | 세이지 그린, 포레스트 |
| 일반 시술 | 클린 화이트, 아쿠아 |

### 타겟별 추천

| 타겟 | 추천 팔레트 |
|------|-----------|
| 건강 중시 | 민트 클린, 에메랄드 |
| 40-50대 | 세이지 그린, 포레스트 |
| 남성 | 클리니컬 그레이, 메디컬 블루 |
| 전 연령 | 클린 화이트, 소프트 민트 |

---

## 신뢰 요소 컬러링

```jsx
// 인증 배지
<div className="flex items-center gap-2">
  <span className="text-[#27AE60]">✓</span>
  <span>FDA 승인</span>
</div>

// 성공 메시지
<div className="bg-[#D4EFDF] text-[#1E8449] p-4 rounded-lg">
  상담 신청이 완료되었습니다.
</div>

// 안전 강조
<div className="border-l-4 border-[#48C9B0] bg-[#E8F8F5] p-4">
  모든 시술은 전문의 관리 하에 진행됩니다.
</div>
```
