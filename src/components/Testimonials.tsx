"use client";

import { motion } from "framer-motion";
import Icon from "@/components/Icon";
import { testimonials as fallbackTestimonials } from "@/data/testimonials";
import { useData } from "@/hooks/useData";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function Testimonials() {
  const testimonials = useData("/api/testimonials", fallbackTestimonials);
  const visible = testimonials
    .filter(Boolean)
    .filter((t) => t && t.name);

  return (
    <section id="testimonials" className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-4 inline-block rounded-full bg-primary-light px-4 py-1.5 text-sm font-medium text-primary-dark"
        >
          آراء المرضى
        </motion.div>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-4 text-3xl font-bold text-gray-900 md:text-4xl"
        >
          ماذا قالوا عنا
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mx-auto mb-12 max-w-2xl text-gray-600"
        >
          آراء حقيقية من مرضانا الذين وثقوا بنا
        </motion.p>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3"
        >
          {visible.map((t) => (
            <motion.div
              key={t.id}
              variants={item}
              whileHover={{ y: -3 }}
              className="flex flex-col rounded-2xl border border-gray-100 bg-white p-6 text-right shadow-sm transition-shadow hover:shadow-lg"
            >
              <div className="mb-1 flex items-center justify-between">
                <span className="text-xs text-gray-400">{t.date}</span>
                <div className="flex text-yellow-400">
                  {Array.from({ length: t.stars }, (_, i) => (
                    <Icon key={i} name="Star" size={14} className="fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
              </div>
              <p className="mb-4 flex-1 leading-relaxed text-gray-600">
                &ldquo;{t.text}&rdquo;
              </p>
              <div className="flex items-center gap-3 border-t border-gray-50 pt-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-primary to-sky-400">
                  <Icon name="UserCircle" size={20} className="text-white" />
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold text-gray-900">{t.name}</p>
                  <p className="text-xs text-primary">{t.service}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
