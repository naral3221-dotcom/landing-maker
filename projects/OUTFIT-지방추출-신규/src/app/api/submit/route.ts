import { NextResponse } from 'next/server'
import { leadFormSchema } from '@/lib/schema'

export async function POST(request: Request) {
  try {
    const body = await request.json()

    // Validate with Zod
    const result = leadFormSchema.safeParse(body)

    if (!result.success) {
      return NextResponse.json(
        { error: 'Validation failed', details: result.error.flatten() },
        { status: 400 }
      )
    }

    const { name, phone, area, consent } = result.data

    // Log the submission (for development)
    console.log('New lead submission:', {
      name,
      phone,
      area,
      consent,
      timestamp: new Date().toISOString(),
    })

    // TODO: Implement actual DB storage
    // Options:
    // 1. Google Sheets API
    // 2. Custom server endpoint
    // 3. Webhook (Zapier, Make, etc.)

    // Example: Send to Google Sheets
    // const GOOGLE_SHEET_ID = process.env.GOOGLE_SHEET_ID
    // const GOOGLE_SERVICE_ACCOUNT = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL
    // const GOOGLE_PRIVATE_KEY = process.env.GOOGLE_PRIVATE_KEY

    // Example: Send to webhook
    // const webhookUrl = process.env.WEBHOOK_URL
    // if (webhookUrl) {
    //   await fetch(webhookUrl, {
    //     method: 'POST',
    //     headers: { 'Content-Type': 'application/json' },
    //     body: JSON.stringify({
    //       name,
    //       phone,
    //       area,
    //       timestamp: new Date().toISOString(),
    //       source: 'OUTFIT-지방추출-신규',
    //     }),
    //   })
    // }

    return NextResponse.json({
      success: true,
      message: '상담 신청이 완료되었습니다.'
    })

  } catch (error) {
    console.error('Submit error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
