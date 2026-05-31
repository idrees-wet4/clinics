import { NextResponse } from 'next/server'
import { adminDb } from '@/lib/firebase-admin'
import { clinicInfo } from '@/data/clinic'

export async function GET() {
  if (!adminDb) return NextResponse.json(clinicInfo)

  try {
    const snapshot = await adminDb.collection('settings').get()
    if (snapshot.empty) return NextResponse.json(clinicInfo)

    const settings: Record<string, unknown> = {}
    snapshot.docs.forEach((doc) => { settings[doc.id] = doc.data().value })

    const merged = { ...clinicInfo, ...settings }
    return NextResponse.json(merged)
  } catch {
    return NextResponse.json(clinicInfo)
  }
}
