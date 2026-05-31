import { NextResponse } from 'next/server'
import { adminDb } from '@/lib/firebase-admin'
import { verifySession } from '@/lib/session'

export async function GET() {
  const session = await verifySession()
  if (!session) return NextResponse.json({ error: 'غير مصرح' }, { status: 401 })
  if (!adminDb) return NextResponse.json({ error: 'قاعدة البيانات غير متاحة' }, { status: 503 })

  const snapshot = await adminDb.collection('blog').orderBy('date', 'desc').get()
  const posts = snapshot.docs.map((doc) => ({ ...doc.data(), id: doc.id }))
  return NextResponse.json(posts)
}

export async function POST(request: Request) {
  const session = await verifySession()
  if (!session) return NextResponse.json({ error: 'غير مصرح' }, { status: 401 })
  if (!adminDb) return NextResponse.json({ error: 'قاعدة البيانات غير متاحة' }, { status: 503 })

  try {
    const body = await request.json()
    const docRef = await adminDb.collection('blog').add({ ...body, date: new Date().toISOString().split('T')[0] })
    return NextResponse.json({ id: docRef.id, ...body }, { status: 201 })
  } catch {
    return NextResponse.json({ error: 'فشل إضافة المقال' }, { status: 500 })
  }
}
