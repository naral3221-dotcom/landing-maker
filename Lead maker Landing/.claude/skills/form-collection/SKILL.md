---
name: form-collection
description: 성형외과 DB 수집 폼 구현 가이드입니다. 폼 필드 설계, 유효성 검증, 다중 백엔드(Google Sheets/자체 서버/Webhook) 연동 시 사용하세요.
---

# Form Collection Skill

성형외과 DB 수집 폼 구현을 위한 종합 가이드입니다.

## Quick Start

1. 필수 수집 데이터 정의
2. 폼 필드 구성 (React Hook Form + Zod)
3. 유효성 검증 로직 추가
4. Next.js API Route 생성
5. 백엔드 연동 (Google Sheets / 자체 서버 / Webhook)
6. 제출 완료 처리 (성공/실패 피드백)

## 성형외과 폼 필드 구성

### 기본 필드
```typescript
const formSchema = z.object({
  // 필수 필드
  name: z.string().min(2, "이름을 입력해주세요"),
  phone: z.string().regex(/^01[0-9]-?[0-9]{4}-?[0-9]{4}$/, "올바른 전화번호를 입력해주세요"),

  // 선택 필드
  procedure: z.string().optional(),  // 관심 시술
  preferredTime: z.string().optional(),  // 상담 희망 시간대
  message: z.string().optional(),  // 문의 내용

  // 동의 필드
  privacyAgreed: z.literal(true, {
    errorMap: () => ({ message: "개인정보 수집에 동의해주세요" })
  }),
  marketingAgreed: z.boolean().optional(),
});
```

### 시술별 선택 옵션 예시
```typescript
const PROCEDURE_OPTIONS = {
  liposuction: ['복부', '허벅지', '팔뚝', '턱선', '등/옆구리'],
  threadLifting: ['전체 리프팅', '이마', '눈가', '팔자', '턱선'],
  diet: ['삭센다', '위고비', '마운자로', '상담 후 결정'],
};
```

## 백엔드 연동 옵션 (3가지)

### 옵션 1: Google Sheets API (기본)
가장 간단한 연동 방식. 마케팅팀이 직접 스프레드시트에서 데이터 확인 가능.

```env
DB_TYPE=google-sheets
GOOGLE_SERVICE_ACCOUNT_EMAIL=your-service-account@project.iam.gserviceaccount.com
GOOGLE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n"
GOOGLE_SHEET_ID=your-spreadsheet-id
```

### 옵션 2: 자체 서버 API
기존 CRM이나 자체 시스템과 연동할 때 사용.

```env
DB_TYPE=custom-server
CUSTOM_API_ENDPOINT=https://your-server.com/api/leads
CUSTOM_API_KEY=your-api-key
```

### 옵션 3: Webhook (Zapier, Make 등)
노코드 자동화 도구와 연동할 때 사용.

```env
DB_TYPE=webhook
WEBHOOK_URL=https://hooks.zapier.com/hooks/catch/...
```

## API Route 구현

### 통합 API Route
```typescript
// app/api/submit/route.ts
import { NextResponse } from 'next/server';
import { formSchema } from '@/lib/schema';
import { submitToGoogleSheets } from '@/lib/google-sheets';
import { submitToCustomServer } from '@/lib/custom-server';
import { submitToWebhook } from '@/lib/webhook';

export async function POST(request: Request) {
  try {
    const data = await request.json();

    // Zod 검증
    const validatedData = formSchema.parse(data);

    // 타임스탬프 추가
    const enrichedData = {
      ...validatedData,
      submittedAt: new Date().toISOString(),
    };

    // DB_TYPE에 따라 분기
    const dbType = process.env.DB_TYPE || 'google-sheets';

    switch (dbType) {
      case 'google-sheets':
        await submitToGoogleSheets(enrichedData);
        break;
      case 'custom-server':
        await submitToCustomServer(enrichedData);
        break;
      case 'webhook':
        await submitToWebhook(enrichedData);
        break;
      default:
        throw new Error(`Unknown DB_TYPE: ${dbType}`);
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Submit error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to submit' },
      { status: 500 }
    );
  }
}
```

## 연동별 유틸 함수

### Google Sheets 연동
```typescript
// lib/google-sheets.ts
import { google } from 'googleapis';

export async function submitToGoogleSheets(data: FormData) {
  const auth = new google.auth.GoogleAuth({
    credentials: {
      client_email: process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL,
      private_key: process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, '\n'),
    },
    scopes: ['https://www.googleapis.com/auth/spreadsheets'],
  });

  const sheets = google.sheets({ version: 'v4', auth });

  await sheets.spreadsheets.values.append({
    spreadsheetId: process.env.GOOGLE_SHEET_ID,
    range: 'Sheet1!A:Z',
    valueInputOption: 'USER_ENTERED',
    requestBody: {
      values: [[
        data.submittedAt,
        data.name,
        data.phone,
        data.procedure || '',
        data.preferredTime || '',
        data.message || '',
        data.privacyAgreed ? 'Y' : 'N',
        data.marketingAgreed ? 'Y' : 'N',
      ]],
    },
  });
}
```

### 자체 서버 연동
```typescript
// lib/custom-server.ts
export async function submitToCustomServer(data: FormData) {
  const response = await fetch(process.env.CUSTOM_API_ENDPOINT!, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${process.env.CUSTOM_API_KEY}`,
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    throw new Error(`Custom server error: ${response.status}`);
  }

  return response.json();
}
```

### Webhook 연동
```typescript
// lib/webhook.ts
export async function submitToWebhook(data: FormData) {
  const response = await fetch(process.env.WEBHOOK_URL!, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    throw new Error(`Webhook error: ${response.status}`);
  }

  return response.json();
}
```

## 필수 요소

- [x] 개인정보 수집 동의 체크박스 (필수)
- [x] 마케팅 수신 동의 (선택)
- [x] 제출 버튼 로딩 상태
- [x] 성공/실패 피드백 UI
- [x] 전화번호 자동 하이픈 입력
- [x] 모바일 친화적 입력 타입 (tel)

## 폼 최적화 원칙

1. **최소한의 필수 필드** - 이름, 연락처, 동의만 필수
2. **명확한 에러 메시지** - 사용자가 바로 이해할 수 있는 메시지
3. **실시간 유효성 검증** - onChange로 즉시 피드백
4. **제출 버튼 상태 표시** - 비활성화/로딩/완료 상태
5. **성공 피드백** - 토스트 또는 확인 모달
6. **모바일 최적화** - 큰 터치 타겟, 적절한 키보드

## 디자인 참조

`design-system` 스킬의 다음 파일 참조:
- `sections/form-section-designs.md` - 폼 섹션 디자인 패턴
- `components/forms/` - 인풋 스타일 가이드

## 참조 문서

- 유효성 검증 패턴: [validation.md](references/validation.md)
- Google Sheets 연동: [google-sheets-api.md](references/google-sheets-api.md)
- 자체 서버 연동: [custom-server-api.md](references/custom-server-api.md)
- API Routes 템플릿: [api-routes.md](references/api-routes.md)
