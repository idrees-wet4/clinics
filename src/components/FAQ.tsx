"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Icon from "@/components/Icon";
import { faqs as fallbackFaqs } from "@/data/faqs";
import { useData } from "@/hooks/useData";

export default function FAQ() {
  const faqs = useData("/api/faqs", fallbackFaqs);
  const visible = faqs
    .filter(Boolean)
    .filter((f) => f && f.question)
    .sort((a, b) => ((a as unknown as { order?: number }).order ?? 999) - ((b as unknown as { order?: number }).order ?? 999));
  const [openId, setOpenId] = useState<number | null>(null);

  return (
    <section id="faq" className="bg-sky-50 py-20 lg:py-28">
      <div className="mx-auto max-w-4xl px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-4 inline-block rounded-full bg-primary-light px-4 py-1.5 text-sm font-medium text-primary-dark"
        >
          الأسئلة الشائعة
        </motion.div>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-4 text-3xl font-bold text-gray-900 md:text-4xl"
        >
          إجابات لكل ما يخطر ببالك
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mx-auto mb-12 max-w-2xl text-gray-600"
        >
          نجيب على أكثر الأسئلة شيوعاً حول خدماتنا وعلاجات الأسنان
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-right"
        >
          {visible.map((faq) => (
            <div key={faq.id} className="mb-3 overflow-hidden rounded-2xl border border-gray-200 bg-white">
              <button
                onClick={() => setOpenId(openId === faq.id ? null : faq.id)}
                className="flex w-full items-center justify-between px-6 py-4 text-right transition hover:bg-gray-50"
              >
                <span className="text-sm font-bold text-gray-900">{faq.question}</span>
                <Icon
                  name="ChevronDown"
                  size={18}
                  className={`text-primary transition-transform duration-300 ${
                    openId === faq.id ? "rotate-180" : ""
                  }`}
                />
              </button>
              <AnimatePresence>
                {openId === faq.id && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="border-t border-gray-100 px-6 py-4">
                      <p className="leading-relaxed text-gray-600">{faq.answer}</p>
                      <span className="mt-2 inline-block rounded-full bg-primary-light px-3 py-1 text-xs font-medium text-primary-dark">
                        {faq.category}
                      </span>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
