import { NextResponse } from 'next/server'
import { prisma } from '@/lib/db'

export const dynamic = "force-dynamic"

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { name, email, phone, petName, petBreed, petColor, petWeight, isVaccinated, service, preferredDate, preferredTime, notes } = body ?? {}
    
    const appointment = await prisma.appointmentRequest.create({
      data: {
        name: name ?? '',
        email: email ?? '',
        phone: phone ?? '',
        petName: petName ?? '',
        petBreed: petBreed ?? '',
        petColor: petColor ?? null,
        petWeight: petWeight ?? null,
        isVaccinated: isVaccinated ?? false,
        service: service ?? '',
        preferredDate: preferredDate ?? '',
        preferredTime: preferredTime ?? '',
        notes: notes ?? null,
      },
    })
    
    return NextResponse.json({ success: true, id: appointment?.id })
  } catch (error) {
    console.error('Appointment submission error:', error)
    return NextResponse.json({ success: false, error: 'Failed to save' }, { status: 500 })
  }
}
