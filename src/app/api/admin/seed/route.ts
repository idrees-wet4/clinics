import { NextResponse } from 'next/server'
import { adminDb } from '@/lib/firebase-admin'
import { verifySession } from '@/lib/session'

import { clinicInfo, insuranceProviders, clinicTimeline, beforeAfterData, whyChooseUs, featuredIn } from '@/data/clinic'
import { services } from '@/data/services'
import { doctors } from '@/data/doctors'
import { testimonials } from '@/data/testimonials'
import { faqs } from '@/data/faqs'
import { blogPosts } from '@/data/blog'

function stripId({ id, ...rest }: Record<string, unknown>): Record<string, unknown> {
  void id
  return rest
}

async function seedCollection(name: string, data: Record<string, unknown>[]) {
  if (!adminDb) return -2
  const colRef = adminDb.collection(name)

  const existing = await colRef.get()
  const batch = adminDb.batch()
  existing.docs.forEach((doc) => batch.delete(doc.ref))
  await batch.commit()

  let count = 0
  for (const item of data) {
    await colRef.add(stripId(item))
    count++
  }
  return count
}

export async function POST() {
  const session = await verifySession()
  if (!session) return NextResponse.json({ error: 'غير مصرح' }, { status: 401 })
  if (!adminDb) return NextResponse.json({ error: 'قاعدة البيانات غير متاحة' }, { status: 503 })

  try {
    const results: Record<string, number> = {}

    results['services'] = await seedCollection('services', services.map((s, i) => ({ ...s, order: i, active: true } as unknown as Record<string, unknown>)))
    results['doctors'] = await seedCollection('doctors', doctors.map((d) => ({ ...d, active: true } as unknown as Record<string, unknown>)))
    results['testimonials'] = await seedCollection('testimonials', testimonials.map((t) => ({ ...t, active: true } as unknown as Record<string, unknown>)))
    results['faqs'] = await seedCollection('faqs', faqs.map((f, i) => ({ ...f, order: i } as unknown as Record<string, unknown>)))
    results['blog'] = await seedCollection('blog', blogPosts as unknown as Record<string, unknown>[])
    results['insurance'] = await seedCollection('insurance', insuranceProviders.map((p, i) => ({ ...p, order: i } as unknown as Record<string, unknown>)))
    results['timeline'] = await seedCollection('timeline', clinicTimeline.map((e, i) => ({ ...e, order: i } as unknown as Record<string, unknown>)))
    results['beforeAfter'] = await seedCollection('beforeAfter', beforeAfterData.map((b, i) => ({ ...b, order: i } as unknown as Record<string, unknown>)))
    results['featuredIn'] = await seedCollection('featuredIn', featuredIn.map((f, i) => ({ ...f, order: i } as unknown as Record<string, unknown>)))

    const settingsCol = adminDb.collection('settings')
    const existingSettings = await settingsCol.get()
    const settingsBatch = adminDb.batch()
    existingSettings.docs.forEach((doc) => settingsBatch.delete(doc.ref))
    await settingsBatch.commit()

    const settingsData: Record<string, unknown> = { ...clinicInfo }
    for (const [key, value] of Object.entries(settingsData)) {
      await settingsCol.doc(key).set({ value })
    }
    await settingsCol.doc('whyChooseUs').set({ value: whyChooseUs })
    results['settings'] = Object.keys(settingsData).length + 1

    return NextResponse.json({ success: true, results })
  } catch (error) {
    console.error('Seed error:', error)
    return NextResponse.json({ error: 'فشل تعبئة البيانات' }, { status: 500 })
  }
}
