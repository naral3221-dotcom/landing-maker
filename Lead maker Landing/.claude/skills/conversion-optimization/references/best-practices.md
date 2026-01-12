# 전환율 최적화 Best Practices

## 1. 헤드라인 작성법

### 효과적인 헤드라인 공식

#### 숫자 + 혜택
```
"30일 만에 영어 회화 자신감 200% UP"
"3분 만에 완성하는 전문가급 디자인"
```

#### 질문형
```
"아직도 비싼 수수료 내고 계세요?"
"매달 100만원 더 벌고 싶으신가요?"
```

#### 문제 해결형
```
"더 이상 야근하지 마세요"
"복잡한 세금 신고, 이제 끝"
```

#### 사회적 증거
```
"10,000명이 선택한 1위 서비스"
"97%가 만족한 검증된 방법"
```

---

## 2. CTA 버튼 최적화

### 버튼 텍스트 가이드

| 상황 | 좋은 예시 | 나쁜 예시 |
|------|----------|----------|
| 상담 신청 | "무료 상담 받기" | "제출" |
| 자료 다운로드 | "무료 가이드 받기" | "다운로드" |
| 뉴스레터 | "최신 정보 받아보기" | "구독" |
| 회원가입 | "무료로 시작하기" | "가입" |

### 버튼 디자인 원칙

```tsx
// 권장 스타일
<button className="
  /* 크기: 충분히 크게 */
  px-8 py-4 text-lg

  /* 색상: 페이지에서 가장 눈에 띄는 색 */
  bg-accent text-white

  /* 시각적 강조 */
  shadow-lg

  /* 호버 효과 */
  hover:bg-accent/90 hover:shadow-xl
  hover:scale-105

  /* 애니메이션 */
  transition-all duration-200

  /* 모서리 */
  rounded-lg
">
  무료 상담 신청하기
</button>
```

### CTA 배치 위치

1. **Above the fold** - 스크롤 없이 보이는 영역
2. **콘텐츠 사이사이** - 섹션 끝마다
3. **페이지 하단** - 최종 CTA
4. **모바일: 하단 고정** - 항상 접근 가능

---

## 3. 폼 최적화

### 필드 수 줄이기

```
❌ 많은 필드: 이름, 이메일, 전화번호, 회사명, 직책, 부서, 주소...
✅ 적은 필드: 이름, 연락처
```

### 필드 순서 최적화

1. 가장 쉬운 필드 먼저 (이름)
2. 약간의 노력이 필요한 필드 (연락처)
3. 동의 체크박스 마지막

### 진행 표시

```tsx
// 멀티스텝 폼의 진행 표시
<div className="flex items-center gap-2 mb-6">
  <div className="w-1/3 h-2 bg-primary rounded" />
  <div className="w-1/3 h-2 bg-gray-200 rounded" />
  <div className="w-1/3 h-2 bg-gray-200 rounded" />
</div>
<p className="text-sm text-gray-500">1/3 단계</p>
```

---

## 4. 신뢰 요소 (Social Proof)

### 고객 후기

```tsx
// 효과적인 후기 카드
<div className="bg-white p-6 rounded-xl shadow">
  {/* 별점 */}
  <div className="flex text-yellow-400 mb-2">★★★★★</div>

  {/* 후기 내용 - 구체적인 결과 포함 */}
  <p className="text-gray-700 mb-4">
    "3개월 만에 매출이 150% 증가했습니다.
    처음에는 반신반의했지만 결과로 증명되었네요."
  </p>

  {/* 실명 + 직함 */}
  <div className="flex items-center gap-3">
    <img src="/avatar.jpg" className="w-10 h-10 rounded-full" />
    <div>
      <p className="font-semibold">김철수</p>
      <p className="text-sm text-gray-500">ABC 마케팅 대표</p>
    </div>
  </div>
</div>
```

### 숫자로 보여주기

```tsx
<div className="grid grid-cols-3 gap-8 text-center">
  <div>
    <p className="text-4xl font-bold text-primary">10,000+</p>
    <p className="text-gray-600">누적 수강생</p>
  </div>
  <div>
    <p className="text-4xl font-bold text-primary">97%</p>
    <p className="text-gray-600">만족도</p>
  </div>
  <div>
    <p className="text-4xl font-bold text-primary">4.9</p>
    <p className="text-gray-600">평균 평점</p>
  </div>
</div>
```

### 인증 배지

```tsx
<div className="flex items-center gap-4 justify-center">
  <img src="/badge-iso.png" alt="ISO 인증" className="h-12" />
  <img src="/badge-award.png" alt="올해의 서비스" className="h-12" />
  <img src="/badge-partner.png" alt="공식 파트너" className="h-12" />
</div>
```

---

## 5. 긴급성 & 희소성

### 마감 카운트다운

```tsx
"use client";
import { useState, useEffect } from "react";

function Countdown({ targetDate }: { targetDate: Date }) {
  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="bg-red-500 text-white py-3 text-center">
      <p className="font-bold">
        🔥 특별 할인 마감까지 {timeLeft.hours}시간 {timeLeft.minutes}분 {timeLeft.seconds}초
      </p>
    </div>
  );
}
```

### 한정 수량

```tsx
<p className="text-red-500 font-semibold">
  ⚡ 선착순 100명 한정 (현재 87명 신청 완료)
</p>
```

---

## 6. 반응형 최적화

### 모바일 우선 고려사항

1. **터치 타겟**: 최소 44x44px
2. **폰트 크기**: 본문 최소 16px
3. **버튼**: 전체 너비 (w-full)
4. **스크롤**: 수평 스크롤 방지
5. **입력**: 적절한 input type 사용

```tsx
// 모바일 최적화 입력 필드
<input
  type="tel"           // 숫자 키패드
  inputMode="numeric"  // 숫자 전용
  autoComplete="tel"   // 자동완성
/>

<input
  type="email"         // 이메일 키보드
  autoComplete="email"
/>
```

---

## 7. 로딩 & 피드백

### 제출 중 상태

```tsx
<button disabled={isLoading}>
  {isLoading ? (
    <span className="flex items-center gap-2">
      <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
        {/* 스피너 SVG */}
      </svg>
      처리 중...
    </span>
  ) : (
    "신청하기"
  )}
</button>
```

### 성공 메시지

```tsx
{isSuccess && (
  <div className="text-center py-8">
    <div className="w-16 h-16 mx-auto mb-4 bg-green-100 rounded-full flex items-center justify-center">
      <svg className="w-8 h-8 text-green-500">✓</svg>
    </div>
    <h3 className="text-xl font-bold mb-2">신청이 완료되었습니다!</h3>
    <p className="text-gray-600">
      담당자가 24시간 내에 연락드리겠습니다.
    </p>
  </div>
)}
```

---

## 8. A/B 테스트 아이디어

### 테스트 요소

1. **헤드라인**: 혜택 강조 vs 문제 해결 강조
2. **CTA 텍스트**: "무료 상담 받기" vs "지금 시작하기"
3. **CTA 색상**: 파란색 vs 주황색
4. **폼 위치**: 히어로 내 vs 별도 섹션
5. **필드 수**: 2개 vs 4개
6. **후기 형태**: 텍스트 vs 영상

### 측정 지표

- 전환율 (제출 수 / 방문자 수)
- 폼 시작률 (폼 클릭 / 방문자 수)
- 폼 완료율 (제출 수 / 폼 시작 수)
- 이탈률
- 평균 체류 시간
