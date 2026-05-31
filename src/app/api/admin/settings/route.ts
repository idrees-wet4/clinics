import { NextResponse } from 'next/server'
import { adminDb } from '@/lib/firebase-admin'
import { verifySession } from '@/lib/session'

export async function GET() {
  const session = await verifySession()
  if (!session) return NextResponse.json({ error: 'غير مصرح' }, { status: 401 })
  if (!adminDb) return NextResponse.json({ error: 'قاعدة البيانات غير متاحة' }, { status: 503 })

  const snapshot = await adminDb.collection('settings').get()
  const settings: Record<string, unknown> = {}
  snapshot.docs.forEach((doc) => {
    settings[doc.id] = doc.data().value
  })
  return NextResponse.json(settings)
}

export async function PUT(request: Request) {
  const session = await verifySession()
  if (!session) return NextResponse.json({ error: 'غير مصرح' }, { status: 401 })
  if (!adminDb) return NextResponse.json({ error: 'قاعدة البيانات غير متاحة' }, { status: 503 })

  try {
    const body = await request.json()
    const batch = adminDb.batch()

    for (const [key, value] of Object.entries(body)) {
      const ref = adminDb.collection('settings').doc(key)
      batch.set(ref, { value }, { merge: true })
    }

    await batch.commit()
    return NextResponse.json({ success: true })
  } catch {
    return NextResponse.json({ error: 'فشل تحديث الإعدادات' }, { status: 500 })
  }
}
