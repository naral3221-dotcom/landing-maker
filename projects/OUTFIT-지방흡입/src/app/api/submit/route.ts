import { NextRequest, NextResponse } from 'next/server'
import { leadFormSchema } from '@/lib/schema'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    // Validate the request body
    const result = leadFormSchema.safeParse(body)
    if (!result.success) {
      return NextResponse.json(
        { success: false, error: '유효하지 않은 데이터입니다.' },
        { status: 400 }
      )
    }

    const { name, phone, area } = result.data
    const timestamp = new Date().toISOString()

    // Log the submission (replace with actual DB integration)
    console.log('=== New Lead Submission ===')
    console.log('Timestamp:', timestamp)
    console.log('Name:', name)
    console.log('Phone:', phone)
    console.log('Area:', area)
    console.log('===========================')

    // TODO: Integrate with Google Sheets, custom server, or webhook
    // const dbType = process.env.DB_TYPE || 'console'
    //
    // switch (dbType) {
    //   case 'google-sheets':
    //     await saveToGoogleSheets(result.data)
    //     break
    //   case 'custom-server':
    //     await saveToCustomServer(result.data)
    //     break
    //   case 'webhook':
    //     await sendToWebhook(result.data)
    //     break
    //   default:
    //     console.log('Lead data:', result.data)
    // }

    return NextResponse.json({
      success: true,
      message: '상담 신청이 완료되었습니다.',
    })
  } catch (error) {
    console.error('Submit error:', error)
    return NextResponse.json(
      { success: false, error: '서버 오류가 발생했습니다.' },
      { status: 500 }
    )
  }
}

// Placeholder functions for DB integration
// async function saveToGoogleSheets(data: any) {
//   const { GoogleSpreadsheet } = require('google-spreadsheet')
//   // Implementation here
// }
//
// async function saveToCustomServer(data: any) {
//   await fetch(process.env.CUSTOM_API_ENDPOINT!, {
//     method: 'POST',
//     headers: {
//       'Content-Type': 'application/json',
//       'Authorization': `Bearer ${process.env.CUSTOM_API_KEY}`,
//     },
//     body: JSON.stringify(data),
//   })
// }
//
// async function sendToWebhook(data: any) {
//   await fetch(process.env.WEBHOOK_URL!, {
//     method: 'POST',
//     headers: { 'Content-Type': 'application/json' },
//     body: JSON.stringify(data),
//   })
// }
