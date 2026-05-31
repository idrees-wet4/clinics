import { NextResponse } from 'next/server'
import { adminDb } from '@/lib/firebase-admin'
import { insuranceProviders } from '@/data/clinic'

export async function GET() {
  if (!adminDb) return NextResponse.json(insuranceProviders)
  try {
    const snapshot = await adminDb.collection('insurance').orderBy('order', 'asc').get()
    if (snapshot.empty) return NextResponse.json(insuranceProviders)
    const items = snapshot.docs.map((doc) => ({ ...doc.data(), id: doc.id }))
    return NextResponse.json(items)
  } catch {
    return NextResponse.json(insuranceProviders)
  }
}
