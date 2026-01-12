---
name: pipeline
description: 성형외과 DB 수집 랜딩페이지 제작 파이프라인 가이드입니다. 전체 워크플로우와 각 단계별 에이전트 역할을 안내합니다.
---

# Landing Page Pipeline Skill

성형외과 DB 수집 랜딩페이지 제작을 위한 9단계 파이프라인 가이드입니다.

## 파이프라인 개요

```
┌─────────────────────────────────────────────────────────────────────────┐
│                        LANDING PAGE PIPELINE                            │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                         │
│  [STEP 1] 시술 선택                                                      │
│     └─ 사용자: "지방흡입 랜딩페이지 만들어줘"                              │
│                    ↓                                                    │
│  [STEP 2] 기획 단계 (project-planner 에이전트)                           │
│     ├─ 시술 상세 정보 질문                                               │
│     ├─ 수집된 정보로 기획서 작성                                          │
│     └─ 사용자 확인                                                       │
│                    ↓                                                    │
│  [STEP 3] 구조 설계 (landing-architect 에이전트)                         │
│     ├─ 시술 레퍼런스 로드                                                │
│     ├─ 섹션 구성 옵션 제안                                               │
│     └─ 최종 구조 확정                                                    │
│                    ↓                                                    │
│  [STEP 4] 콘텐츠 준비                                                    │
│     ├─ 사용자 제공 필요 목록 전달                                         │
│     └─ 임시 파일로 placeholder 생성                                      │
│                    ↓                                                    │
│  [STEP 5] 디자인 (design-system 에이전트)                                │
│     ├─ 색상/타이포그래피 제안                                             │
│     └─ 사용자 확인                                                       │
│                    ↓                                                    │
│  [STEP 6] 이미지 생성 (image-generator 에이전트)                         │
│     ├─ Gemini API로 장식용 이미지 생성                                   │
│     └─ 배경, 아이콘, 일러스트 등                                          │
│                    ↓                                                    │
│  [STEP 7] 개발 (form-builder + 코드 작성)                                │
│     ├─ Next.js 프로젝트 생성                                             │
│     ├─ 컴포넌트 구현                                                     │
│     └─ DB 연동 (Google Sheets / 자체 서버)                               │
│                    ↓                                                    │
│  [STEP 8] QA (qa-validator 에이전트)                                     │
│     ├─ 기능 테스트                                                       │
│     ├─ 반응형 확인                                                       │
│     └─ 사용자 제공 파일 교체 안내                                         │
│                    ↓                                                    │
│  [STEP 9] 완료                                                          │
│     └─ 최종 체크리스트 + 배포 가이드                                      │
│                                                                         │
└─────────────────────────────────────────────────────────────────────────┘
```

## 단계별 상세

### STEP 1: 시술 선택
**담당**: 사용자 입력

사용자가 원하는 시술을 지정합니다.

**지원 시술**:
- 지방흡입 (liposuction)
- 실리프팅 (thread-lifting)
- 다이어트 프로그램 (diet-program)
- 지방추출주사 (fat-extraction)

**예시 입력**:
- "복부 지방흡입 랜딩페이지 만들어줘"
- "실리프팅 상담 예약 페이지 제작해줘"

---

### STEP 2: 기획 단계
**담당**: `project-planner` 에이전트

시술이 정해지면 상세 정보를 수집하고 기획서를 작성합니다.

**수집 정보**:
1. 시술 상세 (부위, 방식)
2. 타겟 고객 (연령대, 성별, 주요 고민)
3. 병원/의료진 강점
4. 프로모션/혜택
5. 원하는 톤앤매너

**출력물**:
- `project-brief.md` (기획서)

---

### STEP 3: 구조 설계
**담당**: `landing-architect` 에이전트

기획서를 바탕으로 랜딩페이지 구조를 설계합니다.

**참조 스킬**:
- `procedure-references` - 시술별 레퍼런스
- `landing-template` - 섹션 구조 템플릿

**작업 내용**:
1. 시술 레퍼런스 로드
2. 섹션 구성 옵션 3-5개 제안
3. 사용자 선택 및 커스터마이징
4. 최종 구조 확정

**출력물**:
- 섹션 구성 제안서
- 최종 구조 문서

---

### STEP 4: 콘텐츠 준비
**담당**: 사용자 + 시스템

사용자 제공이 필요한 콘텐츠를 정리하고, 임시 파일로 대체합니다.

