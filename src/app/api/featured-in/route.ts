import { NextResponse } from 'next/server'
import { adminDb } from '@/lib/firebase-admin'
import { featuredIn } from '@/data/clinic'

export async function GET() {
  if (!adminDb) return NextResponse.json(featuredIn)
  try {
    const snapshot = await adminDb.collection('featuredIn').orderBy('order', 'asc').get()
    if (snapshot.empty) return NextResponse.json(featuredIn)
    const items = snapshot.docs.map((doc) => ({ ...doc.data(), id: doc.id }))
    return NextResponse.json(items)
  } catch {
    return NextResponse.json(featuredIn)
  }
}
