"use client";

import { motion } from "framer-motion";
import Icon from "@/components/Icon";

const badges = [
  { icon: "Tooth", label: "زراعة أسنان" },
  { icon: "Sparkles", label: "تبييض احترافي" },
  { icon: "Smile", label: "تقويم أسنان" },
  { icon: "Crown", label: "ابتسامة هوليود" },
  { icon: "HeartPulse", label: "علاج عصب" },
  { icon: "ScanLine", label: "أشعة تشخيصية" },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.05 } },
};
const item = {
  hidden: { opacity: 0, scale: 0.8 },
  show: { opacity: 1, scale: 1 },
};

export default function TrustBadges() {
  return (
    <section className="bg-gradient-to-br from-sky-50 to-white py-12">
      <div className="mx-auto max-w-6xl px-4">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mb-6 text-center text-sm font-bold uppercase tracking-wider text-gray-400"
        >
          موثوقون في
        </motion.p>
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-3"
        >
          {badges.map((b) => (
            <motion.div
              key={b.label}
              variants={item}
              className="inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white/70 px-4 py-2 shadow-sm backdrop-blur-sm transition-shadow hover:shadow-md"
            >
              <Icon name={b.icon} size={16} className="text-primary" />
              <span className="text-sm font-bold text-gray-700">{b.label}</span>
            </motion.div>
          ))}
        </motion.div>
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-6 flex flex-wrap justify-center gap-4 text-xs text-gray-500"
        >
          <span className="inline-flex items-center gap-1">
            <Icon name="CheckCircle2" size={12} className="text-green-500" />
            طاقم طبي معتمد
          </span>
          <span className="inline-flex items-center gap-1">
            <Icon name="CheckCircle2" size={12} className="text-green-500" />
            تعقيم متكامل
          </span>
          <span className="inline-flex items-center gap-1">
            <Icon name="CheckCircle2" size={12} className="text-green-500" />
            أحدث التقنيات
          </span>
          <span className="inline-flex items-center gap-1">
            <Icon name="CheckCircle2" size={12} className="text-green-500" />
            ضمان على جميع العلاجات
          </span>
        </motion.div>
      </div>
    </section>
  );
}
