import { adminDb } from "@/lib/firebase-admin"
import Icon from "@/components/Icon"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "خدماتنا",
  description: "خدمات طب الأسنان في عيادة سما - زراعة أسنان، تقويم، تبييض، حشوات تجميلية، وخدمات أخرى بأحدث التقنيات",
}

interface Service {
  title: string
  desc: string
  icon: string
  badge?: string
  order: number
  active: boolean
}

async function getServices(): Promise<Service[]> {
  if (!adminDb) return []
  try {
    const snapshot = await adminDb.collection("services").orderBy("order", "asc").get()
    return snapshot.docs.map((doc) => doc.data() as Service).filter((s) => s.active)
  } catch {
    return []
  }
}

export default async function ServicesPage() {
  const services = await getServices()

  return (
    <section className="bg-gradient-to-b from-white to-sky-50 px-4 py-16 md:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 text-center">
          <h1 className="mb-4 text-3xl font-bold text-gray-900 md:text-4xl">خدماتنا</h1>
          <p className="mx-auto max-w-2xl text-gray-600">
            نقدم في عيادة سما مجموعة متكاملة من خدمات طب الأسنان بأحدث التقنيات وعلى أيدي نخبة من الاستشاريين
          </p>
        </div>

        {services.length === 0 ? (
          <p className="text-center text-gray-400">لا توجد خدمات متاحة حالياً</p>
        ) : (
          <div className="grid gap-6 justify-center grid-cols-[repeat(auto-fill,minmax(280px,1fr))]">
            {services.map((service, i) => (
              <div
                key={i}
                className="group rounded-2xl bg-white p-6 shadow-md transition-all hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-sky-100 text-sky-600 transition-colors group-hover:bg-sky-600 group-hover:text-white">
                  <Icon name={service.icon} className="h-7 w-7" />
                </div>
                <h3 className="mb-2 text-lg font-bold text-gray-900">{service.title}</h3>
                <p className="text-sm leading-relaxed text-gray-600">{service.desc}</p>
                {service.badge && (
                  <span className="mt-3 inline-block rounded-full bg-amber-50 px-3 py-1 text-xs font-medium text-amber-700">
                    {service.badge}
                  </span>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
