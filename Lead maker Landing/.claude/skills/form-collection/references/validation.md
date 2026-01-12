# 유효성 검증 패턴

## Zod 스키마 기본 구조

```typescript
// lib/schema.ts
import { z } from "zod";

// 기본 리드 수집 스키마
export const leadFormSchema = z.object({
  name: z
    .string()
    .min(2, "이름은 2글자 이상 입력해주세요")
    .max(50, "이름은 50글자 이하로 입력해주세요"),

  phone: z
    .string()
    .regex(
      /^01[0-9]-?[0-9]{3,4}-?[0-9]{4}$/,
      "올바른 휴대폰 번호를 입력해주세요 (예: 010-1234-5678)"
    ),

  email: z
    .string()
    .email("올바른 이메일 주소를 입력해주세요")
    .optional()
    .or(z.literal("")),

  privacyAgreed: z.literal(true, {
    errorMap: () => ({ message: "개인정보 수집 및 이용에 동의해주세요" }),
  }),

  marketingAgreed: z.boolean().optional(),
});

export type LeadFormData = z.infer<typeof leadFormSchema>;
```

---

## 필드별 검증 패턴

### 이름 검증

```typescript
const nameSchema = z
  .string()
  .min(2, "이름은 2글자 이상 입력해주세요")
  .max(50, "이름은 50글자 이하로 입력해주세요")
  .regex(/^[가-힣a-zA-Z\s]+$/, "이름은 한글 또는 영문만 입력 가능합니다");
```

### 전화번호 검증

```typescript
// 휴대폰 번호 (하이픈 선택)
const phoneSchema = z
  .string()
  .regex(
    /^01[016789]-?[0-9]{3,4}-?[0-9]{4}$/,
    "올바른 휴대폰 번호를 입력해주세요"
  );

// 일반 전화번호 포함
const telSchema = z
  .string()
  .regex(
    /^(0[2-6][0-5]?-?[0-9]{3,4}-?[0-9]{4}|01[016789]-?[0-9]{3,4}-?[0-9]{4})$/,
    "올바른 전화번호를 입력해주세요"
  );

// 전화번호 정규화 함수
export function normalizePhone(phone: string): string {
  return phone.replace(/-/g, "");
}
```

### 이메일 검증

```typescript
const emailSchema = z
  .string()
  .email("올바른 이메일 주소를 입력해주세요")
  .max(100, "이메일은 100자 이하로 입력해주세요");

// 선택적 이메일 (빈 문자열 허용)
const optionalEmailSchema = z
  .string()
  .email("올바른 이메일 주소를 입력해주세요")
  .optional()
  .or(z.literal(""));
```

### 동의 체크박스 검증

```typescript
// 필수 동의
const requiredAgreementSchema = z.literal(true, {
  errorMap: () => ({ message: "필수 동의 항목입니다" }),
});

// 선택 동의
const optionalAgreementSchema = z.boolean().optional().default(false);
```

---

## 확장 스키마 예시

### 상담 예약 폼

```typescript
export const consultationFormSchema = z.object({
  name: z.string().min(2, "이름을 입력해주세요"),
  phone: z.string().regex(/^01[0-9]-?[0-9]{3,4}-?[0-9]{4}$/, "올바른 전화번호를 입력해주세요"),
  email: z.string().email("올바른 이메일을 입력해주세요"),

  // 상담 희망 날짜
  preferredDate: z.string().min(1, "상담 희망 날짜를 선택해주세요"),

  // 상담 희망 시간
  preferredTime: z.enum(["morning", "afternoon", "evening"], {
    errorMap: () => ({ message: "상담 희망 시간을 선택해주세요" }),
  }),

  // 문의 내용
  message: z
    .string()
    .max(500, "문의 내용은 500자 이하로 입력해주세요")
    .optional(),

  privacyAgreed: z.literal(true, {
    errorMap: () => ({ message: "개인정보 수집에 동의해주세요" }),
  }),
});
```

### 뉴스레터 구독 폼

```typescript
export const newsletterFormSchema = z.object({
  email: z.string().email("올바른 이메일 주소를 입력해주세요"),

  // 관심 분야 (다중 선택)
  interests: z
    .array(z.string())
    .min(1, "관심 분야를 1개 이상 선택해주세요")
    .optional(),

  privacyAgreed: z.literal(true, {
    errorMap: () => ({ message: "개인정보 수집에 동의해주세요" }),
  }),

  marketingAgreed: z.literal(true, {
    errorMap: () => ({ message: "마케팅 수신에 동의해주세요" }),
  }),
});
```

---

## React Hook Form 연동

```tsx
// components/sections/LeadForm.tsx
"use client";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { leadFormSchema, type LeadFormData } from "@/lib/schema";

export function LeadForm() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<LeadFormData>({
    resolver: zodResolver(leadFormSchema),
    defaultValues: {
      name: "",
      phone: "",
      email: "",
      privacyAgreed: false,
      marketingAgreed: false,
    },
  });

  const onSubmit = async (data: LeadFormData) => {
    try {
      const response = await fetch("/api/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!response.ok) throw new Error("제출 실패");

      // 성공 처리
      alert("신청이 완료되었습니다!");
      reset();
    } catch (error) {
      // 에러 처리
      alert("오류가 발생했습니다. 다시 시도해주세요.");
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <Input
        label="이름"
        placeholder="홍길동"
        error={errors.name?.message}
        {...register("name")}
      />

      <Input
        label="연락처"
        placeholder="010-1234-5678"
        type="tel"
        error={errors.phone?.message}
        {...register("phone")}
      />

      <Input
        label="이메일 (선택)"
        placeholder="email@example.com"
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

      <Button type="submit" isLoading={isSubmitting} className="w-full">
        무료 상담 신청하기
      </Button>
    </form>
  );
}
```

---

## 에러 메시지 가이드

### 좋은 에러 메시지 (DO)
- "이름은 2글자 이상 입력해주세요"
- "올바른 휴대폰 번호를 입력해주세요 (예: 010-1234-5678)"
- "개인정보 수집 및 이용에 동의해주세요"

### 나쁜 에러 메시지 (DON'T)
- "필수 입력 항목입니다"
- "유효하지 않은 값입니다"
- "에러가 발생했습니다"
