---
name: landing-template
description: 성형외과 DB 수집형 랜딩페이지 템플릿과 컴포넌트를 제공합니다. 랜딩페이지 구조 설계, 섹션 배치, 컴포넌트 구현 시 사용하세요.
---

# Landing Template Skill

성형외과 DB 수집형 랜딩페이지를 위한 구조 템플릿과 컴포넌트 가이드입니다.

## Quick Start

1. 시술 종류 확인 (지방흡입/실리프팅/다이어트/안면거상 등)
2. 시술 레퍼런스 로드 (procedure-references 스킬)
3. 섹션 구성 옵션 선택
4. 디자인 시스템 적용 (design-system 스킬)
5. 컴포넌트 조합

## 성형외과 특화 섹션 구조

### 권장 구성 (11개 섹션)
```
Hero → 고민 공감 → 시술 소개 → Before/After → 시술 과정
→ 의료진/병원 소개 → 후기 → 가격/프로모션 → DB 폼 → FAQ → 최종 CTA
```

### 섹션별 목적

| 섹션 | 목적 | 필수 여부 | 사용자 제공 |
|------|------|----------|------------|
| Hero | 시술명 + 핵심 혜택 + 메인 CTA | 필수 | - |
| 고민 공감 | 타겟 고객의 외모 고민 공감 | 권장 | - |
| 시술 소개 | 시술 방법, 특징, 장점 | 필수 | - |
| Before/After | 시술 전후 비교 갤러리 | 필수 | ✅ 사진 |
| 시술 과정 | 단계별 시술 과정 설명 | 권장 | - |
| 의료진/병원 | 의료진 경력, 병원 시설 | 권장 | ✅ 사진 |
| 후기 | 실제 환자 후기 | 필수 | ✅ 사진+텍스트 |
| 가격/프로모션 | 가격 정보, 이벤트 | 선택 | ✅ 정보 |
| DB 폼 | 상담 예약 폼 (핵심) | 필수 | - |
| FAQ | 시술 관련 자주 묻는 질문 | 권장 | - |
| 최종 CTA | 마지막 전환 유도 | 권장 | - |

## 섹션 구성 옵션

### 옵션 A: 효과 강조형
```
Hero → Before/After → 시술 설명 → 장점 → 후기 → 폼 → FAQ
```
**특징**: B/A 사진을 앞에 배치하여 시각적 효과 강조

### 옵션 B: 공감 우선형
```
Hero → 고민 공감 → 해결책 제시 → 시술 설명 → 후기 → 폼 → FAQ
```
**특징**: 감정적 공감으로 시작하여 신뢰 구축

### 옵션 C: 전문성 강조형
```
Hero → 의료진 소개 → 시술 과정 → 장비 소개 → 후기 → 폼 → FAQ
```
**특징**: 병원/의료진 전문성을 앞세움

### 옵션 D: 프로모션형
```
Hero (가격 강조) → 혜택 → 시술 소개 → 후기 → 긴급성 CTA → 폼
```
**특징**: 가격/이벤트로 즉각적인 전환 유도

### 옵션 E: 스토리텔링형
```
Hero → 환자 스토리 → 시술 여정 → 변화 → 의료진 → 폼
```
**특징**: 환자의 변화 스토리로 감정적 연결

## Next.js 프로젝트 구조

```
src/
├── app/
│   ├── page.tsx          # 메인 랜딩페이지
│   ├── layout.tsx        # 레이아웃
│   └── api/
│       └── submit/
│           └── route.ts  # 폼 제출 API
├── components/
│   ├── sections/         # 섹션 컴포넌트
│   │   ├── Hero.tsx
│   │   ├── PainPoints.tsx
│   │   ├── ProcedureIntro.tsx
│   │   ├── BeforeAfter.tsx
│   │   ├── Process.tsx
│   │   ├── DoctorProfile.tsx
│   │   ├── Testimonials.tsx
│   │   ├── Pricing.tsx
│   │   ├── LeadForm.tsx
│   │   ├── FAQ.tsx
│   │   └── FinalCTA.tsx
│   └── ui/               # 공통 UI 컴포넌트
│       ├── Button.tsx
│       ├── Input.tsx
│       ├── Card.tsx
│       └── ...
├── lib/
│   ├── db.ts             # DB 연동 (Google Sheets / 자체 서버)
│   └── schema.ts         # Zod 스키마
└── public/
    └── images/
        ├── placeholder/  # 사용자 교체 필요
        └── generated/    # AI 생성 이미지
```

## 사용자 제공 콘텐츠 플레이스홀더

### 이미지 플레이스홀더
```typescript
// 임시 이미지 경로 (사용자 교체 필요)
const PLACEHOLDER_IMAGES = {
  beforeAfter: '/images/placeholder/before-after-{n}.jpg',
  doctorProfile: '/images/placeholder/doctor-profile.jpg',
  clinicInterior: '/images/placeholder/clinic-interior.jpg',
  reviewPhoto: '/images/placeholder/review-photo-{n}.jpg',
};

// AI 생성 이미지 (유지)
const GENERATED_IMAGES = {
  heroBackground: '/images/generated/hero-bg.jpg',
  sectionDecoration: '/images/generated/decoration-{n}.jpg',
};
```

### 콘텐츠 플레이스홀더
```typescript
// 임시 후기 데이터
const PLACEHOLDER_REVIEWS = [
  {
    name: '김*연',
    age: '30대',
    content: '[실제 후기로 교체 필요]',
    image: '/images/placeholder/review-photo-1.jpg',
  },
];

// 임시 의료진 데이터
const PLACEHOLDER_DOCTORS = [
  {
    name: '홍길동 원장',
    title: '성형외과 전문의',
    career: ['[경력 정보 교체 필요]'],
    image: '/images/placeholder/doctor-profile.jpg',
  },
];
```

## 폼 배치 전략

### 폼 노출 위치 (3곳 권장)
1. **히어로 섹션** - 간단한 CTA 버튼 또는 미니 폼
2. **페이지 중간** - 후기 섹션 직후
3. **페이지 하단** - FAQ 직후, 최종 CTA 전

### 모바일 고정 CTA
```tsx
// 모바일에서 하단 고정 버튼
<div className="fixed bottom-0 left-0 right-0 p-4 bg-white shadow-lg md:hidden">
  <Button className="w-full">무료 상담 신청</Button>
</div>
```

## 시술별 레퍼런스 연계

시술이 결정되면 `procedure-references` 스킬에서 다음 파일 참조:
- `overview.md` - 시술 개요, 원리
- `target-audience.md` - 타겟 고객 분석
- `pain-points.md` - 고객 고민/니즈
- `benefits.md` - 혜택/장점 표현
- `copy-examples.md` - 카피라이팅 예시
- `section-ideas.md` - 섹션 구성 아이디어
- `faq-examples.md` - FAQ 예시
- `cta-examples.md` - CTA 문구 예시

## 디자인 시스템 연계

`design-system` 스킬에서 다음 파일 참조:
- `sections/hero-designs.md` - 히어로 디자인 패턴
- `sections/form-section-designs.md` - 폼 섹션 디자인
- `components/buttons/cta-button-styles.md` - CTA 버튼 스타일
- `templates/` - 완성형 템플릿

## 참조 문서

- 레이아웃 옵션: [layouts.md](references/layouts.md)
- 컴포넌트 목록: [components.md](references/components.md)
- 카피 템플릿: [copy-templates.md](references/copy-templates.md)
