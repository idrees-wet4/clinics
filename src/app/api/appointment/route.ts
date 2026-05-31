import { NextResponse } from 'next/server'
import { adminDb } from '@/lib/firebase-admin'

function sanitizeInput(str: string): string {
  return str.replace(/<[^>]*>/g, '').trim()
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    let { name, phone, service, date, time, message } = body

    if (!name || !phone || !date) {
      return NextResponse.json({ error: 'الاسم والهاتف والتاريخ مطلوبة' }, { status: 400 })
    }

    // Defensive Sanitization
    name = sanitizeInput(String(name))
    phone = sanitizeInput(String(phone))
    service = sanitizeInput(String(service || ''))
    date = sanitizeInput(String(date))
    time = sanitizeInput(String(time || ''))
    message = sanitizeInput(String(message || ''))

    // 1. Length Validation
    if (
      name.length > 80 ||
      phone.length > 20 ||
      service.length > 80 ||
      date.length > 20 ||
      time.length > 25 ||
      message.length > 500
    ) {
      return NextResponse.json({ error: 'تجاوز طول البيانات الحد المسموح به' }, { status: 400 })
    }

    // 2. Phone Validation (Jordanian & global formats)
    const jordanianPhoneRegex = /^(07[789][0-9]{7}|07[0-9]{8}|\+9627[789][0-9]{7})$/
    if (!jordanianPhoneRegex.test(phone.replace(/\s+/g, ''))) {
      return NextResponse.json({ error: 'يرجى إدخال رقم هاتف صحيح: 07xxxxxxxx' }, { status: 400 })
    }

    // 3. Date Validation (Must not be in the past)
    const bookingDate = new Date(date)
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    if (isNaN(bookingDate.getTime()) || bookingDate < today) {
      return NextResponse.json({ error: 'التاريخ المدخل غير صحيح أو في الماضي' }, { status: 400 })
    }

    if (!adminDb) {
      return NextResponse.json({ error: 'الخدمة غير متاحة حالياً' }, { status: 503 })
    }

    const appointment = {
      name,
      phone,
      service,
      date,
      time,
      message,
      status: 'جديد',
      createdAt: new Date().toISOString(),
    }

    await adminDb.collection('appointments').add(appointment)

    return NextResponse.json({ success: true, message: 'تم استلام طلب حجزك بنجاح' })
  } catch (err) {
    // Log error for debugging in dev server
    // eslint-disable-next-line no-console
    console.error('Appointment POST error:', err)
    return NextResponse.json({ error: 'خطأ في الخادم' }, { status: 500 })
  }
}

