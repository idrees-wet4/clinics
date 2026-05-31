"use client";

import { motion } from "framer-motion";
import Icon from "@/components/Icon";
import { featuredIn as fallbackFeatured } from "@/data/clinic";
import { useData } from "@/hooks/useData";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};
const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.3 } },
};

export default function FeaturedIn() {
  const featuredIn = useData("/api/featured-in", fallbackFeatured);
  const visible = featuredIn
    .filter(Boolean)
    .filter((f) => f && f.name);

  return (
    <section className="bg-gray-50 py-14">
      <div className="mx-auto max-w-6xl px-4 text-center">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mb-6 text-sm font-bold uppercase tracking-wider text-gray-400"
        >
          معتمدون وموثوقون من
        </motion.p>
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="flex flex-wrap items-center justify-center gap-6"
        >
          {visible.map((f) => (
            <motion.div
              key={f.name}
              variants={item}
              className="inline-flex items-center gap-2 rounded-lg bg-white px-5 py-3 shadow-sm"
            >
              <Icon name={f.icon} size={18} className="text-primary" />
              <span className="text-xs font-bold text-gray-600">{f.name}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
