import { z } from 'zod'

export const leadFormSchema = z.object({
  name: z
    .string()
    .min(2, '이름을 2글자 이상 입력해주세요')
    .max(20, '이름은 20글자 이하로 입력해주세요'),
  phone: z
    .string()
    .regex(/^01[0-9]-?[0-9]{4}-?[0-9]{4}$/, '올바른 연락처를 입력해주세요'),
  area: z
    .string()
    .min(1, '관심 부위를 선택해주세요'),
  consent: z
    .boolean()
    .refine((val) => val === true, '개인정보 수집에 동의해주세요'),
})

export type LeadFormData = z.infer<typeof leadFormSchema>

export const areaOptions = [
  { value: 'abdomen', label: '복부 (뱃살)' },
  { value: 'thigh', label: '허벅지' },
  { value: 'arm', label: '팔뚝' },
  { value: 'chin', label: '턱선/이중턱' },
  { value: 'back', label: '등/브라라인' },
  { value: 'hip', label: '엉덩이/힙' },
  { value: 'other', label: '기타' },
]
