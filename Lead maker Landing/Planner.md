# Landing Maker - 성형외과 DB 수집 랜딩페이지 에이전트 시스템 v2

## 개요
성형외과 시술별 DB 수집 랜딩페이지를 전문적으로 제작하는 Claude Code 에이전트 시스템입니다.

### 핵심 특징
- **시술 특화**: 지방흡입, 실리프팅, 다이어트, 지방추출주사 등 성형외과 시술 전문
- **파이프라인 기반**: 10단계 체계적 워크플로우
- **풍부한 레퍼런스**: 시술별 카피, 섹션 아이디어, 디자인 패턴 제공
- **다중 DB 연동**: Google Sheets, 자체 서버, Webhook 지원
- **AI 이미지 생성**: Gemini API로 장식용 이미지 자동 생성
- **프로젝트 분리**: 템플릿 폴더와 작업 폴더 분리로 안전한 작업

---

## 중요: 폴더 구조 및 보호 규칙

### 전체 폴더 구조
```
C:\Lacal_workspace\새 폴더\landing maker\
│
├── Lead maker Landing/              # 템플릿/레퍼런스 (읽기 전용)
│   ├── .claude/
│   │   ├── agents/                  # 7개 에이전트 정의
│   │   └── skills/                  # 7개 스킬 + 70개+ 레퍼런스
│   ├── CLAUDE.md
│   └── Planner.md                   # 이 파일
│
└── projects/                        # 실제 프로젝트 작업 공간
    ├── 강남성형외과-복부지방흡입/
    │   ├── docs/
    │   │   └── project-brief.md
    │   ├── src/
    │   │   ├── app/
    │   │   ├── components/
    │   │   └── lib/
    │   └── public/
    │       └── images/
    │           ├── placeholder/     # 임시 이미지
    │           └── generated/       # AI 생성 이미지
    │
    ├── 청담클리닉-실리프팅/
    └── ...
```

### 폴더 보호 규칙

| 폴더 | 상태 | 설명 |
|------|------|------|
| `Lead maker Landing/` | 읽기 전용 | 템플릿/레퍼런스 - 절대 수정 금지 |
| `projects/[프로젝트명]/` | 쓰기 가능 | 실제 작업 공간 |

---

## 파이프라인 (10단계 워크플로우)

```
[STEP 0] 프로젝트 초기화 - projects/ 폴더에 작업 공간 생성
    ↓
[STEP 1] 시술 선택
    ↓
[STEP 2] 기획 (project-planner) - 시술 상세 정보 수집, 기획서 작성
    ↓
[STEP 3] 구조 설계 (landing-architect) - 섹션 구성 제안, 사용자 확정
    ↓
[STEP 4] 콘텐츠 준비 - 사용자 제공 파일 목록, 플레이스홀더 생성
    ↓
[STEP 5] 디자인 (design-system) - 색상, 타이포, 컴포넌트 스타일
    ↓
[STEP 6] 이미지 생성 (image-generator) - Gemini API 장식 이미지
    ↓
[STEP 7] 개발 (form-builder) - Next.js 구현, DB 연동
    ↓
[STEP 8] QA (qa-validator) - 기능 테스트, 파일 교체 안내
    ↓
[STEP 9] 완료 - 배포 가이드
```

---

## Lead maker Landing 폴더 구조 (읽기 전용)

