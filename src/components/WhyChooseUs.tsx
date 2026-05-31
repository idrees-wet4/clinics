"use client";

import { motion } from "framer-motion";
import Icon from "@/components/Icon";
import { whyChooseUs as fallbackWhyChooseUs } from "@/data/clinic";
import { useData } from "@/hooks/useData";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};
const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function WhyChooseUs() {
  const whyChooseUs = useData("/api/why-choose-us", fallbackWhyChooseUs);
  const visible = whyChooseUs
    .filter(Boolean)
    .filter((w) => w && w.title);

  return (
    <section className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-4 inline-block rounded-full bg-primary-light px-4 py-1.5 text-sm font-medium text-primary-dark"
        >
          لماذا يختاروننا
        </motion.div>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-4 text-3xl font-bold text-gray-900 md:text-4xl"
        >
          لماذا يثق بنا آلاف المرضى؟
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mx-auto mb-12 max-w-2xl text-gray-600"
        >
          أكثر من 15 عاماً من الخبرة والتميز في طب وتجميل الأسنان
        </motion.p>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3"
        >
          {visible.map((w) => (
            <motion.div
              key={w.title}
              variants={item}
              whileHover={{ y: -4 }}
              className="rounded-2xl border border-gray-100 bg-white p-8 text-center shadow-sm transition-shadow hover:shadow-lg"
            >
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary-light">
                <Icon name={w.icon} size={28} className="text-primary" />
              </div>
              <h3 className="mb-3 text-lg font-bold text-gray-900">{w.title}</h3>
              <p className="leading-relaxed text-gray-600">{w.desc}</p>
            </motion.div>
          ))}
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-10 text-sm text-gray-500"
        >
          <Icon name="Clock3" size={14} className="ml-1 inline" aria-hidden />
          المواعيد المتاحة هذا الأسبوع محدودة - احجز استشارتك المجانية الآن
        </motion.p>
      </div>
    </section>
  );
}
