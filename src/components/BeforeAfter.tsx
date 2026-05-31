"use client";

import { motion } from "framer-motion";
import Icon from "@/components/Icon";
import { beforeAfterData as fallbackBeforeAfter } from "@/data/clinic";
import { useData } from "@/hooks/useData";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};
const cardItem = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function BeforeAfter() {
  const beforeAfterData = useData("/api/before-after", fallbackBeforeAfter);
  const visible = beforeAfterData
    .filter(Boolean)
    .filter((item) => item && item.title)
    .sort((a, b) => ((a as unknown as { order?: number }).order ?? 999) - ((b as unknown as { order?: number }).order ?? 999));

  return (
    <section id="gallery" className="bg-sky-50 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-4 inline-block rounded-full bg-primary-light px-4 py-1.5 text-sm font-medium text-primary-dark"
        >
          نتائج المرضى
        </motion.div>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-4 text-3xl font-bold text-gray-900 md:text-4xl"
        >
          قبل وبعد
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mx-auto mb-12 max-w-2xl text-gray-600"
        >
          نتائج حقيقية لمرضانا بعد العلاج في عيادة سما
        </motion.p>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3"
        >
          {visible.map((item) => (
            <motion.div
              key={item.id}
              variants={cardItem}
              whileHover={{ y: -4 }}
              className="group overflow-hidden rounded-2xl bg-white shadow-sm transition-shadow hover:shadow-xl"
            >
              <div className="relative flex h-52 items-center justify-center bg-gradient-to-br from-primary-light to-sky-100">
                <div className="flex gap-0 overflow-hidden rounded-xl shadow-lg">
                  <div className="flex h-32 w-32 items-center justify-center bg-white text-gray-300">
                    <Icon name={item.icon} size={48} className="text-gray-300" />
                  </div>
                  <div className="flex h-32 w-32 items-center justify-center bg-primary text-white">
                    <Icon name={item.icon} size={48} className="text-white" />
                  </div>
                </div>
                <span className="absolute bottom-2 left-2 inline-flex items-center gap-1 rounded-full bg-black/60 px-2 py-0.5 text-xs text-white">
                  <Icon name="ArrowLeft" size={10} /> قبل / بعد <Icon name="ArrowRight" size={10} />
                </span>
              </div>
              <div className="p-5 text-right">
                <div className="mb-2 flex items-center justify-between">
                  <span className="rounded-full bg-primary-light px-2.5 py-0.5 text-xs font-medium text-primary-dark">
                    {item.treatment}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-green-100 px-2 py-0.5 text-xs font-medium text-green-700">
                    <Icon name="Star" size={10} className="fill-current" />
                    رضا {item.satisfaction}
                  </span>
                </div>
                <h4 className="mb-1 text-base font-bold text-gray-900">{item.title}</h4>
                <p className="text-xs text-gray-500">المدة: {item.duration}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
