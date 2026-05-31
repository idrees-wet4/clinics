import { NextResponse } from 'next/server'
import { adminDb } from '@/lib/firebase-admin'

export async function GET() {
  if (!adminDb) return NextResponse.json([])
  try {
    const snapshot = await adminDb.collection('services').orderBy('order', 'asc').get()
    const services = snapshot.docs.map((doc) => ({ ...doc.data(), id: doc.id }))
    return NextResponse.json(services)
  } catch {
    return NextResponse.json([])
  }
}
