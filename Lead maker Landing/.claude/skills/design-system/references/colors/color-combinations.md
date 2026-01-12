# 색상 조합 레시피

## 개요

검증된 색상 조합 레시피 모음입니다. 바로 적용 가능한 조합을 제공합니다.

---

## 조합 1: 럭셔리 골드

```css
/* 프리미엄 성형외과용 */
:root {
  --bg-primary: #FFFFFF;
  --bg-secondary: #FBF9F6;
  --accent: #C9A962;
  --accent-hover: #A88B4A;
  --text-primary: #1A1A1A;
  --text-secondary: #4A4A4A;
  --border: #E5E5E5;
}
```

```jsx
// 적용 예시
<div className="bg-white">
  <h1 className="text-[#1A1A1A]">헤드라인</h1>
  <p className="text-[#4A4A4A]">본문</p>
  <button className="bg-[#C9A962] text-white hover:bg-[#A88B4A]">
    CTA
  </button>
</div>
```

**적합**: 고급 클리닉, 안면거상, 프리미엄 실리프팅

---

## 조합 2: 클래식 네이비

```css
/* 전문 의료 클리닉용 */
:root {
  --bg-primary: #FFFFFF;
  --bg-secondary: #F0F4F8;
  --accent: #1E3A5F;
  --accent-hover: #152A45;
  --text-primary: #1E3A5F;
  --text-secondary: #4A5568;
  --border: #E2E8F0;
}
```

```jsx
// 적용 예시
<header className="bg-[#1E3A5F] text-white">네비게이션</header>
<section className="bg-[#F0F4F8]">
  <h2 className="text-[#1E3A5F]">섹션 제목</h2>
  <p className="text-[#4A5568]">본문 내용</p>
</section>
```

**적합**: 지방흡입, 의료 전문 클리닉, 남성 타겟

---

## 조합 3: 로즈 케어

```css
/* 여성 케어 클리닉용 */
:root {
  --bg-primary: #FFFBF9;
  --bg-secondary: #FFF5F3;
  --accent: #8B5A6B;
  --accent-hover: #724A59;
  --text-primary: #2D2424;
  --text-secondary: #5A4A4A;
  --border: #E8DCD9;
}
```

```jsx
// 적용 예시
<div className="bg-[#FFFBF9]">
  <h1 className="text-[#2D2424]">케어 프로그램</h1>
  <button className="bg-[#8B5A6B] text-white rounded-full">
    상담하기
  </button>
</div>
```

**적합**: 출산 후 관리, 여성 타겟, 케어 중심

---

## 조합 4: 민트 클리닉

```css
/* 건강/다이어트 클리닉용 */
:root {
  --bg-primary: #FFFFFF;
  --bg-secondary: #E8F8F5;
  --accent: #1ABC9C;
  --accent-hover: #16A085;
  --text-primary: #1A2E2A;
  --text-secondary: #34544D;
  --border: #D5F5E3;
  --success: #27AE60;
}
```

```jsx
// 적용 예시
<div className="bg-white">
  <span className="text-[#27AE60]">✓ FDA 승인</span>
  <button className="bg-[#1ABC9C] text-white">
    무료 상담
  </button>
</div>
```

**적합**: 다이어트, 건강 관리, 안전성 강조

---

## 조합 5: 모던 다크

```css
/* 세련된 현대적 클리닉용 */
:root {
  --bg-primary: #FFFFFF;
  --bg-secondary: #F5F5F5;
  --bg-dark: #1A1A1A;
  --accent: #333333;
  --accent-gold: #D4AF37;
  --text-primary: #1A1A1A;
  --text-secondary: #666666;
  --text-light: #FFFFFF;
  --border: #E0E0E0;
}
```

```jsx
// 적용 예시 - 다크 히어로
<section className="bg-[#1A1A1A] text-white">
  <h1>모던한 접근</h1>
  <button className="bg-[#D4AF37] text-[#1A1A1A]">
    예약하기
  </button>
</section>
```

**적합**: 모던/트렌디 클리닉, 젊은 타겟, 남성

---

## 조합 6: 블루 트러스트

```css
/* 신뢰감 강조 클리닉용 */
:root {
  --bg-primary: #FFFFFF;
  --bg-secondary: #EFF6FF;
  --accent: #2563EB;
  --accent-hover: #1D4ED8;
  --text-primary: #1E293B;
  --text-secondary: #475569;
  --border: #DBEAFE;
  --success: #22C55E;
}
```

**적합**: 신뢰/전문성 강조, 데이터 중심, 남녀 공통

---

## 조합 7: 웜 베이지

```css
/* 따뜻한 자연 느낌용 */
:root {
  --bg-primary: #FFFDF8;
  --bg-secondary: #FAF6F0;
  --accent: #8B7355;
  --accent-hover: #7A6345;
  --text-primary: #2C2620;
  --text-secondary: #5A5248;
  --border: #E5DED5;
}
```

