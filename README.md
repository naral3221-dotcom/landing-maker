# Landing Maker

성형외과/의료 전문 DB 수집 랜딩페이지 생성 에이전트 시스템

## 프로젝트 구조

```
landing-maker/
├── Lead maker Landing/    # 레퍼런스 및 에이전트 (읽기 전용)
│   └── .claude/
│       └── skills/
│           └── procedure-references/
│               └── references/     # 시술별 레퍼런스
├── projects/              # 생성된 랜딩페이지 프로젝트들
│   ├── OUTFIT-지방흡입/   # 지방흡입 랜딩페이지
│   └── 다이어트-랜딩/     # 다이어트 랜딩페이지
└── .claude/               # Claude 설정
```

## 생성된 프로젝트

### 1. OUT FIT 지방흡입 랜딩페이지
- **경로**: `projects/OUTFIT-지방흡입/`
- **상품**: OUT FIT (1보틀 15.9만원)
- **톤앤매너**: 트렌디/세련된 (다크 테마)

### 2. 개념원리 다이어트 랜딩페이지
- **경로**: `projects/다이어트-랜딩/`
- **브랜드**: 밸런스랩
- **톤앤매너**: 전문적/의료적 (밝은 테마)

## 실행 방법

```bash
# 각 프로젝트 폴더로 이동
cd projects/OUTFIT-지방흡입
# 또는
cd projects/다이어트-랜딩

# 의존성 설치
npm install

# 개발 서버 실행
npm run dev

# 빌드
npm run build
```

## 기술 스택

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animation**: Framer Motion
- **Form**: React Hook Form + Zod
- **Image Generation**: Gemini API

## 환경 변수

각 프로젝트의 `.env.example`을 `.env.local`로 복사 후 설정:

```env
# DB 연동 (google-sheets, custom-server, webhook)
DB_TYPE=console

# Gemini API (이미지 생성용)
GEMINI_API_KEY=your-api-key
```

## 라이선스

Private
