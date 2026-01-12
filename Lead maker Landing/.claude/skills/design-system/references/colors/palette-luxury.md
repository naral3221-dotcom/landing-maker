# 럭셔리 색상 팔레트

## 개요

프리미엄/고급 성형외과를 위한 색상 팔레트입니다.
- **특징**: 절제된 색상, 골드 포인트, 미니멀
- **적합**: 고가 클리닉, VIP 고객 타겟, 프리미엄 시술

---

## 팔레트 1: 클래식 골드

```css
:root {
  /* Primary */
  --color-primary: #C9A962;        /* 클래식 골드 */
  --color-primary-dark: #A88B4A;   /* 호버용 */
  --color-primary-light: #E5D4A8; /* 연한 버전 */

  /* Neutral */
  --color-background: #FFFFFF;     /* 메인 배경 */
  --color-surface: #FAFAFA;        /* 섹션 배경 */
  --color-surface-warm: #FBF9F6;   /* 따뜻한 배경 */

  /* Text */
  --color-text-primary: #1A1A1A;   /* 헤드라인 */
  --color-text-secondary: #4A4A4A; /* 본문 */
  --color-text-muted: #888888;     /* 보조 */

  /* Accent */
  --color-accent: #C9A962;         /* CTA */
  --color-border: #E5E5E5;         /* 테두리 */
}
```

### 적용 예시
```jsx
// 히어로 섹션
<section className="bg-white">
  <h1 className="text-[#1A1A1A]">프리미엄 뷰티의 시작</h1>
  <button className="bg-[#C9A962] text-white hover:bg-[#A88B4A]">
    VIP 상담 예약
  </button>
</section>

// CTA 버튼
<button className="
  bg-[#C9A962]
  text-white
  px-8 py-4
  hover:bg-[#A88B4A]
  transition-colors
">
  무료 상담받기
</button>
```

---

## 팔레트 2: 모던 블랙 & 골드

```css
:root {
  /* Primary */
  --color-primary: #1A1A1A;        /* 블랙 */
  --color-primary-gold: #D4AF37;   /* 브라이트 골드 */

  /* Neutral */
  --color-background: #FFFFFF;
  --color-surface: #F5F5F5;
  --color-dark-surface: #1A1A1A;   /* 다크 섹션용 */

  /* Text */
  --color-text-primary: #1A1A1A;
  --color-text-secondary: #333333;
  --color-text-light: #FFFFFF;     /* 다크 배경용 */

  /* Accent */
  --color-accent: #D4AF37;
  --color-border: #E0E0E0;
}
```

### 적용 예시
```jsx
// 다크 히어로
<section className="bg-[#1A1A1A] text-white">
  <h1>당신만을 위한 특별한 케어</h1>
  <button className="bg-[#D4AF37] text-[#1A1A1A]">
    예약하기
  </button>
</section>

// 화이트 섹션
<section className="bg-white">
  <h2 className="text-[#1A1A1A]">섹션 제목</h2>
  <p className="text-[#333333]">본문 내용</p>
</section>
```

---

## 팔레트 3: 로즈 골드

```css
:root {
  /* Primary */
  --color-primary: #B76E79;        /* 로즈골드 */
  --color-primary-dark: #9A5A64;
  --color-primary-light: #E8C4C9;

  /* Neutral */
  --color-background: #FFFBF9;     /* 웜 화이트 */
  --color-surface: #FFF5F3;
  --color-surface-dark: #F5EAE7;

  /* Text */
  --color-text-primary: #2D2424;
  --color-text-secondary: #5A4A4A;
  --color-text-muted: #8A7A7A;

  /* Accent */
  --color-accent: #B76E79;
  --color-border: #E8DCD9;
}
```

### 적용 예시
```jsx
// 여성스러운 히어로
<section className="bg-[#FFFBF9]">
  <h1 className="text-[#2D2424]">아름다움의 새로운 기준</h1>
  <button className="bg-[#B76E79] text-white">
    상담 신청하기
  </button>
</section>
```

---

## 팔레트 4: 샴페인 골드

```css
:root {
  /* Primary */
  --color-primary: #D4C5A9;        /* 샴페인 */
  --color-primary-dark: #BFB193;
  --color-primary-accent: #8B7355; /* 브론즈 */

  /* Neutral */
  --color-background: #FFFFFF;
  --color-surface: #FAF8F5;
  --color-surface-cream: #F5F2EB;

  /* Text */
  --color-text-primary: #2C2824;
  --color-text-secondary: #4A4540;
  --color-text-muted: #7A756A;

  /* Accent */
  --color-accent: #8B7355;
  --color-border: #E5E0D5;
}
```

---

## 팔레트 5: 네이비 & 골드

