"use client";

import { motion } from "framer-motion";
import Icon from "@/components/Icon";
import { insuranceProviders as fallbackInsurance } from "@/data/clinic";
import { useData } from "@/hooks/useData";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06 } },
};
const item = {
  hidden: { opacity: 0, scale: 0.9 },
  show: { opacity: 1, scale: 1, transition: { duration: 0.3 } },
};

export default function InsuranceSection() {
  const insuranceProviders = useData("/api/insurance", fallbackInsurance);
  const visible = insuranceProviders
    .filter(Boolean)
    .filter((ins) => ins && ins.name);

  return (
    <section className="bg-sky-50 py-16">
      <div className="mx-auto max-w-7xl px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-4 inline-block rounded-full bg-primary-light px-4 py-1.5 text-sm font-medium text-primary-dark"
        >
          التأمين الصحي
        </motion.div>
        <motion.h3
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-3 text-2xl font-bold text-gray-900"
        >
          نتعامل مع جميع شركات التأمين
        </motion.h3>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mx-auto mb-8 max-w-xl text-gray-600"
        >
          يمكنك الاستفادة من تغطية تأمينك الصحي لعلاج أسنانك. فريقنا يساعدك في إجراءات المطالبة.
        </motion.p>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="flex flex-wrap items-center justify-center gap-4"
        >
          {visible.map((ins) => (
            <motion.div
              key={ins.id}
              variants={item}
              className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 shadow-sm transition-shadow hover:shadow-md"
            >
              <Icon name={ins.icon} size={20} className="text-primary" />
              <span className="text-sm font-bold text-gray-800">{ins.name}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
