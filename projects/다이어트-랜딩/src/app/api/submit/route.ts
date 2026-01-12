import { NextRequest, NextResponse } from 'next/server'
import { leadFormSchema } from '@/lib/schema'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const result = leadFormSchema.safeParse(body)

    if (!result.success) {
      return NextResponse.json(
        { success: false, error: '유효하지 않은 데이터입니다.' },
        { status: 400 }
      )
    }

    const { name, phone, age, goal } = result.data
    const timestamp = new Date().toISOString()

    // Console logging for development
    console.log('=== 개념원리 다이어트 상담 신청 ===')
    console.log('Timestamp:', timestamp)
    console.log('Name:', name)
    console.log('Phone:', phone)
    console.log('Age:', age)
    console.log('Goal:', goal)
    console.log('================================')

    return NextResponse.json({
      success: true,
      message: '상담 신청이 완료되었습니다. 빠른 시일 내에 연락드리겠습니다.',
    })
  } catch (error) {
    console.error('Form submission error:', error)
    return NextResponse.json(
      { success: false, error: '서버 오류가 발생했습니다.' },
      { status: 500 }
    )
  }
}
