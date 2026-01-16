import { NextResponse } from 'next/server'
import { leadFormSchema } from '@/lib/schema'

export async function POST(request: Request) {
  try {
    const body = await request.json()

    // Validate the data
    const validatedData = leadFormSchema.parse(body)

    // Here you would typically:
    // 1. Save to database
    // 2. Send to CRM
    // 3. Send notification email
    // 4. etc.

    console.log('Lead form submission:', validatedData)

    // For now, just return success
    return NextResponse.json({
      success: true,
      message: '상담 신청이 완료되었습니다.',
    })
  } catch (error) {
    console.error('Form submission error:', error)

    return NextResponse.json(
      {
        success: false,
        error: '제출에 실패했습니다. 다시 시도해주세요.',
      },
      { status: 400 }
    )
  }
}