```
Lead maker Landing/
├── .claude/
│   ├── agents/                              # 서브에이전트 (7개)
│   │   ├── landing-orchestrator.md          # 파이프라인 총괄 ⭐ 자동호출
│   │   ├── project-planner.md               # 기획 에이전트
│   │   ├── landing-architect.md             # 구조 설계
│   │   ├── form-builder.md                  # 폼 개발 (다중 백엔드)
│   │   ├── design-system.md                 # 디자인
│   │   ├── image-generator.md               # AI 이미지 생성
│   │   └── qa-validator.md                  # QA 검증
│   │
│   └── skills/                              # 스킬 (7개)
│       ├── procedure-references/            # 시술별 레퍼런스 ⭐ 핵심
│       │   ├── SKILL.md
│       │   └── references/
│       │       ├── thread-lifting/          # 실리프팅 (10개 파일)
│       │       ├── liposuction/             # 지방흡입 (10개 파일)
│       │       ├── fat-extraction/          # 지방추출주사 (10개 파일)
│       │       ├── diet-program/            # 다이어트 (10개 파일)
│       │       └── common/                  # 공통 레퍼런스
│       │
│       ├── design-system/                   # 디자인 시스템 ⭐ 고도화
│       │   ├── SKILL.md
│       │   └── references/
│       │       ├── foundations/             # 디자인 기초
│       │       ├── colors/                  # 색상 팔레트
│       │       ├── typography/              # 타이포그래피
│       │       ├── components/              # 컴포넌트 스타일
│       │       ├── sections/                # 섹션 디자인
│       │       └── templates/               # 완성형 템플릿
│       │
│       ├── landing-template/                # 랜딩 템플릿
│       ├── form-collection/                 # 폼 + 다중 백엔드
│       ├── image-generation/                # AI 이미지 생성
│       ├── conversion-optimization/         # 전환율 최적화
│       └── pipeline/                        # 파이프라인 가이드
│
├── CLAUDE.md
└── Planner.md                               # 이 파일
```

---

## 지원 시술

| 시술 | 폴더명 | 레퍼런스 파일 |
|------|--------|--------------|
| 실리프팅 | thread-lifting | 10개 |
| 지방흡입 | liposuction | 10개 |
| 지방추출주사 | fat-extraction | 10개 |
| 의료 다이어트 | diet-program | 10개 |

### 시술별 레퍼런스 구성
```
[시술명]/
├── overview.md          # 시술 개요, 원리
├── target-audience.md   # 타겟 고객 분석
├── pain-points.md       # 고객 고민/니즈 (100개+)
├── benefits.md          # 혜택/장점 표현 (50개+)
├── copy-examples.md     # 카피라이팅 예시 (100개+)
├── section-ideas.md     # 섹션 구성 아이디어 (15가지+)
├── faq-examples.md      # FAQ 예시 (50개+)
├── cta-examples.md      # CTA 문구 예시 (30개+)
├── competitor-analysis.md  # 경쟁 분석
└── keyword-bank.md      # 키워드 뱅크
```

---

## 서브에이전트 안내

### landing-orchestrator ⭐ 파이프라인 총괄
- **역할**: 10단계 파이프라인 총괄, 프로젝트 폴더 생성, 각 에이전트 순차 호출
- **모델**: Opus
- **사용 시점**: 랜딩페이지 제작 요청 시 **자동 호출**
- **호출 방식**: CLAUDE.md에 의해 자동 트리거
- **특이사항**: STEP 0에서 `projects/` 폴더에 작업 공간 생성

### project-planner
- **역할**: 기획 - 시술 상세 정보 수집, 기획서 작성
- **모델**: Opus
- **사용 시점**: STEP 2에서 orchestrator가 호출
- **필수 레퍼런스**: `[시술]/overview.md`, `[시술]/target-audience.md`, `[시술]/pain-points.md`

### landing-architect
- **역할**: 구조 설계 - 섹션 구성 제안, 레퍼런스 활용
- **모델**: Opus
- **스킬**: procedure-references, design-system, landing-template, conversion-optimization
- **필수 레퍼런스**: `[시술]/section-ideas.md`, `[시술]/copy-examples.md`, `design-system/foundations/design-principles.md`

### form-builder
- **역할**: 폼 개발 - React Hook Form + Zod, 다중 백엔드 연동
- **모델**: Sonnet
- **스킬**: form-collection, design-system
- **필수 레퍼런스**: `form-collection/SKILL.md`, `design-system/sections/form-section-designs.md`

### design-system
- **역할**: 디자인 - 색상, 타이포, 컴포넌트 스타일
- **모델**: Sonnet
- **스킬**: design-system
- **필수 레퍼런스**: `foundations/brand-personality.md`, `colors/color-combinations.md`, `typography/font-pairings.md`

### image-generator
- **역할**: AI 이미지 생성 - Gemini API로 장식 이미지
- **모델**: Sonnet
- **스킬**: image-generation, design-system
- **필수 레퍼런스**: `image-generation/gemini-api.md`, `design-system/foundations/brand-personality.md`

