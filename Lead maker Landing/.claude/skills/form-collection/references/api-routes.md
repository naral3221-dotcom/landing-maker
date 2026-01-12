# Next.js API Routes 템플릿

## 폼 제출 API Route

```typescript
// app/api/submit/route.ts
import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { appendToSheet } from "@/lib/sheets";

// 요청 스키마 (서버 측 검증)
const submitSchema = z.object({
  name: z.string().min(2).max(50),
  phone: z.string().regex(/^01[0-9]-?[0-9]{3,4}-?[0-9]{4}$/),
  email: z.string().email().optional().or(z.literal("")),
  privacyAgreed: z.literal(true),
  marketingAgreed: z.boolean().optional(),
});

export async function POST(request: NextRequest) {
  try {
    // 1. 요청 본문 파싱
    const body = await request.json();

    // 2. 데이터 검증
    const validatedData = submitSchema.parse(body);

    // 3. Google Sheets에 저장
    await appendToSheet(validatedData);

    // 4. 성공 응답
    return NextResponse.json(
      { success: true, message: "신청이 완료되었습니다" },
      { status: 200 }
    );
  } catch (error) {
    // Zod 검증 에러
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        {
          success: false,
          message: "입력 데이터가 올바르지 않습니다",
          errors: error.errors
        },
        { status: 400 }
      );
    }

    // 기타 에러
    console.error("Submit API Error:", error);
    return NextResponse.json(
      { success: false, message: "서버 오류가 발생했습니다" },
      { status: 500 }
    );
  }
}
```

---

## 응답 타입 정의

```typescript
// types/api.ts
export interface SubmitResponse {
  success: boolean;
  message: string;
  errors?: Array<{
    path: string[];
    message: string;
  }>;
}
```

---

## 클라이언트 측 API 호출

```typescript
// lib/api.ts
import type { LeadFormData } from "./schema";
import type { SubmitResponse } from "@/types/api";

export async function submitLeadForm(data: LeadFormData): Promise<SubmitResponse> {
  const response = await fetch("/api/submit", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  const result: SubmitResponse = await response.json();

  if (!response.ok) {
    throw new Error(result.message || "제출에 실패했습니다");
  }

  return result;
}
```

---

## 폼 컴포넌트에서 사용

```tsx
// components/sections/LeadForm.tsx
"use client";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { leadFormSchema, type LeadFormData } from "@/lib/schema";
import { submitLeadForm } from "@/lib/api";

export function LeadForm() {
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<LeadFormData>({
    resolver: zodResolver(leadFormSchema),
  });

  const onSubmit = async (data: LeadFormData) => {
    try {
      setSubmitStatus("idle");
      await submitLeadForm(data);
      setSubmitStatus("success");
      reset();
    } catch (error) {
      setSubmitStatus("error");
      console.error("Submit error:", error);
    }
  };

  return (
    <div>
      {submitStatus === "success" && (
        <div className="mb-4 p-4 bg-green-100 text-green-800 rounded-lg">
          신청이 완료되었습니다! 빠른 시일 내에 연락드리겠습니다.
        </div>
      )}

      {submitStatus === "error" && (
        <div className="mb-4 p-4 bg-red-100 text-red-800 rounded-lg">
          오류가 발생했습니다. 다시 시도해주세요.
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        {/* 폼 필드들 */}
        <Input
          label="이름"
          error={errors.name?.message}
          {...register("name")}
        />

        <Input
          label="연락처"
          type="tel"
          error={errors.phone?.message}
          {...register("phone")}
        />

        <Input
          label="이메일 (선택)"
          type="email"
          error={errors.email?.message}
          {...register("email")}
        />

        <Checkbox
          label="개인정보 수집 및 이용에 동의합니다. (필수)"
          error={errors.privacyAgreed?.message}
          {...register("privacyAgreed")}
        />

        <Checkbox
          label="마케팅 정보 수신에 동의합니다. (선택)"
          {...register("marketingAgreed")}
        />

        <Button
          type="submit"
          isLoading={isSubmitting}
          disabled={isSubmitting}
          className="w-full"
        >
          무료 상담 신청하기
        </Button>
      </form>
    </div>
  );
}
```

---

## Rate Limiting (선택)

```typescript
// app/api/submit/route.ts
import { headers } from "next/headers";

// 간단한 인메모리 Rate Limiter
const rateLimit = new Map<string, { count: number; timestamp: number }>();

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const windowMs = 60 * 1000; // 1분
  const maxRequests = 5; // 분당 최대 5회

  const record = rateLimit.get(ip);

  if (!record || now - record.timestamp > windowMs) {
    rateLimit.set(ip, { count: 1, timestamp: now });
    return true;
  }

  if (record.count >= maxRequests) {
    return false;
  }

  record.count++;
  return true;
}

export async function POST(request: NextRequest) {
  // IP 기반 Rate Limiting
  const headersList = await headers();
  const ip = headersList.get("x-forwarded-for") || "unknown";

  if (!checkRateLimit(ip)) {
    return NextResponse.json(
      { success: false, message: "너무 많은 요청입니다. 잠시 후 다시 시도해주세요." },
      { status: 429 }
    );
  }

  // ... 기존 코드
}
```

---

## CORS 설정 (필요시)

```typescript
// app/api/submit/route.ts
export async function OPTIONS() {
  return new NextResponse(null, {
    status: 200,
    headers: {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
    },
  });
}
```
