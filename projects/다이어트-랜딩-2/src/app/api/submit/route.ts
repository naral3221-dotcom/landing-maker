import { NextRequest, NextResponse } from 'next/server'
import { leadFormSchema } from '@/lib/schema'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    // Validate the data
    const validatedData = leadFormSchema.safeParse(body)

    if (!validatedData.success) {
      return NextResponse.json(
        { success: false, error: '입력 데이터가 올바르지 않습니다.' },
        { status: 400 }
      )
    }

    const { name, phone, age, program, goal } = validatedData.data

    // Log the submission (in production, you would save to a database)
    console.log('=== New Lead Submission ===')
    console.log('Name:', name)
    console.log('Phone:', phone)
    console.log('Age:', age)
    console.log('Program:', program)
    console.log('Goal:', goal)
    console.log('Timestamp:', new Date().toISOString())
    console.log('===========================')

    // Here you would typically:
    // 1. Save to database
    // 2. Send to CRM
    // 3. Send notification email
    // 4. Send to Google Sheets (using Google Sheets API)

    // Example: Send to external webhook
    // const webhookUrl = process.env.WEBHOOK_URL
    // if (webhookUrl) {
    //   await fetch(webhookUrl, {
    //     method: 'POST',
    //     headers: { 'Content-Type': 'application/json' },
    //     body: JSON.stringify({
    //       name,
    //       phone,
    //       age,
    //       program,
    //       goal,
    //       source: 'landing-page',
    //       timestamp: new Date().toISOString(),
    //     }),
    //   })
    // }

    return NextResponse.json({
      success: true,
      message: '상담 신청이 완료되었습니다.',
    })
  } catch (error) {
    console.error('Form submission error:', error)
    return NextResponse.json(
      { success: false, error: '서버 오류가 발생했습니다.' },
      { status: 500 }
    )
  }
}
