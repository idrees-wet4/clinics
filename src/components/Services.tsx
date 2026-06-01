"use client";

import { motion } from "framer-motion";
import Icon from "@/components/Icon";
import Image from "next/image";
import { services as fallbackServices } from "@/data/services";
import { useData } from "@/hooks/useData";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function Services() {
  const services = useData("/api/services", fallbackServices);
  const visible = services
    .filter(Boolean)
    .filter((s) => s && s.title)
    .sort((a, b) => ((a as unknown as { order?: number }).order ?? 999) - ((b as unknown as { order?: number }).order ?? 999));

  return (
    <section id="services" className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-4 inline-block rounded-full bg-primary-light px-4 py-1.5 text-sm font-medium text-primary-dark"
        >
          خدماتنا
        </motion.div>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-4 text-3xl font-bold text-gray-900 md:text-4xl"
        >
          نقدم لكم أفضل الخدمات الطبية
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mx-auto mb-12 max-w-2xl text-gray-600"
        >
          رعاية طبية متكاملة بأحدث الأساليب والتقنيات العالمية وعلى أيدي نخبة من الأطباء الاستشاريين
        </motion.p>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3"
        >
          {visible.map((s) => {
            // Defensive Image Fallback & Keyword-based Auto-Mapping
            let imageSrc = "/images/service-general.webp";
            if (s.image?.trim()) {
              imageSrc = s.image;
            } else {
              const title = s.title || "";
              if (title.includes("عام") || title.includes("العام") || title.includes("General")) {
                imageSrc = "/images/service-general.webp";
              } else if (title.includes("أطفال") || title.includes("الأطفال") || title.includes("Pediatric")) {
                imageSrc = "/images/service-pediatric.webp";
              } else if (title.includes("أسنان") || title.includes("الأسنان") || title.includes("Dental") || title.includes("Dentistry")) {
                imageSrc = "/images/service-dental.webp";
              } else if (title.includes("نسائية") || title.includes("توليد") || title.includes("المرأة") || title.includes("Women") || title.includes("النسائية")) {
                imageSrc = "/images/service-women.webp";
              } else if (title.includes("طوارئ") || title.includes("الطوارئ") || title.includes("Emergency")) {
                imageSrc = "/images/service-emergency.webp";
              }
            }

            return (
              <motion.div
                key={s.id}
                variants={item}
                whileHover={{ y: -6, transition: { duration: 0.2 } }}
                className="group relative cursor-pointer overflow-hidden rounded-2xl border border-gray-100 bg-white text-right shadow-sm transition-shadow hover:shadow-xl"
              >
                <div className="relative h-48 w-full overflow-hidden">
                  <Image
                    src={imageSrc}
                    alt={s.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width:768px) 100vw, 50vw"
                  />
                {s.badge && (
                  <span className="absolute top-4 left-4 rounded-full bg-primary px-3 py-1 text-xs font-bold text-white shadow">
                    {s.badge}
                  </span>
                )}
              </div>
              <div className="p-6">
                <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-primary-light text-primary">
                  <Icon name={s.icon} size={20} />
                </div>
                <h3 className="mb-2 text-xl font-bold text-gray-900">{s.title}</h3>
                <p className="text-sm leading-relaxed text-gray-600">{s.desc}</p>
              </div>
            </motion.div>
          )
        })}
        </motion.div>
      </div>
    </section>
  );
}