```css
:root {
  /* Primary */
  --color-primary: #1E3A5F;        /* 딥 네이비 */
  --color-primary-light: #2C4A6E;
  --color-gold: #C9A962;

  /* Neutral */
  --color-background: #FFFFFF;
  --color-surface: #F8F9FA;
  --color-navy-surface: #1E3A5F;

  /* Text */
  --color-text-primary: #1E3A5F;
  --color-text-secondary: #4A5568;
  --color-text-light: #FFFFFF;

  /* Accent */
  --color-accent: #C9A962;
  --color-border: #E2E8F0;
}
```

### 적용 예시
```jsx
// 전문적이면서 고급스러운
<section className="bg-[#1E3A5F] text-white py-20">
  <h1>10년 경력 전문의의 프리미엄 케어</h1>
  <button className="bg-[#C9A962] text-[#1E3A5F] font-semibold">
    VIP 상담
  </button>
</section>
```

---

## 팔레트 6: 화이트 & 실버

```css
:root {
  /* Primary */
  --color-primary: #C0C0C0;        /* 실버 */
  --color-primary-dark: #A8A8A8;
  --color-platinum: #E5E4E2;

  /* Neutral */
  --color-background: #FFFFFF;
  --color-surface: #FAFAFA;
  --color-surface-silver: #F5F5F5;

  /* Text */
  --color-text-primary: #1A1A1A;
  --color-text-secondary: #4A4A4A;
  --color-text-muted: #808080;

  /* Accent */
  --color-accent: #333333;         /* 다크 액센트 */
  --color-border: #E0E0E0;
}
```

---

## 팔레트 7: 모카 & 골드

```css
:root {
  /* Primary */
  --color-primary: #5D4E37;        /* 모카 */
  --color-primary-light: #7A6B54;
  --color-gold: #C9A962;

  /* Neutral */
  --color-background: #FFFDF9;
  --color-surface: #F8F5F0;
  --color-surface-warm: #EDE8E0;

  /* Text */
  --color-text-primary: #2D2820;
  --color-text-secondary: #5D5448;
  --color-text-muted: #8A8178;

  /* Accent */
  --color-accent: #C9A962;
  --color-border: #DDD8D0;
}
```

---

## 팔레트 8: 버건디 & 골드

```css
:root {
  /* Primary */
  --color-primary: #722F37;        /* 버건디 */
  --color-primary-light: #8B3A44;
  --color-gold: #D4AF37;

  /* Neutral */
  --color-background: #FFFBF9;
  --color-surface: #FAF5F4;
  --color-dark: #1A1A1A;

  /* Text */
  --color-text-primary: #2D1F21;
  --color-text-secondary: #5A4245;
  --color-text-muted: #8A7578;

  /* Accent */
  --color-accent: #D4AF37;
  --color-border: #E8D8D5;
}
```

---

## 팔레트 9: 아이보리 & 브론즈

```css
:root {
  /* Primary */
  --color-primary: #CD7F32;        /* 브론즈 */
  --color-primary-dark: #A66628;
  --color-primary-light: #E5A862;

  /* Neutral */
  --color-background: #FFFFF8;     /* 아이보리 */
  --color-surface: #FAF8F0;
  --color-surface-warm: #F5F0E5;

  /* Text */
  --color-text-primary: #2A2520;
  --color-text-secondary: #4A4540;
  --color-text-muted: #7A7570;

  /* Accent */
  --color-accent: #CD7F32;
  --color-border: #E5DDD0;
}
```

---

## 팔레트 10: 퓨어 화이트 & 골드

```css
:root {
  /* Primary - 극도로 미니멀 */
  --color-primary: #FFFFFF;
  --color-gold: #B8860B;           /* 다크 골드 */
  --color-gold-light: #DAA520;

  /* Neutral */
  --color-background: #FFFFFF;
  --color-surface: #FAFAFA;
  --color-line: #F0F0F0;

  /* Text */
  --color-text-primary: #000000;
  --color-text-secondary: #333333;
  --color-text-muted: #666666;

  /* Accent */
  --color-accent: #B8860B;
  --color-border: #EEEEEE;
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
        // 럭셔리 팔레트 1: 클래식 골드
        luxury: {
          gold: {
            DEFAULT: '#C9A962',
            dark: '#A88B4A',
            light: '#E5D4A8',
          },
          charcoal: '#1A1A1A',
          surface: '#FAFAFA',
          'surface-warm': '#FBF9F6',
        },
        // 필요한 팔레트 추가
      },
    },
  },
}
```

---

## 사용 가이드

### 언제 사용하나요?

```
✓ 프리미엄/고가 클리닉
✓ VIP 고객 타겟
✓ 안면거상, 프리미엄 실리프팅 등 고가 시술
✓ 차별화된 고급 이미지 원할 때
✓ 미니멀하고 세련된 느낌 원할 때
```

### 조합 팁

```
1. 골드는 10% 이하로 절제되게
2. 화이트 베이스에 골드 포인트
3. 텍스트는 다크 (블랙/차콜)
4. 여백을 충분히 활용
5. 고급 서체와 함께 (Serif 추천)
```
