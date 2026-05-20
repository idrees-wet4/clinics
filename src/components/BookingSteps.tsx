"use client";

import { motion } from "framer-motion";
import Icon from "@/components/Icon";

const steps = [
  {
    icon: "Phone",
    title: "تواصل معنا",
    desc: "اتصل بنا أو أرسل واتساب أو املأ نموذج الحجز الإلكتروني. فريقنا يرد خلال ساعات.",
  },
  {
    icon: "Stethoscope",
    title: "استشارة مجانية",
    desc: "احصل على فحص أولي مجاني مع أحد استشاريينا لتقييم حالتك ومناقشة خيارات العلاج.",
  },
  {
    icon: "Sparkles",
    title: "ابدأ العلاج",
    desc: "بعد وضع الخطة العلاجية المناسبة، نبدأ رحلة علاجك باهتمام ورعاية كاملة.",
  },
];

export default function BookingSteps() {
  return (
    <section className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-4 inline-block rounded-full bg-primary-light px-4 py-1.5 text-sm font-medium text-primary-dark"
        >
          خطوات الحجز
        </motion.div>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-4 text-3xl font-bold text-gray-900 md:text-4xl"
        >
          كيف تحجز موعدك؟
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mx-auto mb-12 max-w-xl text-gray-600"
        >
          3 خطوات بسيطة لابتسامة أحلامك
        </motion.p>

        <div className="grid gap-8 md:grid-cols-3">
          {steps.map((step, i) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="relative rounded-2xl border border-gray-100 bg-white p-8 shadow-sm"
            >
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary-light">
                <Icon name={step.icon} size={28} className="text-primary" />
              </div>
              <div className="absolute -top-3 right-1/2 flex h-7 w-7 translate-x-1/2 items-center justify-center rounded-full bg-primary text-xs font-bold text-white">
                {i + 1}
              </div>
              <h3 className="mb-2 text-lg font-bold text-gray-900">{step.title}</h3>
              <p className="text-sm leading-relaxed text-gray-600">{step.desc}</p>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-10 text-sm text-gray-500"
        >
          <Icon name="Lock" size={14} className="ml-1 inline" aria-hidden />
          معلوماتك آمنة ومشفرة بالكامل
        </motion.p>
      </div>
    </section>
  );
}
