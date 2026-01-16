import { z } from 'zod'

export const leadFormSchema = z.object({
  name: z.string().min(2, '이름을 입력해주세요'),
  phone: z
    .string()
    .min(10, '올바른 연락처를 입력해주세요')
    .regex(/^[0-9-]+$/, '올바른 연락처 형식이 아닙니다'),
  program: z.string().min(1, '관심 프로그램을 선택해주세요'),
  consent: z.boolean().refine((val) => val === true, {
    message: '개인정보 수집에 동의해주세요',
  }),
})

export type LeadFormData = z.infer<typeof leadFormSchema>

export const programOptions = [
  { value: '4week-wego', label: '4주 + 위고비' },
  { value: '4week-moun', label: '4주 + 마운자로' },
  { value: '4week', label: '4주 다이어트만' },
  { value: 'consult', label: '상담 후 결정할게요' },
]
