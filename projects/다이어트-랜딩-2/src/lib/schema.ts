import { z } from 'zod'

export const leadFormSchema = z.object({
  name: z.string().min(2, '이름을 입력해주세요'),
  phone: z
    .string()
    .min(10, '올바른 연락처를 입력해주세요')
    .regex(/^[0-9-]+$/, '올바른 연락처 형식이 아닙니다'),
  age: z.string().min(1, '연령대를 선택해주세요'),
  program: z.string().min(1, '관심 프로그램을 선택해주세요'),
  goal: z.string().min(1, '감량 목표를 선택해주세요'),
  consent: z.boolean().refine((val) => val === true, {
    message: '개인정보 수집에 동의해주세요',
  }),
})

export type LeadFormData = z.infer<typeof leadFormSchema>

export const ageOptions = [
  { value: '20s', label: '20대' },
  { value: '30s', label: '30대' },
  { value: '40s', label: '40대' },
  { value: '50s', label: '50대' },
  { value: '60+', label: '60대 이상' },
]

export const programOptions = [
  { value: 'wego', label: '위고밸런스 (위고비)', color: 'coral' },
  { value: 'moun', label: '마운밸런스 (마운자로)', color: 'primary' },
  { value: 'concept', label: '개념원리 다이어트', color: 'accent' },
  { value: '4week', label: '4주 다이어트', color: 'secondary' },
  { value: 'consult', label: '상담 후 결정', color: 'gray' },
]

export const goalOptions = [
  { value: '5kg', label: '5kg 이하' },
  { value: '5-10kg', label: '5~10kg' },
  { value: '10-15kg', label: '10~15kg' },
  { value: '15-20kg', label: '15~20kg' },
  { value: '20kg+', label: '20kg 이상' },
]

// Product data
export const products = [
  {
    id: 'wego',
    name: '위고밸런스',
    subtitle: 'BEST 프로그램',
    drug: '위고비(Wegovy)',
    tagline: '새로운 체중감량의 시작',
    shortDesc: 'FDA 승인 GLP-1 비만치료제로 식욕 억제와 체지방 감소를 동시에',
    description: '세마글루타이드 성분의 FDA 승인 비만치료제입니다. 식욕을 억제하고 포만감을 높여 자연스러운 식사량 감소와 체지방 분해를 유도합니다.',
    features: [
      '주 1회 피하주사로 간편한 투여',
      '임상에서 평균 15% 이상 체중 감량 입증',
      '당뇨·심혈관 질환 개선 효과',
      '요요 현상 최소화',
    ],
    includes: [
      '혈액검사 + 유기산 검사',
      '개인맞춤수액 치료',
      '다이어트 맞춤 진료',
      '위고비 처방',
    ],
    targetAudience: [
      '고도비만 (BMI 30 이상)',
      '당뇨병, 고혈압 동반 비만',
      '기존 다이어트 실패 경험자',
      '건강한 체중감량 원하는 분',
    ],
    color: 'coral',
    icon: '💉',
    badge: 'BEST',
  },
  {
    id: 'moun',
    name: '마운밸런스',
    subtitle: 'NEW 프로그램',
    drug: '마운자로(Mounjaro)',
    tagline: '이중 효능의 혁신적 다이어트',
    shortDesc: 'GLP-1 + GIP 이중 작용으로 더 강력한 체중 감량 효과',
    description: 'GLP-1과 GIP 수용체를 동시에 자극하는 이중 효능 약물입니다. 식욕 억제, 인슐린 민감도 향상, 기초대사량 개선으로 "태우는 체질"로 바꿔드립니다.',
    features: [
      'GLP-1 + GIP 이중 작용',
      '임상에서 평균 20% 이상 체중 감량',
      '인슐린 민감도 향상',
      '기초대사량 개선으로 지속적 효과',
    ],
    includes: [
      '혈액검사 + 유기산 검사',
      '개인맞춤수액 치료',
      '다이어트 맞춤 진료',
      '마운자로 처방',
    ],
    targetAudience: [
      '고도비만 환자',
      '대사질환 동반 비만',
      '강력한 감량 효과 원하는 분',
      '인슐린 저항성이 있는 분',
    ],
    color: 'primary',
    icon: '🔥',
    badge: 'NEW',
  },
  {
    id: 'concept',
    name: '개념원리 다이어트',
    subtitle: 'SIGNATURE',
    drug: '맞춤 처방',
    tagline: '다이어트도 개념부터 확실하게',
    shortDesc: '정밀 검사 기반 1:1 맞춤 프로그램으로 요요 없는 건강한 다이어트',
    description: '유기산검사, 비만유전자검사 등 정밀 검사를 통해 내 몸 상태를 정확히 파악하고, 그에 맞는 맞춤 다이어트 전략을 설계합니다.',
    features: [
      '9가지 정밀 검사로 체질 분석',
      '개인 맞춤형 다이어트 설계',
      '향정신성 약물 미사용',
      '지속적인 요요 방지 관리',
    ],
    includes: [
      '유기산검사 + 비만유전자검사',
      '혈액검사 종합 패키지',
      '맞춤 수액 프로그램',
      '1:1 전문의 상담',
    ],
    targetAudience: [
      '요요 현상 반복 경험자',
      '과학적 접근 원하는 분',
      '체질 개선이 필요한 분',
      '안전한 다이어트 원하는 분',
    ],
    color: 'accent',
    icon: '🔬',
    badge: 'SIGNATURE',
  },
  {
    id: '4week',
    name: '4주 다이어트',
    subtitle: '단기 집중',
    drug: 'FDA 승인 비만약',
    tagline: '체중감량과 바디슬리밍을 동시에',
    shortDesc: '4주 집중 관리로 빠른 결과. 완고한 지방, 셀룰라이트까지 해결',
    description: '단기간 집중 관리로 체중 감량과 함께 체형 교정까지. 완고한 지방, 처진 피부, 셀룰라이트, 부종까지 한 번에 관리합니다.',
    features: [
      '4주 집중 프로그램',
      '체중감량 + 바디슬리밍 동시 진행',
      '셀룰라이트·부종 개선',
      'FDA 승인 약물만 사용',
    ],
    includes: [
      '전문의 1:1 맞춤 진료',
      'FDA 승인 비만약 처방',
      '다이어트 수액 치료',
      '체형 관리 프로그램',
    ],
    targetAudience: [
      '단기간 감량이 필요한 분',
      '특별한 이벤트 준비 중인 분',
      '체형 교정이 필요한 분',
      '셀룰라이트 고민인 분',
    ],
    color: 'secondary',
    icon: '⚡',
    badge: '단기집중',
  },
]

export type Product = typeof products[number]
