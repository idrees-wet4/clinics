import { NextResponse } from 'next/server'
import { adminDb } from '@/lib/firebase-admin'
import { beforeAfterData } from '@/data/clinic'

export async function GET() {
  if (!adminDb) return NextResponse.json(beforeAfterData)
  try {
    const snapshot = await adminDb.collection('beforeAfter').orderBy('order', 'asc').get()
    if (snapshot.empty) return NextResponse.json(beforeAfterData)
    const items = snapshot.docs.map((doc) => ({ ...doc.data(), id: doc.id }))
    return NextResponse.json(items)
  } catch {
    return NextResponse.json(beforeAfterData)
  }
}