**적합**: 자연스러운 시술, 40-50대 여성, 케어 중심

---

## 조합 8: 그린 헬스

```css
/* 건강 중심 클리닉용 */
:root {
  --bg-primary: #FFFFFF;
  --bg-secondary: #ECFDF5;
  --accent: #059669;
  --accent-hover: #047857;
  --text-primary: #1A1A1A;
  --text-secondary: #4B5563;
  --border: #D1FAE5;
  --success: #10B981;
}
```

**적합**: 다이어트, 비만 클리닉, 건강 개선

---

## 조합 9: 퍼플 엘레강스

```css
/* 우아한 여성 클리닉용 */
:root {
  --bg-primary: #FAFAFA;
  --bg-secondary: #FAF5FF;
  --accent: #7C3AED;
  --accent-hover: #6D28D9;
  --text-primary: #1E1B4B;
  --text-secondary: #4C1D95;
  --border: #EDE9FE;
}
```

**적합**: 젊은 여성 타겟, 트렌디, SNS 마케팅

---

## 조합 10: 네이비 골드 프리미엄

```css
/* 고급 전문 클리닉용 */
:root {
  --bg-primary: #FFFFFF;
  --bg-secondary: #F8F9FA;
  --bg-navy: #1E3A5F;
  --accent: #C9A962;
  --accent-hover: #A88B4A;
  --text-primary: #1E3A5F;
  --text-secondary: #4A5568;
  --text-light: #FFFFFF;
  --border: #E2E8F0;
}
```

```jsx
// 네이비 배경 + 골드 CTA
<section className="bg-[#1E3A5F] text-white py-20">
  <h1>프리미엄 전문 케어</h1>
  <button className="bg-[#C9A962] text-[#1E3A5F] font-semibold">
    VIP 상담
  </button>
</section>
```

**적합**: 프리미엄 + 전문성, 고가 시술, VIP

---

## 빠른 선택 가이드

### 시술별 추천 조합

| 시술 | 추천 조합 |
|------|----------|
| 실리프팅 | 럭셔리 골드, 로즈 케어 |
| 지방흡입 | 클래식 네이비, 블루 트러스트 |
| 다이어트 | 민트 클리닉, 그린 헬스 |
| 지방추출주사 | 민트 클리닉, 모던 다크 |
| 안면거상 | 럭셔리 골드, 네이비 골드 프리미엄 |

### 타겟별 추천 조합

| 타겟 | 추천 조합 |
|------|----------|
| 20-30대 여성 | 로즈 케어, 퍼플 엘레강스 |
| 30-40대 여성 | 럭셔리 골드, 웜 베이지 |
| 40-50대 여성 | 클래식 네이비, 네이비 골드 프리미엄 |
| 남성 | 클래식 네이비, 모던 다크 |
| 전 연령 | 블루 트러스트, 민트 클리닉 |

### 포지셔닝별 추천 조합

| 포지셔닝 | 추천 조합 |
|----------|----------|
| 프리미엄 | 럭셔리 골드, 네이비 골드 프리미엄 |
| 전문 의료 | 클래식 네이비, 블루 트러스트 |
| 친근/케어 | 로즈 케어, 웜 베이지 |
| 건강/자연 | 민트 클리닉, 그린 헬스 |
| 트렌디/영 | 모던 다크, 퍼플 엘레강스 |

---

## 조합 적용 체크리스트

```
□ Primary/Secondary 배경색 설정
□ 텍스트 색상 (Primary, Secondary, Muted)
□ CTA 버튼 색상 + 호버 상태
□ 테두리/구분선 색상
□ 성공/에러 상태 색상
□ 모든 색상 대비 확인 (4.5:1 이상)
```

---

## CSS 변수 템플릿

```css
/* 프로젝트에 복사하여 사용 */
:root {
  /* Background */
  --bg-primary: #FFFFFF;
  --bg-secondary: #F5F5F5;

  /* Accent */
  --accent: #000000;
  --accent-hover: #333333;

  /* Text */
  --text-primary: #1A1A1A;
  --text-secondary: #666666;
  --text-muted: #999999;

  /* Border */
  --border: #E5E5E5;

  /* Status */
  --success: #22C55E;
  --error: #EF4444;
  --warning: #F59E0B;
}
```

---

## Tailwind 확장 템플릿

```javascript
// tailwind.config.js에 복사하여 사용
module.exports = {
  theme: {
    extend: {
      colors: {
        // 선택한 조합에 맞게 수정
        bg: {
          primary: 'var(--bg-primary)',
          secondary: 'var(--bg-secondary)',
        },
        accent: {
          DEFAULT: 'var(--accent)',
          hover: 'var(--accent-hover)',
        },
        content: {
          primary: 'var(--text-primary)',
          secondary: 'var(--text-secondary)',
          muted: 'var(--text-muted)',
        },
      },
    },
  },
}
```
