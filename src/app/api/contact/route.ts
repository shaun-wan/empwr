import { ContactFormPayload } from '@/lib/types'
import { NextResponse } from 'next/server'
import { Resend } from 'resend'

const resend = new Resend(process.env.RESEND_API_KEY ?? 'api_key')
const REQUIRED_FIELDS: (keyof ContactFormPayload)[] = [
  'enquiryType',
  'firstName',
  'lastName',
  'email',
  'mobileNumber',
  'enquiry',
]

export async function POST(request: Request) {
  try {
    const data = (await request.json()) as ContactFormPayload

    if (!data.enquiryType || !['creator', 'brand'].includes(data.enquiryType)) {
      return NextResponse.json({ error: 'Enquiring as is required' }, { status: 400 })
    }

    for (const field of REQUIRED_FIELDS) {
      if (!data[field]?.trim()) {
        return NextResponse.json({ error: `${field} is required` }, { status: 400 })
      }
    }

    if (data.enquiryType === 'creator' && !data.socials) {
      return NextResponse.json({ error: 'Social account links are required' }, { status: 400 })
    }

    if (data.enquiryType === 'brand' && !data.company) {
      return NextResponse.json({ error: 'Company name is required' }, { status: 400 })
    }

    const response = data.enquiry === 'error' ? { error: 'Test error' } : { success: true }

    // TODO: Uncomment this when we have a real email setup
    // const subject = `New ${data.enquiryType} enquiry from ${data.firstName} ${data.lastName}`

    // const response = await resend.emails.send({
    //   from: 'Empwr Contact Form <enquiry@empwr.asia>',
    //   to: ['connect@empwr.asia'],
    //   replyTo: data.email,
    //   subject,
    //   text: [
    //     `Enquiring as: ${data.enquiryType}`,
    //     `First Name: ${data.firstName}`,
    //     `Last Name: ${data.lastName}`,
    //     `Email: ${data.email}`,
    //     `Mobile Number: ${data.mobileNumber}`,
    //     ...((data.company && [`Company Name: ${data.company}`]) || []),
    //     ...((data.socials && [`Social Account Links: ${data.socials}`]) || []),
    //     '',
    //     'Enquiry:',
    //     data.enquiry,
    //   ].join('\n'),
    // })

    return NextResponse.json({ success: !response.error }, { status: response.error ? 400 : 200 })
  } catch (error) {
    const message =
      error instanceof Error ? error.message : 'Unexpected error while sending contact email'

    return NextResponse.json({ error: message }, { status: 500 })
  }
}
