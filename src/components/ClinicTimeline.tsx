"use client";

import { motion } from "framer-motion";
import { clinicTimeline as fallbackTimeline } from "@/data/clinic";
import { useData } from "@/hooks/useData";

export default function ClinicTimeline() {
  const clinicTimeline = useData("/api/timeline", fallbackTimeline);
  const visible = clinicTimeline
    .filter(Boolean)
    .filter((e) => e && e.year)
    .sort((a, b) => ((a as unknown as { order?: number }).order ?? 999) - ((b as unknown as { order?: number }).order ?? 999));

  return (
    <section className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-5xl px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-4 inline-block rounded-full bg-primary-light px-4 py-1.5 text-sm font-medium text-primary-dark"
        >
          مسيرتنا
        </motion.div>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-4 text-3xl font-bold text-gray-900 md:text-4xl"
        >
          أكثر من 15 عاماً من التميز
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mx-auto mb-14 max-w-2xl text-gray-600"
        >
          رحلة عطاء مستمرة منذ عام 2008
        </motion.p>

        <div className="relative">
          <div className="absolute right-1/2 top-0 h-full w-0.5 -translate-x-1/2 bg-primary-light md:block hidden" />
          <div className="flex flex-col gap-10">
            {visible.map((event, i) => (
              <motion.div
                key={event.year}
                initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className={`relative flex flex-col items-center md:flex-row ${
                  i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                } gap-4 md:gap-8`}
              >
                <div className={`flex-1 text-center ${i % 2 === 0 ? "md:text-left" : "md:text-right"}`}>
                  <span className="text-sm font-bold text-primary">{event.year}</span>
                  <h4 className="mt-1 text-lg font-bold text-gray-900">{event.title}</h4>
                  <p className="mt-1 text-sm leading-relaxed text-gray-600">{event.desc}</p>
                </div>
                <div className="z-10 flex h-10 w-10 items-center justify-center rounded-full bg-primary text-sm font-bold text-white shadow-md">
                  {event.year.slice(2)}
                </div>
                <div className="flex-1" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
