# 폰트 페어링 가이드

## 개요

성형외과 랜딩페이지에 적합한 폰트 조합을 제공합니다.
한글 + 영문 조합을 고려한 페어링입니다.

---

## 페어링 1: 프리미엄 클래식

```css
/* Pretendard + Noto Serif KR */
@import url('https://cdn.jsdelivr.net/gh/orioncactus/pretendard/dist/web/static/pretendard.css');
@import url('https://fonts.googleapis.com/css2?family=Noto+Serif+KR:wght@400;500;600;700&display=swap');

:root {
  --font-heading: 'Noto Serif KR', serif;
  --font-body: 'Pretendard', -apple-system, sans-serif;
}

h1, h2, h3 {
  font-family: var(--font-heading);
}

body, p {
  font-family: var(--font-body);
}
```

**특징**:
- 헤딩: 세리프로 고급스러움
- 본문: 가독성 좋은 산세리프
- **적합**: 프리미엄 클리닉, 고급 시술

**예시**:
```jsx
<h1 className="font-serif text-4xl font-semibold">
  당신의 아름다움을 완성합니다
</h1>
<p className="font-sans text-base">
  10년 경력 전문의가 직접 상담합니다.
</p>
```

---

## 페어링 2: 모던 클린

```css
/* Pretendard Only */
@import url('https://cdn.jsdelivr.net/gh/orioncactus/pretendard/dist/web/static/pretendard.css');

:root {
  --font-primary: 'Pretendard', -apple-system, sans-serif;
}

body {
  font-family: var(--font-primary);
}

h1, h2 { font-weight: 600; }
h3, h4 { font-weight: 500; }
p { font-weight: 400; }
```

**특징**:
- 단일 폰트로 통일감
- 웨이트로 계층 구분
- **적합**: 모던 클리닉, 전문 의료

---

## 페어링 3: 트렌디 영

```css
/* SUIT + Poppins */
@import url('https://cdn.jsdelivr.net/gh/sun-typeface/SUIT/fonts/variable/woff2/SUIT-Variable.css');
@import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap');

:root {
  --font-heading: 'Poppins', 'SUIT', sans-serif;
  --font-body: 'SUIT', -apple-system, sans-serif;
}
```

**특징**:
- 영문 헤딩: Poppins로 트렌디하게
- 한글: SUIT로 현대적
- **적합**: 젊은 타겟, SNS 마케팅

---

## 페어링 4: 따뜻한 케어

```css
/* Noto Sans KR + Noto Serif KR */
@import url('https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@300;400;500;700&display=swap');
@import url('https://fonts.googleapis.com/css2?family=Noto+Serif+KR:wght@400;500;600&display=swap');

:root {
  --font-heading: 'Noto Serif KR', serif;
  --font-body: 'Noto Sans KR', sans-serif;
}
```

**특징**:
- 구글 폰트로 안정적
- 클래식하면서 따뜻한 느낌
- **적합**: 케어 중심, 40-50대 타겟

---

## 페어링 5: 미니멀 럭셔리

```css
/* Pretendard + Playfair Display */
@import url('https://cdn.jsdelivr.net/gh/orioncactus/pretendard/dist/web/static/pretendard.css');
@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600;700&display=swap');

:root {
  --font-display: 'Playfair Display', serif; /* 영문 헤드라인 */
  --font-heading: 'Pretendard', sans-serif;  /* 한글 헤드라인 */
  --font-body: 'Pretendard', sans-serif;
}
```

**특징**:
- 영문에만 고급 세리프
- 미니멀하면서 고급스러운
- **적합**: 럭셔리 클리닉

---

## 페어링 6: 전문 의료

```css
/* Pretendard + Inter */
@import url('https://cdn.jsdelivr.net/gh/orioncactus/pretendard/dist/web/static/pretendard.css');
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');

:root {
  --font-primary: 'Pretendard', 'Inter', sans-serif;
}
```

**특징**:
- Inter: 숫자/데이터에 최적
- Pretendard: 한글 가독성
- **적합**: 데이터 중심, 전문 의료

---

## 페어링 7: 내추럴 소프트

```css
/* Wanted Sans + Noto Sans KR */
@import url('https://cdn.jsdelivr.net/gh/niceplugin/Wanted-Sans-Variable/WantedSansVariable.min.css');
@import url('https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@300;400;500;700&display=swap');

:root {
  --font-primary: 'Wanted Sans Variable', 'Noto Sans KR', sans-serif;
}
```

