"use client";

import { motion } from "framer-motion";
import Icon from "@/components/Icon";
import Image from "next/image";
import { clinicInfo as fallbackClinicInfo } from "@/data/clinic";
import { useData } from "@/hooks/useData";

const stats = [
  { value: "+5000", label: "مريض" },
  { value: "18", label: "سنة خبرة" },
  { value: "97%", label: "رضا عملاء" },
];

export default function Hero() {
  const clinicInfo = useData("/api/settings", fallbackClinicInfo);
  return (
    <section
      id="hero"
      className="relative min-h-screen overflow-hidden bg-gradient-to-br from-sky-50 via-white to-sky-50 pt-24"
    >
      <div className="absolute top-20 right-0 left-0 z-10 bg-gradient-to-l from-red-500/90 to-red-600/90 py-1.5 text-center text-xs font-bold text-white backdrop-blur-sm md:top-24">
        <Icon name="Siren" size={14} className="ml-1 inline" aria-hidden />
        خدمة طوارئ الأسنان على مدار الساعة - اتصل: {clinicInfo.emergencyPhone}
      </div>

      <div className="mx-auto flex min-h-[calc(100vh-6rem)] max-w-7xl flex-col items-center justify-center px-4 py-12 text-center lg:flex-row lg:text-right">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="flex-1"
        >
          <div className="mb-4 flex flex-wrap items-center justify-center gap-2 lg:justify-start">
            <motion.span
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-block rounded-full bg-primary-light px-4 py-1.5 text-sm font-medium text-primary-dark"
            >
              عيادة اسنان متكاملة في عمان
            </motion.span>
            <motion.span
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.25 }}
              className="inline-block rounded-full bg-amber-100 px-4 py-1.5 text-sm font-medium text-amber-700"
            >
              <Icon name="Sparkles" size={14} className="ml-1 inline" aria-hidden />
              استشارة مجانية
            </motion.span>
          </div>

          <h1 className="mb-6 text-4xl font-extrabold leading-tight text-gray-900 md:text-5xl lg:text-6xl">
            ابتسامتك <span className="text-primary">تستحق</span> الأفضل
          </h1>
          <p className="mx-auto mb-8 max-w-xl text-lg leading-relaxed text-gray-600 lg:mx-0">
            نقدم أحدث خدمات طب وتجميل الأسنان بأيدي نخبة من الاستشاريين.
            اهتمام شخصي، رعاية فائقة، وأسعار تنافسية لابتسامة مشرقة تدوم.
          </p>

          <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center lg:justify-start">
            <a
              href="#appointment"
              className="rounded-full bg-primary px-8 py-3.5 text-lg font-semibold text-white shadow-lg shadow-primary/30 transition hover:bg-primary-dark hover:shadow-xl"
            >
              احجز استشارة مجانية
            </a>
            <a
              href="#services"
              className="rounded-full border-2 border-primary px-8 py-3.5 text-lg font-semibold text-primary transition hover:bg-primary hover:text-white"
            >
              خدماتنا
            </a>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="mt-10 flex items-center justify-center gap-8 text-center lg:justify-start"
          >
            {stats.map((stat) => (
              <div key={stat.label}>
                <span className="text-2xl font-bold text-primary">{stat.value}</span>
                <p className="text-sm text-gray-500">{stat.label}</p>
              </div>
            ))}
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="mt-4 text-xs text-gray-400"
          >
            <Icon name="Clock3" size={12} className="ml-1 inline" aria-hidden />
            مواعيد محدودة هذا الأسبوع - احجز الآن
          </motion.p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="relative mt-10 flex-1 lg:mt-0"
        >
          <div className="relative mx-auto h-72 w-72 overflow-hidden rounded-2xl border-4 border-white bg-white shadow-2xl shadow-primary/10 md:h-96 md:w-96 lg:h-[420px] lg:w-[420px]">
            <Image
              src="/images/hero-clinic.webp"
              alt="عيادة سما لطب الأسنان"
              fill
              className="object-cover"
              sizes="(max-width:768px) 100vw, 50vw"
              priority
            />
          </div>
          <div className="mt-6 flex flex-wrap justify-center gap-2">
            <span className="inline-flex items-center gap-1 rounded-full bg-green-100 px-3 py-1 text-xs font-medium text-green-700">
              <Icon name="CheckCircle2" size={12} />
              معقم ومعتمد
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-blue-100 px-3 py-1 text-xs font-medium text-blue-700">
              <Icon name="CheckCircle2" size={12} />
              كوادر مؤهلة
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-purple-100 px-3 py-1 text-xs font-medium text-purple-700">
              <Icon name="CheckCircle2" size={12} />
              أحدث تقنيات
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-rose-100 px-3 py-1 text-xs font-medium text-rose-700">
              <Icon name="Siren" size={12} />
              طوارئ 24 ساعة
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

