---
name: design-system
description: 성형외과 랜딩페이지 디자인 시스템입니다. 색상, 타이포그래피, 컴포넌트, 레이아웃, 애니메이션 등 시각적 요소를 체계적으로 관리합니다.
---

# Design System Skill

성형외과 DB 수집 랜딩페이지를 위한 종합 디자인 시스템입니다.

## 디자인 원칙

### 1. 신뢰감 (Trust)
- 깔끔하고 정돈된 레이아웃
- 의료적 전문성을 느낄 수 있는 색상
- 명확한 정보 계층 구조

### 2. 고급스러움 (Premium)
- 절제된 색상 사용
- 여백의 미 활용
- 세련된 타이포그래피

### 3. 접근성 (Accessibility)
- 충분한 색상 대비
- 읽기 쉬운 폰트 크기
- 터치 친화적인 버튼 크기

### 4. 전환 최적화 (Conversion)
- 명확한 CTA 강조
- 스크롤 유도 디자인
- 폼 필드 최적화

## 레퍼런스 구조

```
references/
├── foundations/            # 디자인 기초
│   ├── design-principles.md
│   ├── brand-personality.md
│   └── visual-hierarchy.md
│
├── colors/                 # 색상 시스템
│   ├── color-theory.md
│   ├── palette-luxury.md
│   ├── palette-modern.md
│   ├── palette-warm.md
│   ├── palette-clinical.md
│   ├── color-combinations.md
│   ├── gradient-presets.md
│   └── color-accessibility.md
│
├── typography/             # 타이포그래피
│   ├── font-pairings.md
│   ├── korean-fonts.md
│   ├── type-scale.md
│   ├── line-height-spacing.md
│   ├── responsive-typography.md
│   └── text-styles.md
│
├── spacing/                # 간격 시스템
│   ├── spacing-scale.md
│   ├── section-spacing.md
│   ├── component-spacing.md
│   └── responsive-spacing.md
│
├── components/             # 컴포넌트 스타일
│   ├── buttons/
│   ├── forms/
│   ├── cards/
│   ├── navigation/
│   └── misc/
│
├── sections/               # 섹션 디자인
│   ├── hero-designs.md
│   ├── problem-designs.md
│   ├── solution-designs.md
│   ├── benefit-designs.md
│   ├── trust-designs.md
│   ├── gallery-designs.md
│   ├── form-section-designs.md
│   ├── faq-designs.md
│   └── cta-section-designs.md
│
├── layouts/                # 레이아웃 시스템
│   ├── grid-system.md
│   ├── container-widths.md
│   ├── responsive-breakpoints.md
│   ├── mobile-layouts.md
│   └── full-page-layouts.md
│
├── effects/                # 효과 & 애니메이션
│   ├── shadows.md
│   ├── borders-radius.md
│   ├── hover-effects.md
│   ├── scroll-animations.md
│   ├── micro-interactions.md
│   ├── loading-states.md
│   └── transition-presets.md
│
├── patterns/               # 디자인 패턴
│   ├── visual-patterns.md
│   ├── overlay-patterns.md
│   ├── decoration-elements.md
│   └── background-treatments.md
│
└── templates/              # 완성형 템플릿
    ├── luxury-template.md
    ├── modern-template.md
    ├── warm-template.md
    └── clinical-template.md
```

## 사용 방법

### 1. 스타일 가이드 결정
1. 병원 브랜드 성격 파악 → `foundations/brand-personality.md`
2. 색상 팔레트 선택 → `colors/` 폴더
3. 폰트 페어링 선택 → `typography/font-pairings.md`

### 2. 섹션별 디자인
1. 섹션 타입 확인
2. 해당 섹션 디자인 레퍼런스 참조 → `sections/`
3. 컴포넌트 스타일 적용 → `components/`

### 3. 반응형 적용
1. 브레이크포인트 확인 → `layouts/responsive-breakpoints.md`
2. 모바일 레이아웃 적용 → `layouts/mobile-layouts.md`
3. 반응형 타이포그래피 → `typography/responsive-typography.md`

### 4. 인터랙션 추가
1. 호버 효과 → `effects/hover-effects.md`
2. 스크롤 애니메이션 → `effects/scroll-animations.md`
3. 마이크로 인터랙션 → `effects/micro-interactions.md`

## 빠른 참조

### 추천 색상 팔레트
- **럭셔리**: 화이트 + 골드 + 차콜 → `colors/palette-luxury.md`
- **모던**: 화이트 + 네이비 + 실버 → `colors/palette-modern.md`
- **따뜻함**: 아이보리 + 로즈골드 → `colors/palette-warm.md`
- **클리니컬**: 화이트 + 민트 + 그레이 → `colors/palette-clinical.md`

### 추천 폰트 페어링
- **프리미엄**: Pretendard + Noto Serif KR
- **모던**: Pretendard + Inter
- **클래식**: Noto Sans KR + Noto Serif KR
- **트렌디**: SUIT + Poppins

### 핵심 간격
- 섹션 간격: 80px (데스크탑) / 60px (모바일)
- 컴포넌트 간격: 24px / 32px
- 텍스트 간격: 16px / 24px
