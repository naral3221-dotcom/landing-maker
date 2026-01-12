import { z } from 'zod'

export const leadFormSchema = z.object({
  name: z.string().min(2, '이름을 2글자 이상 입력해주세요').max(20, '이름은 20글자 이하로 입력해주세요'),
  phone: z.string().regex(/^01[0-9]-?[0-9]{4}-?[0-9]{4}$/, '올바른 연락처를 입력해주세요'),
  age: z.string().min(1, '연령대를 선택해주세요'),
  goal: z.string().min(1, '목표를 선택해주세요'),
  consent: z.boolean().refine((val) => val === true, '개인정보 수집에 동의해주세요'),
})

export type LeadFormData = z.infer<typeof leadFormSchema>

export const ageOptions = [
  { value: '20s', label: '20대' },
  { value: '30s', label: '30대' },
  { value: '40s', label: '40대' },
  { value: '50s', label: '50대 이상' },
]

export const goalOptions = [
  { value: '5kg', label: '5kg 이하 감량' },
  { value: '10kg', label: '5~10kg 감량' },
  { value: '15kg', label: '10~15kg 감량' },
  { value: '20kg', label: '15kg 이상 감량' },
]