**특징**:
- 부드럽고 자연스러운 느낌
- 라이트 웨이트 활용
- **적합**: 자연스러운 변화 강조

---

## 페어링 8: 대담한 임팩트

```css
/* SUIT + Montserrat */
@import url('https://cdn.jsdelivr.net/gh/sun-typeface/SUIT/fonts/variable/woff2/SUIT-Variable.css');
@import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700;800&display=swap');

:root {
  --font-heading: 'Montserrat', 'SUIT', sans-serif;
  --font-body: 'SUIT', sans-serif;
}

h1 {
  font-weight: 800;
  text-transform: uppercase; /* 영문만 */
}
```

**특징**:
- 굵은 헤딩으로 강렬한 인상
- 숫자 강조에 효과적
- **적합**: 결과 강조, 숫자 중심

---

## 페어링 9: 엘레강스

```css
/* Pretendard + Cormorant Garamond */
@import url('https://cdn.jsdelivr.net/gh/orioncactus/pretendard/dist/web/static/pretendard.css');
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600;700&display=swap');

:root {
  --font-display: 'Cormorant Garamond', serif;
  --font-body: 'Pretendard', sans-serif;
}
```

**특징**:
- 우아하고 세련된 세리프
- 프리미엄 뷰티 느낌
- **적합**: 안면 시술, 고급 클리닉

---

## 페어링 10: 클리니컬 클린

```css
/* IBM Plex Sans KR */
@import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+KR:wght@300;400;500;600;700&display=swap');

:root {
  --font-primary: 'IBM Plex Sans KR', sans-serif;
}
```

**특징**:
- 기술적이고 전문적인 느낌
- 의료 문서 스타일
- **적합**: 의료 데이터 강조

---

## 빠른 선택 가이드

### 브랜드 성격별

| 브랜드 성격 | 추천 페어링 |
|------------|------------|
| 프리미엄 | 프리미엄 클래식, 미니멀 럭셔리 |
| 전문 의료 | 모던 클린, 전문 의료, 클리니컬 클린 |
| 따뜻한 케어 | 따뜻한 케어, 내추럴 소프트 |
| 트렌디 | 트렌디 영, 대담한 임팩트 |
| 우아함 | 엘레강스, 프리미엄 클래식 |

### 타겟별

| 타겟 | 추천 페어링 |
|------|------------|
| 20-30대 | 트렌디 영, 대담한 임팩트 |
| 30-40대 | 모던 클린, 프리미엄 클래식 |
| 40-50대 | 따뜻한 케어, 전문 의료 |
| 남성 | 모던 클린, 전문 의료 |
| VIP | 미니멀 럭셔리, 엘레강스 |

---

## Tailwind 설정

```javascript
// tailwind.config.js
module.exports = {
  theme: {
    fontFamily: {
      // 페어링 1: 프리미엄 클래식
      sans: ['Pretendard', '-apple-system', 'sans-serif'],
      serif: ['Noto Serif KR', 'serif'],

      // 또는 페어링 3: 트렌디 영
      // heading: ['Poppins', 'SUIT', 'sans-serif'],
      // body: ['SUIT', 'sans-serif'],
    },
  },
}
```

---

## 폰트 로딩 최적화

```html
<!-- Preconnect -->
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>

<!-- Preload 중요 폰트 -->
<link rel="preload" as="font" type="font/woff2"
      href="/fonts/Pretendard-Regular.woff2" crossorigin>

<!-- Font Display Swap -->
<style>
  @font-face {
    font-family: 'Pretendard';
    font-display: swap;
    src: url('/fonts/Pretendard-Regular.woff2') format('woff2');
  }
</style>
```

---

## 폰트 크기 가이드

```css
/* 기본 타입 스케일 */
:root {
  --text-xs: 0.75rem;    /* 12px */
  --text-sm: 0.875rem;   /* 14px */
  --text-base: 1rem;     /* 16px */
  --text-lg: 1.125rem;   /* 18px */
  --text-xl: 1.25rem;    /* 20px */
  --text-2xl: 1.5rem;    /* 24px */
  --text-3xl: 1.875rem;  /* 30px */
  --text-4xl: 2.25rem;   /* 36px */
  --text-5xl: 3rem;      /* 48px */
  --text-6xl: 3.75rem;   /* 60px */
}
```

---

## 체크리스트

```
□ 폰트 2개 이내로 제한
□ 한글 폰트 가독성 확인
□ 웨이트 4-5가지만 사용
□ font-display: swap 적용
□ 중요 폰트 preload
□ 모바일 폰트 크기 확인
```
