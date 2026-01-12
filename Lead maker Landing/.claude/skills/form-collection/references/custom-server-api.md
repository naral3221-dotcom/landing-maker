# 자체 서버 API 연동 가이드

## 개요

자체 CRM, ERP 또는 커스텀 백엔드 시스템과 랜딩페이지 폼을 연동하는 방법입니다.

## 환경 변수 설정

```env
# .env.local
DB_TYPE=custom-server
CUSTOM_API_ENDPOINT=https://your-server.com/api/leads
CUSTOM_API_KEY=your-api-key
```

## 구현 코드

### lib/custom-server.ts

```typescript
interface LeadData {
  name: string;
  phone: string;
  procedure?: string;
  preferredTime?: string;
  message?: string;
  privacyAgreed: boolean;
  marketingAgreed?: boolean;
  submittedAt: string;
}

interface CustomServerResponse {
  success: boolean;
  leadId?: string;
  error?: string;
}

export async function submitToCustomServer(data: LeadData): Promise<CustomServerResponse> {
  const endpoint = process.env.CUSTOM_API_ENDPOINT;
  const apiKey = process.env.CUSTOM_API_KEY;

  if (!endpoint) {
    throw new Error('CUSTOM_API_ENDPOINT is not configured');
  }

  const response = await fetch(endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...(apiKey && { 'Authorization': `Bearer ${apiKey}` }),
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Custom server error: ${response.status} - ${errorText}`);
  }

  return response.json();
}
```

## API 요청 형식

### Request

```http
POST /api/leads HTTP/1.1
Host: your-server.com
Content-Type: application/json
Authorization: Bearer your-api-key

{
  "name": "홍길동",
  "phone": "010-1234-5678",
  "procedure": "복부 지방흡입",
  "preferredTime": "오후 2-4시",
  "message": "상담 문의드립니다",
  "privacyAgreed": true,
  "marketingAgreed": true,
  "submittedAt": "2024-01-15T10:30:00.000Z"
}
```

### Response (성공)

```json
{
  "success": true,
  "leadId": "lead_12345",
  "message": "Lead created successfully"
}
```

### Response (실패)

```json
{
  "success": false,
  "error": "Invalid phone number format"
}
```

## 인증 방식 옵션

### 1. Bearer Token (권장)

```typescript
headers: {
  'Authorization': `Bearer ${process.env.CUSTOM_API_KEY}`,
}
```

### 2. API Key Header

```typescript
headers: {
  'X-API-Key': process.env.CUSTOM_API_KEY,
}
```

### 3. Basic Auth

```typescript
const credentials = Buffer.from(
  `${process.env.API_USERNAME}:${process.env.API_PASSWORD}`
).toString('base64');

headers: {
  'Authorization': `Basic ${credentials}`,
}
```

### 4. HMAC Signature

```typescript
import crypto from 'crypto';

const timestamp = Date.now().toString();
const payload = JSON.stringify(data);
const signature = crypto
  .createHmac('sha256', process.env.HMAC_SECRET!)
  .update(`${timestamp}:${payload}`)
  .digest('hex');

headers: {
  'X-Timestamp': timestamp,
  'X-Signature': signature,
}
```

## 재시도 로직

```typescript
async function submitWithRetry(
  data: LeadData,
  maxRetries: number = 3
): Promise<CustomServerResponse> {
  let lastError: Error | null = null;

  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      return await submitToCustomServer(data);
    } catch (error) {
      lastError = error as Error;
      console.warn(`Attempt ${attempt} failed:`, error);

      if (attempt < maxRetries) {
        // Exponential backoff
        await new Promise(resolve =>
          setTimeout(resolve, Math.pow(2, attempt) * 1000)
        );
      }
    }
  }

  throw lastError;
}
```

## 에러 처리

```typescript
export async function submitToCustomServer(data: LeadData) {
  try {
    const response = await fetch(process.env.CUSTOM_API_ENDPOINT!, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${process.env.CUSTOM_API_KEY}`,
      },
      body: JSON.stringify(data),
      // 타임아웃 설정 (10초)
      signal: AbortSignal.timeout(10000),
    });

    if (!response.ok) {
      switch (response.status) {
        case 400:
          throw new Error('Invalid request data');
        case 401:
          throw new Error('Authentication failed');
        case 403:
          throw new Error('Access forbidden');
        case 429:
          throw new Error('Rate limit exceeded');
        case 500:
          throw new Error('Server error');
        default:
          throw new Error(`HTTP error: ${response.status}`);
      }
    }

    return response.json();
  } catch (error) {
    if (error instanceof TypeError && error.message.includes('fetch')) {
      throw new Error('Network error: Unable to reach server');
    }
    throw error;
  }
}
```

## 데이터 변환

자체 서버 API 스펙에 맞게 데이터 변환이 필요한 경우:

```typescript
function transformToServerFormat(data: LeadData) {
  return {
    // 필드명 변환
    customer_name: data.name,
    contact_phone: data.phone.replace(/-/g, ''),
    interested_procedure: data.procedure || null,
    preferred_contact_time: data.preferredTime || null,
    inquiry_message: data.message || null,

    // 동의 정보
    consent: {
      privacy: data.privacyAgreed,
      marketing: data.marketingAgreed ?? false,
    },

    // 메타데이터
    metadata: {
      source: 'landing_page',
      campaign: process.env.CAMPAIGN_ID || 'default',
      submitted_at: data.submittedAt,
      user_agent: typeof window !== 'undefined' ? navigator.userAgent : null,
    },
  };
}
```

## 테스트 방법

### cURL 테스트

```bash
curl -X POST https://your-server.com/api/leads \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer your-api-key" \
  -d '{
    "name": "테스트",
    "phone": "010-1234-5678",
    "procedure": "지방흡입",
    "privacyAgreed": true,
    "submittedAt": "2024-01-15T10:30:00.000Z"
  }'
```

### 개발 환경 목업

```typescript
// lib/custom-server.ts (개발용)
export async function submitToCustomServer(data: LeadData) {
  if (process.env.NODE_ENV === 'development' && process.env.MOCK_API === 'true') {
    console.log('Mock API call:', data);
    await new Promise(resolve => setTimeout(resolve, 1000)); // 지연 시뮬레이션
    return { success: true, leadId: `mock_${Date.now()}` };
  }

  // 실제 API 호출
  // ...
}
```

## 연동 체크리스트

- [ ] API 엔드포인트 URL 확인
- [ ] 인증 방식 및 API 키 발급
- [ ] 요청/응답 형식 확인
- [ ] CORS 설정 (필요시)
- [ ] 에러 응답 형식 확인
- [ ] 재시도 정책 결정
- [ ] 테스트 환경 구성
- [ ] 모니터링/로깅 설정

## 보안 고려사항

1. **HTTPS 필수**: 모든 API 통신은 HTTPS로
2. **API 키 보호**: 환경 변수로 관리, 클라이언트에 노출 금지
3. **입력 검증**: 서버 측에서도 반드시 검증
4. **Rate Limiting**: API 호출 빈도 제한 고려
5. **IP 화이트리스트**: 필요시 배포 서버 IP만 허용
