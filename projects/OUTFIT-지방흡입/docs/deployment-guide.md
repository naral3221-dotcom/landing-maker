# OUT FIT 랜딩페이지 배포 가이드

## 프로젝트 완료 요약

**프로젝트명**: OUT FIT 지방추출 랜딩페이지
**완료일**: 2026-01-11
**상태**: 개발 완료, 배포 준비 완료

---

## 1. 프로젝트 구조

```
OUTFIT-지방흡입/
├── docs/
│   ├── project-brief.md        # 기획서
│   ├── page-structure.md       # 페이지 구조
│   ├── design-system.md        # 디자인 시스템
│   ├── content-checklist.md    # 콘텐츠 체크리스트
│   ├── qa-report.md            # QA 보고서
│   └── deployment-guide.md     # 배포 가이드 (이 파일)
├── src/
│   ├── app/
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   └── api/submit/route.ts
│   ├── components/
│   │   ├── HeroSection.tsx
│   │   ├── PainPointsSection.tsx
│   │   ├── WhySection.tsx
│   │   ├── SolutionSection.tsx
│   │   ├── TransformationSection.tsx
│   │   ├── ProcessSection.tsx
│   │   ├── TestimonialsSection.tsx
│   │   ├── LeadFormSection.tsx
│   │   ├── FAQSection.tsx
│   │   └── FloatingCTA.tsx
│   └── lib/
│       └── schema.ts
├── public/
│   └── images/
│       ├── placeholder/        # 교체 필요
│       └── generated/          # AI 생성 (선택)
├── package.json
├── tailwind.config.ts
├── tsconfig.json
├── next.config.js
├── postcss.config.js
├── .eslintrc.json
└── .env.example
```

---

## 2. 로컬 실행 방법

```bash
# 1. 프로젝트 폴더로 이동
cd "c:/Lacal_workspace/새 폴더/landing maker/projects/OUTFIT-지방흡입"

# 2. 의존성 설치 (이미 완료됨)
npm install

# 3. 개발 서버 실행
npm run dev

# 4. 브라우저에서 확인
# http://localhost:3000
```

---

## 3. 배포 전 체크리스트

### 필수 항목

#### A. 환경변수 설정
`.env.local` 파일 생성 후 설정:

```env
# DB 연동 타입 선택
DB_TYPE=google-sheets  # 또는 custom-server, webhook

# 옵션 1: Google Sheets
GOOGLE_SERVICE_ACCOUNT_EMAIL=your-service-account@project.iam.gserviceaccount.com
GOOGLE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n"
GOOGLE_SHEET_ID=your-spreadsheet-id

# 옵션 2: 자체 서버
CUSTOM_API_ENDPOINT=https://your-server.com/api/leads
CUSTOM_API_KEY=your-api-key

# 옵션 3: Webhook (Zapier 등)
WEBHOOK_URL=https://hooks.zapier.com/hooks/catch/...
```

#### B. 이미지 파일 교체
`public/images/placeholder/` 폴더의 파일을 실제 이미지로 교체:

| 파일명 | 용도 | 권장 크기 |
|--------|------|-----------|
| ba-1.jpg | Before/After 1 | 600x800px |
| ba-2.jpg | Before/After 2 | 600x800px |
| ba-3.jpg | Before/After 3 | 600x800px |
| testimonial-1.jpg | 후기 1 | 400x400px |
| testimonial-2.jpg | 후기 2 | 400x400px |
| testimonial-3.jpg | 후기 3 | 400x400px |

### 선택 항목

- [ ] 로고 이미지 추가 (`public/images/logo.png`)
- [ ] 파비콘 설정 (`public/favicon.ico`)
- [ ] GA/GTM 추적 코드 추가

---

## 4. Vercel 배포

### 방법 1: Vercel CLI

```bash
# Vercel CLI 설치
npm i -g vercel

# 로그인
vercel login

# 배포
vercel

# 프로덕션 배포
vercel --prod
```

### 방법 2: GitHub 연동

1. GitHub에 프로젝트 업로드
2. [vercel.com](https://vercel.com) 접속
3. "Import Project" → GitHub 저장소 선택
4. 환경변수 설정
5. Deploy

### 환경변수 설정 (Vercel)
Vercel 대시보드 > Settings > Environment Variables에서 설정

---

## 5. 도메인 연결

### Vercel 커스텀 도메인

1. Vercel 대시보드 > Domains
2. 도메인 추가
3. DNS 레코드 설정:
   - A 레코드: `76.76.19.19`
   - CNAME: `cname.vercel-dns.com`

### SSL 인증서
- Vercel은 자동으로 Let's Encrypt SSL 적용

---

## 6. DB 연동 설정 상세

### Google Sheets 연동

1. Google Cloud Console에서 프로젝트 생성
2. Google Sheets API 활성화
3. 서비스 계정 생성 및 키 다운로드
4. 스프레드시트에 서비스 계정 이메일 공유

### 자체 서버 연동

API 엔드포인트가 다음 형식을 지원해야 함:

```javascript
// POST /api/leads
{
  "name": "홍길동",
  "phone": "010-1234-5678",
  "area": "abdomen",
  "timestamp": "2026-01-11T10:00:00.000Z"
}
```

### Webhook 연동 (Zapier)

1. Zapier에서 "Webhooks by Zapier" 트리거 생성
2. Webhook URL 복사
3. `.env.local`에 설정

---

## 7. 운영 가이드

### 리드 데이터 확인

- **Google Sheets**: 스프레드시트에서 직접 확인
- **자체 서버**: 관리자 대시보드 또는 DB 직접 접근
- **Webhook**: 연결된 서비스 (Zapier → 스프레드시트/이메일 등)

### 콘텐츠 수정

1. `src/components/` 폴더의 해당 컴포넌트 수정
2. `npm run build`로 빌드 확인
3. 재배포

### 가격/프로모션 변경

`src/components/HeroSection.tsx`에서 수정:
```tsx
<span className="...">15.9만원</span>
```

---

## 8. 문제 해결

### 빌드 실패

```bash
# 캐시 삭제 후 재빌드
rm -rf .next node_modules
npm install
npm run build
```

### 환경변수 인식 안됨

- 파일명이 `.env.local`인지 확인
- 서버 재시작 필요 (`npm run dev` 재실행)
- Vercel의 경우 재배포 필요

### 폼 제출 실패

1. 브라우저 개발자 도구 > Network 탭 확인
2. `/api/submit` 응답 확인
3. 환경변수 설정 확인

---

## 9. 연락처

기술 지원이 필요한 경우:
- 이 프로젝트는 Claude Code 에이전트로 생성되었습니다
- 추가 수정이나 기능 추가가 필요하면 요청해주세요

---

## 완료!

OUT FIT 지방추출 랜딩페이지가 성공적으로 완료되었습니다.

**다음 단계**:
1. 환경변수 설정
2. 실제 이미지 교체
3. Vercel 배포
4. 도메인 연결
5. 운영 시작

