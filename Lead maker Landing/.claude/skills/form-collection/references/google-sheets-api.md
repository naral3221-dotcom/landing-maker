# Google Sheets API 연동 가이드

## 1. Google Cloud Console 설정

### 1.1 프로젝트 생성
1. [Google Cloud Console](https://console.cloud.google.com) 접속
2. 새 프로젝트 생성 또는 기존 프로젝트 선택

### 1.2 Google Sheets API 활성화
1. "API 및 서비스" → "라이브러리"
2. "Google Sheets API" 검색 및 활성화

### 1.3 서비스 계정 생성
1. "API 및 서비스" → "사용자 인증 정보"
2. "사용자 인증 정보 만들기" → "서비스 계정"
3. 서비스 계정 이름 입력 후 생성
4. 생성된 서비스 계정 클릭 → "키" 탭
5. "키 추가" → "새 키 만들기" → JSON 선택
6. 다운로드된 JSON 파일에서 `client_email`과 `private_key` 확인

### 1.4 스프레드시트 공유
1. Google Sheets에서 새 스프레드시트 생성
2. "공유" 버튼 클릭
3. 서비스 계정 이메일 (client_email) 추가
4. "편집자" 권한 부여

---

## 2. 환경 변수 설정

```env
# .env.local
GOOGLE_SERVICE_ACCOUNT_EMAIL=your-service-account@your-project.iam.gserviceaccount.com
GOOGLE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\nMIIEvgIBADANBg...\n-----END PRIVATE KEY-----\n"
GOOGLE_SHEET_ID=1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgvE2upms
```

> **주의**: `GOOGLE_PRIVATE_KEY`의 `\n`은 실제 줄바꿈으로 변환되어야 합니다.

---

## 3. Google Sheets 유틸리티

```typescript
// lib/sheets.ts
import { google } from "googleapis";

// Google Auth 초기화
function getGoogleAuth() {
  return new google.auth.GoogleAuth({
    credentials: {
      client_email: process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL,
      private_key: process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, "\n"),
    },
    scopes: ["https://www.googleapis.com/auth/spreadsheets"],
  });
}

// Sheets API 인스턴스
function getSheets() {
  const auth = getGoogleAuth();
  return google.sheets({ version: "v4", auth });
}

// 스프레드시트에 행 추가
export async function appendToSheet(data: Record<string, string | boolean>) {
  const sheets = getSheets();
  const spreadsheetId = process.env.GOOGLE_SHEET_ID;

  // 타임스탬프 추가
  const timestamp = new Date().toLocaleString("ko-KR", {
    timeZone: "Asia/Seoul",
  });

  // 데이터 배열 생성 (순서 중요)
  const values = [
    [
      timestamp,
      data.name,
      data.phone,
      data.email || "",
      data.privacyAgreed ? "동의" : "미동의",
      data.marketingAgreed ? "동의" : "미동의",
    ],
  ];

  try {
    const response = await sheets.spreadsheets.values.append({
      spreadsheetId,
      range: "Sheet1!A:F", // 시트 이름과 범위
      valueInputOption: "USER_ENTERED",
      requestBody: { values },
    });

    return { success: true, data: response.data };
  } catch (error) {
    console.error("Google Sheets API Error:", error);
    throw new Error("데이터 저장에 실패했습니다");
  }
}
```

---

## 4. 스프레드시트 열 구조

| A | B | C | D | E | F |
|---|---|---|---|---|---|
| 제출일시 | 이름 | 연락처 | 이메일 | 개인정보동의 | 마케팅동의 |

첫 번째 행에 헤더를 미리 입력해두는 것을 권장합니다.

---

## 5. 패키지 설치

```bash
npm install googleapis
```

---

## 6. 타입 정의

```typescript
// types/sheets.ts
export interface SheetRow {
  timestamp: string;
  name: string;
  phone: string;
  email?: string;
  privacyAgreed: boolean;
  marketingAgreed: boolean;
}

export interface AppendResult {
  success: boolean;
  data?: any;
  error?: string;
}
```

---

## 7. 에러 처리

```typescript
// lib/sheets.ts
export async function appendToSheet(data: Record<string, string | boolean>) {
  // ... 기존 코드

  try {
    // ... API 호출
  } catch (error: any) {
    // 에러 유형별 처리
    if (error.code === 403) {
      console.error("권한 오류: 서비스 계정에 편집 권한이 없습니다");
      throw new Error("서버 설정 오류가 발생했습니다");
    }

    if (error.code === 404) {
      console.error("스프레드시트를 찾을 수 없습니다");
      throw new Error("서버 설정 오류가 발생했습니다");
    }

    if (error.code === 429) {
      console.error("API 요청 한도 초과");
      throw new Error("잠시 후 다시 시도해주세요");
    }

    console.error("알 수 없는 오류:", error);
    throw new Error("데이터 저장에 실패했습니다");
  }
}
```

---

## 8. 테스트 방법

```typescript
// 로컬 테스트용 스크립트
// scripts/test-sheets.ts
import { appendToSheet } from "../lib/sheets";

async function test() {
  const testData = {
    name: "테스트",
    phone: "010-1234-5678",
    email: "test@example.com",
    privacyAgreed: true,
    marketingAgreed: false,
  };

  try {
    const result = await appendToSheet(testData);
    console.log("성공:", result);
  } catch (error) {
    console.error("실패:", error);
  }
}

test();
```

```bash
# 실행
npx ts-node scripts/test-sheets.ts
```

---

## 9. 보안 주의사항

1. **환경 변수 보호**: `.env.local`은 절대 Git에 커밋하지 않음
2. **private_key 관리**: 키 노출 시 즉시 재발급
3. **최소 권한 원칙**: 서비스 계정에는 필요한 스프레드시트만 공유
4. **Rate Limiting**: Google Sheets API는 분당 100회 요청 제한 있음
