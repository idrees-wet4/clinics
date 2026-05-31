import { NextResponse } from 'next/server'
import { adminDb } from '@/lib/firebase-admin'
import { clinicTimeline } from '@/data/clinic'

export async function GET() {
  if (!adminDb) return NextResponse.json(clinicTimeline)
  try {
    const snapshot = await adminDb.collection('timeline').orderBy('order', 'asc').get()
    if (snapshot.empty) return NextResponse.json(clinicTimeline)
    const items = snapshot.docs.map((doc) => ({ ...doc.data(), id: doc.id }))
    return NextResponse.json(items)
  } catch {
    return NextResponse.json(clinicTimeline)
  }
}
