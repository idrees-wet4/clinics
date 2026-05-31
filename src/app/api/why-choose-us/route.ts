import { NextResponse } from 'next/server'
import { adminDb } from '@/lib/firebase-admin'
import { whyChooseUs } from '@/data/clinic'

export async function GET() {
  if (!adminDb) return NextResponse.json(whyChooseUs)
  try {
    const doc = await adminDb.collection('settings').doc('whyChooseUs').get()
    if (!doc.exists) return NextResponse.json(whyChooseUs)
    const data = doc.data()?.value
    return NextResponse.json(Array.isArray(data) && data.length > 0 ? data : whyChooseUs)
  } catch {
    return NextResponse.json(whyChooseUs)
  }
}
