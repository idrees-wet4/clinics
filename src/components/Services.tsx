"use client";

import { motion } from "framer-motion";
import Icon from "@/components/Icon";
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
          نقدم لكم أفضل الخدمات
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mx-auto mb-12 max-w-2xl text-gray-600"
        >
          أحدث تقنيات طب الأسنان بأيدي نخبة من الاستشاريين وبأسعار تنافسية
        </motion.p>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3"
        >
          {visible.map((s) => (
            <motion.div
              key={s.id}
              variants={item}
              whileHover={{ y: -5, transition: { duration: 0.2 } }}
              className="group relative cursor-pointer rounded-2xl border border-gray-100 bg-white p-8 text-center shadow-sm transition-shadow hover:shadow-xl"
            >
              {s.badge && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-primary px-4 py-1 text-xs font-bold text-white shadow">
                  {s.badge}
                </span>
              )}
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary-light transition-transform group-hover:scale-110">
                <Icon name={s.icon} size={28} className="text-primary" />
              </div>
              <h3 className="mb-3 text-xl font-bold text-gray-900">{s.title}</h3>
              <p className="leading-relaxed text-gray-600">{s.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