### qa-validator
- **역할**: QA - 기능 테스트, 사용자 파일 교체 확인
- **모델**: Haiku
- **스킬**: procedure-references, conversion-optimization
- **필수 레퍼런스**: `common/trust-elements.md`, `conversion-optimization/best-practices.md`

---

## 기술 스택

| 구분 | 기술 |
|------|------|
| 프레임워크 | Next.js 14+ (App Router) |
| 스타일링 | Tailwind CSS |
| 폼 관리 | React Hook Form + Zod |
| DB 연동 | Google Sheets / 자체 서버 / Webhook |
| 이미지 생성 | Gemini API |
| 배포 | Vercel |

---

## 사용 방법

### 1. 랜딩페이지 제작 요청

```
"복부 지방흡입 랜딩페이지 만들어줘"
```

또는 더 상세하게:

```
"30대 여성을 타겟으로 한 복부 지방흡입 랜딩페이지를 만들어줘.
병원명은 OO성형외과고, 15년 경력 전문의가 강점이야.
이번 달 30% 할인 이벤트도 진행 중이야."
```

### 2. 파이프라인 자동 진행

시스템이 자동으로 `project-planner` 에이전트를 호출하고, 필요한 정보를 질문합니다.

### 3. 사용자 제공 파일 준비

제작 과정에서 다음 파일을 요청받습니다:
- Before/After 사진 (최소 3세트)
- 의료진 프로필 사진
- 병원 사진
- 실제 환자 후기

---

## 환경 변수 설정

```env
# .env.local

# 이미지 생성 (Gemini API)
GEMINI_API_KEY=your-gemini-api-key

# DB 연동 타입 선택
DB_TYPE=google-sheets  # or custom-server, webhook

# 옵션 1: Google Sheets
GOOGLE_SERVICE_ACCOUNT_EMAIL=your-service-account@project.iam.gserviceaccount.com
GOOGLE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n"
GOOGLE_SHEET_ID=your-spreadsheet-id

# 옵션 2: 자체 서버
CUSTOM_API_ENDPOINT=https://your-server.com/api/leads
CUSTOM_API_KEY=your-api-key

# 옵션 3: Webhook
WEBHOOK_URL=https://hooks.zapier.com/hooks/catch/...
```

---

## 체크리스트

### 프로젝트 시작 전
- [ ] DB 연동 방식 결정 (Google Sheets / 자체 서버 / Webhook)
- [ ] 해당 연동 방식의 환경 변수 준비
- [ ] (선택) Gemini API 키 발급

### 제작 중 사용자 제공 필요
- [ ] Before/After 사진 (최소 3세트)
- [ ] 의료진 프로필 사진
- [ ] 병원 외관/내부 사진
- [ ] 실제 환자 후기 (사진+텍스트)
- [ ] 병원 로고

### 개발 완료 후
- [ ] 모든 임시 파일 → 실제 파일 교체
- [ ] 폼 제출 테스트
- [ ] DB 데이터 저장 확인
- [ ] 반응형 레이아웃 확인
- [ ] Lighthouse 점수 확인

---

## 레퍼런스 활용 예시

### 카피 작성 시
```
procedure-references/thread-lifting/copy-examples.md 참조
→ 50개+ 헤드라인 예시 중 선택/변형
```

### 섹션 구성 시
```
procedure-references/thread-lifting/section-ideas.md 참조
→ 15가지+ 구성 옵션 중 선택
```

### 디자인 결정 시
```
design-system/colors/palette-luxury.md 참조
→ 10가지 럭셔리 팔레트 중 선택
```

---

## 참고 문서

- [Claude Code Skills 공식 문서](https://code.claude.com/docs/en/skills)
- [Claude Code Sub-agents 공식 문서](https://code.claude.com/docs/en/sub-agents)
- [Next.js 공식 문서](https://nextjs.org/docs)
- [Tailwind CSS 공식 문서](https://tailwindcss.com/docs)
- [Google Sheets API](https://developers.google.com/sheets/api)
- [Gemini API](https://ai.google.dev/docs)
