import { NextResponse } from 'next/server'
import { adminDb } from '@/lib/firebase-admin'

export async function GET() {
  if (!adminDb) return NextResponse.json([])
  try {
    const snapshot = await adminDb.collection('testimonials').get()
    const testimonials = snapshot.docs.map((doc) => ({ ...doc.data(), id: doc.id }))
    return NextResponse.json(testimonials)
  } catch {
    return NextResponse.json([])
  }
}
