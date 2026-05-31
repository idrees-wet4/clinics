import { adminDb } from "@/lib/firebase-admin"
import Icon from "@/components/Icon"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "الأطباء",
  description: "نخبة من أطباء الأسنان الاستشاريين في عيادة سما - خبرات واسعة في زراعة الأسنان، التقويم، التجميل، والعلاج",
}

interface Doctor {
  name: string
  title: string
  bio: string
  icon: string
  experience: string
  specialties: string[]
  active: boolean
}

async function getDoctors(): Promise<Doctor[]> {
  if (!adminDb) return []
  try {
    const snapshot = await adminDb.collection("doctors").get()
    return snapshot.docs.map((doc) => doc.data() as Doctor).filter((d) => d.active)
  } catch {
    return []
  }
}

export default async function DoctorsPage() {
  const doctors = await getDoctors()

  return (
    <section className="bg-gradient-to-b from-white to-sky-50 px-4 py-16 md:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 text-center">
          <h1 className="mb-4 text-3xl font-bold text-gray-900 md:text-4xl">فريقنا الطبي</h1>
          <p className="mx-auto max-w-2xl text-gray-600">
            نخبة من أطباء الأسنان الاستشاريين ذوي الخبرات الواسعة في مختلف تخصصات طب الأسنان
          </p>
        </div>

        {doctors.length === 0 ? (
          <p className="text-center text-gray-400">لا يوجد أطباء متاحون حالياً</p>
        ) : (
          <div className="grid gap-8 justify-center grid-cols-[repeat(auto-fill,minmax(300px,1fr))]">
            {doctors.map((doctor, i) => (
              <div
                key={i}
                className="flex gap-6 rounded-2xl bg-white p-6 shadow-md transition-all hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-sky-100 text-sky-600">
                  <Icon name={doctor.icon} className="h-10 w-10" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900">{doctor.name}</h3>
                  <p className="text-sm text-sky-600">{doctor.title}</p>
                  {doctor.experience && (
                    <p className="mt-1 text-xs text-gray-400">{doctor.experience}</p>
                  )}
                  <p className="mt-2 text-sm leading-relaxed text-gray-600">{doctor.bio}</p>
                  {doctor.specialties.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-2">
                      {doctor.specialties.map((s) => (
                        <span key={s} className="rounded-full bg-sky-50 px-3 py-1 text-xs text-sky-700">
                          {s}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