**사용자 제공 필요**:
- [ ] Before/After 사진 (최소 3세트)
- [ ] 의료진 프로필 사진
- [ ] 병원 사진 (외관/내부)
- [ ] 실제 환자 후기 (사진+텍스트)
- [ ] 병원 로고

**시스템 생성**:
- 플레이스홀더 이미지
- 임시 텍스트 콘텐츠

---

### STEP 5: 디자인
**담당**: `design-system` 에이전트

시각적 디자인을 설계합니다.

**참조 스킬**:
- `design-system` - 색상, 타이포, 컴포넌트 스타일

**작업 내용**:
1. 브랜드 성격 결정
2. 색상 팔레트 선택
3. 타이포그래피 설정
4. 컴포넌트 스타일 정의

**출력물**:
- tailwind.config.js
- globals.css
- 디자인 가이드

---

### STEP 6: 이미지 생성
**담당**: `image-generator` 에이전트

AI로 장식용 이미지를 생성합니다.

**참조 스킬**:
- `image-generation` - Gemini API 연동

**생성 가능**:
- 히어로 배경 이미지
- 섹션 장식 이미지
- 아이콘/일러스트

**생성 불가 (사용자 제공)**:
- Before/After 실제 사진
- 환자 후기 사진
- 의료진/병원 사진

---

### STEP 7: 개발
**담당**: `form-builder` 에이전트 + 코드 작성

Next.js 프로젝트를 생성하고 구현합니다.

**참조 스킬**:
- `form-collection` - 폼 구현 가이드

**작업 내용**:
1. Next.js 프로젝트 생성
2. 섹션 컴포넌트 구현
3. 폼 컴포넌트 구현
4. API Route 구현
5. DB 연동 설정

**DB 연동 옵션**:
- Google Sheets API
- 자체 서버 API
- Webhook (Zapier, Make)

---

### STEP 8: QA
**담당**: `qa-validator` 에이전트

완성된 랜딩페이지를 검증합니다.

**검증 항목**:
1. 폼 기능 테스트
2. 반응형 레이아웃
3. 브라우저 호환성
4. 성능 (Lighthouse)
5. SEO 기본 요소
6. 접근성

**사용자 파일 체크**:
- 임시 파일 → 실제 파일 교체 현황
- 교체 필요 항목 안내

---

### STEP 9: 완료
**담당**: 시스템

최종 산출물을 정리하고 배포 가이드를 제공합니다.

**최종 체크리스트**:
- [ ] 모든 임시 파일 교체 완료
- [ ] 환경 변수 설정 완료
- [ ] 빌드 테스트 통과
- [ ] 도메인/SSL 준비

**배포 옵션**:
- Vercel (권장)
- Netlify
- 자체 서버

---

## 에이전트 목록

| 에이전트 | 역할 | 단계 |
|---------|------|------|
| project-planner | 기획 | STEP 2 |
| landing-architect | 구조 설계 | STEP 3 |
| design-system | 디자인 | STEP 5 |
| image-generator | 이미지 생성 | STEP 6 |
| form-builder | 폼 개발 | STEP 7 |
| qa-validator | QA | STEP 8 |

## 스킬 목록

| 스킬 | 용도 |
|-----|------|
| procedure-references | 시술별 레퍼런스 데이터 |
| landing-template | 랜딩페이지 구조 템플릿 |
| design-system | 디자인 시스템 레퍼런스 |
| form-collection | 폼 구현 가이드 |
| image-generation | AI 이미지 생성 가이드 |
| conversion-optimization | 전환율 최적화 팁 |
| pipeline | 파이프라인 가이드 (현재 문서) |

## 빠른 시작

```
사용자: "복부 지방흡입 랜딩페이지 만들어줘"

→ project-planner 에이전트 자동 호출
→ 기획 질문 시작
→ 파이프라인 진행
```

## 환경 변수

```env
# 이미지 생성 (Gemini)
GEMINI_API_KEY=your-gemini-api-key

# DB 연동 - 옵션 선택
DB_TYPE=google-sheets  # or custom-server, webhook

# Google Sheets
GOOGLE_SERVICE_ACCOUNT_EMAIL=...
GOOGLE_PRIVATE_KEY=...
GOOGLE_SHEET_ID=...

# 자체 서버
CUSTOM_API_ENDPOINT=https://your-server.com/api/leads
CUSTOM_API_KEY=your-api-key

# Webhook
WEBHOOK_URL=https://hooks.zapier.com/...
```
