"use client";

import { motion } from "framer-motion";
import Icon from "@/components/Icon";
import Image from "next/image";
import { doctors as fallbackDoctors } from "@/data/doctors";
import { useData } from "@/hooks/useData";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};

const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function Doctors() {
  const doctors = useData("/api/doctors", fallbackDoctors);
  const visible = doctors
    .filter(Boolean)
    .filter((d) => d && d.name);

  return (
    <section id="doctors" className="bg-sky-50 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-4 inline-block rounded-full bg-primary-light px-4 py-1.5 text-sm font-medium text-primary-dark"
        >
          فريقنا الطبي
        </motion.div>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-4 text-3xl font-bold text-gray-900 md:text-4xl"
        >
          نخبة من الاستشاريين
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mx-auto mb-12 max-w-2xl text-gray-600"
        >
          كوادر طبية مؤهلة بأعلى الشهادات والخبرات لرعاية ابتسامتك
        </motion.p>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4"
        >
          {visible.map((d) => (
            <motion.div
              key={d.id}
              variants={item}
              whileHover={{ y: -5 }}
              className="rounded-2xl bg-white p-6 text-center shadow-sm transition-shadow hover:shadow-xl"
            >
              <div className="relative mx-auto mb-4 flex h-24 w-24 items-center justify-center overflow-hidden rounded-full bg-gradient-to-br from-primary-light to-sky-100 shadow-inner">
                {d.image ? (
                  <Image
                    src={d.image}
                    alt={d.name}
                    fill
                    className="object-cover"
                    sizes="(max-width:768px) 100vw, 50vw"
                  />
                ) : (
                  <Icon name={d.icon} size={36} className="text-primary" />
                )}
              </div>
              <h3 className="mb-1 text-lg font-bold text-gray-900">{d.name}</h3>
              <p className="mb-1 text-sm font-medium text-primary">{d.title}</p>
              <p className="mb-4 text-xs leading-relaxed text-gray-500">{d.bio}</p>
              <p className="mb-3 text-xs font-bold text-gray-400">
                خبرة: <span className="text-primary">{d.experience}</span>
              </p>
              <div className="flex flex-wrap justify-center gap-1.5">
                {d.specialties.map((s) => (
                  <span
                    key={s}
                    className="rounded-full bg-primary-light px-2.5 py-1 text-xs font-medium text-primary-dark"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

