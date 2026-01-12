# 성형외과 DB 수집 랜딩페이지 제작 시스템

이 프로젝트는 성형외과 시술별 DB 수집 랜딩페이지를 전문적으로 제작하는 에이전트 시스템입니다.

---

## 중요: 폴더 보호 규칙

### 절대 수정 금지 폴더 (읽기 전용)
```
C:\Lacal_workspace\새 폴더\landing maker\Lead maker Landing\
```
이 폴더는 **템플릿/레퍼런스 전용**입니다.
- 모든 에이전트와 스킬 정의 파일이 위치
- 70개+ 레퍼런스 파일 보관
- **절대 수정하지 마세요**

### 프로젝트 작업 폴더 (실제 작업 공간)
```
C:\Lacal_workspace\새 폴더\landing maker\projects\[프로젝트명]\
```
- 모든 랜딩페이지 제작 작업은 이 폴더에서 진행
- 프로젝트별로 별도 폴더 생성
- 예: `projects/강남성형외과-복부지방흡입/`

### 폴더 구조 다이어그램
```
C:\Lacal_workspace\새 폴더\landing maker\
├── Lead maker Landing/          # 템플릿/레퍼런스 (읽기 전용)
│   ├── .claude/
│   │   ├── agents/              # 7개 에이전트 정의
│   │   └── skills/              # 7개 스킬 + 70개+ 레퍼런스
│   ├── CLAUDE.md                # 이 파일
│   └── Planner.md
│
└── projects/                    # 실제 프로젝트 작업 공간
    ├── 강남성형외과-지방흡입/
    │   ├── docs/
    │   ├── src/
    │   └── public/
    ├── 청담클리닉-실리프팅/
    └── ...
```

---

## 자동 파이프라인 실행 규칙

### 랜딩페이지 제작 요청 감지

사용자가 다음과 같은 요청을 하면 **즉시 `landing-orchestrator` 에이전트를 호출**하세요:

**트리거 키워드**:
- "랜딩페이지 만들어"
- "랜딩페이지 제작"
- "상담 예약 페이지"
- "DB 수집 페이지"
- "[시술명] 페이지 만들어"

**시술 키워드**:
- 지방흡입, 복부지방, 허벅지지방, 팔뚝지방, 턱선지방
- 실리프팅, 실 리프팅, 쓰레드리프팅
- 다이어트, 삭센다, 위고비, 마운자로, 비만
- 지방추출, 지방분해

### 예시

```
사용자: "복부 지방흡입 랜딩페이지 만들어줘"
→ landing-orchestrator 에이전트 즉시 호출
→ 10단계 파이프라인 자동 시작
```

```
사용자: "실리프팅 상담 예약 페이지 제작해줘"
→ landing-orchestrator 에이전트 즉시 호출
→ 10단계 파이프라인 자동 시작
```

## 파이프라인 개요 (10단계)

```
STEP 0: 프로젝트 초기화 → projects/ 폴더에 작업 공간 생성
STEP 1: 시술 확인
STEP 2: 기획 (project-planner)
STEP 3: 구조 설계 (landing-architect)
STEP 4: 콘텐츠 준비
STEP 5: 디자인 (design-system)
STEP 6: 이미지 생성 (image-generator)
STEP 7: 개발 (form-builder + 코드 작성)
STEP 8: QA (qa-validator)
STEP 9: 완료
```

## 에이전트 목록

| 에이전트 | 역할 | 호출 시점 |
|---------|------|----------|
| landing-orchestrator | 파이프라인 총괄 | 랜딩페이지 제작 요청 시 |
| project-planner | 기획 | STEP 2 |
| landing-architect | 구조 설계 | STEP 3 |
| design-system | 디자인 | STEP 5 |
| image-generator | AI 이미지 생성 | STEP 6 |
| form-builder | 폼 개발 | STEP 7 |
| qa-validator | QA 검증 | STEP 8 |

## 지원 시술

1. **지방흡입** (liposuction) - 복부, 허벅지, 팔뚝, 턱선, 등/옆구리
2. **실리프팅** (thread-lifting) - 전체, 이마, 눈가, 팔자, 턱선
3. **의료 다이어트** (diet-program) - 삭센다, 위고비, 마운자로
4. **지방추출주사** (fat-extraction)

## 기술 스택

- Next.js 14+ (App Router)
- Tailwind CSS
- React Hook Form + Zod
- DB 연동: Google Sheets / 자체 서버 / Webhook
- 이미지 생성: Gemini API

## 레퍼런스 구조

```
.claude/skills/
├── procedure-references/    # 시술별 레퍼런스 (40개+ 파일)
├── design-system/           # 디자인 시스템 (15개+ 파일)
├── landing-template/        # 랜딩 템플릿
├── form-collection/         # 폼 구현 가이드
├── image-generation/        # AI 이미지 생성
├── conversion-optimization/ # 전환율 최적화
└── pipeline/                # 파이프라인 가이드
```

## 주의사항

1. **단계별 사용자 확인**: 각 단계 완료 후 다음 단계 진행 전 사용자 동의를 받습니다.
2. **스킵 가능**: 사용자가 원하면 특정 단계를 스킵할 수 있습니다.
3. **되돌아가기 가능**: 이전 단계로 돌아가서 수정할 수 있습니다.
4. **임시 파일**: 사용자 제공 파일(Before/After, 후기 등)은 플레이스홀더로 먼저 진행 후 나중에 교체 가능합니다.
