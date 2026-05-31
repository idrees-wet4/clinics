import { NextResponse } from 'next/server'
import { adminDb } from '@/lib/firebase-admin'
import { verifySession } from '@/lib/session'

export async function PUT(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const session = await verifySession()
  if (!session) return NextResponse.json({ error: 'غير مصرح' }, { status: 401 })
  if (!adminDb) return NextResponse.json({ error: 'قاعدة البيانات غير متاحة' }, { status: 503 })

  try {
    const { id } = await params
    const body = await request.json()
    await adminDb.collection('testimonials').doc(id).set(body, { merge: true })
    return NextResponse.json({ id, ...body })
  } catch {
    return NextResponse.json({ error: 'فشل تحديث الرأي' }, { status: 500 })
  }
}

export async function DELETE(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const session = await verifySession()
  if (!session) return NextResponse.json({ error: 'غير مصرح' }, { status: 401 })
  if (!adminDb) return NextResponse.json({ error: 'قاعدة البيانات غير متاحة' }, { status: 503 })

  try {
    const { id } = await params
    await adminDb.collection('testimonials').doc(id).delete()
    return NextResponse.json({ success: true })
  } catch {
    return NextResponse.json({ error: 'فشل حذف الرأي' }, { status: 500 })
  }
}
