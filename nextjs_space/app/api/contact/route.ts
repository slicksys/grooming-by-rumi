import { NextResponse } from 'next/server'
import { prisma } from '@/lib/db'

export const dynamic = "force-dynamic"

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { name, email, phone, message } = body ?? {}
    
    const submission = await prisma.contactSubmission.create({
      data: {
        name: name ?? '',
        email: email ?? '',
        phone: phone ?? null,
        message: message ?? '',
      },
    })
    
    return NextResponse.json({ success: true, id: submission?.id })
  } catch (error) {
    console.error('Contact submission error:', error)
    return NextResponse.json({ success: false, error: 'Failed to save' }, { status: 500 })
  }
}
