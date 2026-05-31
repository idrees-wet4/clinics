"use client";

import { motion, AnimatePresence } from "framer-motion";
import Icon from "@/components/Icon";
import { services } from "@/data/services";
import { useState } from "react";

interface FormState {
  name: string;
  phone: string;
  service: string;
  date: string;
  time: string;
  message: string;
}

const initialForm: FormState = {
  name: "",
  phone: "",
  service: "",
  date: "",
  time: "",
  message: "",
};

const timeSlots = [
  "09:00 - 10:00",
  "10:00 - 11:00",
  "11:00 - 12:00",
  "12:00 - 13:00",
  "13:00 - 14:00",
  "16:00 - 17:00",
  "17:00 - 18:00",
  "18:00 - 19:00",
  "19:00 - 20:00",
];

export default function Appointment() {
  const [form, setForm] = useState<FormState>(initialForm);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const update = (field: keyof FormState, value: string) =>
    setForm((prev) => ({ ...prev, [field]: value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    try {
      const res = await fetch("/api/appointment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error("Network error");
      setStatus("success");
      setForm(initialForm);
      setTimeout(() => setStatus("idle"), 5000);
    } catch {
      setStatus("error");
      setTimeout(() => setStatus("idle"), 4000);
    }
  };

  const inputClass =
    "w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-right text-gray-900 outline-none transition focus:border-primary focus:bg-white focus:ring-2 focus:ring-primary/20";

  return (
    <section id="appointment" className="bg-gradient-to-bl from-sky-50 via-white to-sky-50 py-20 lg:py-28">
      <div className="mx-auto max-w-4xl px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-4 inline-block rounded-full bg-primary-light px-4 py-1.5 text-sm font-medium text-primary-dark"
        >
          حجز موعد
        </motion.div>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-4 text-3xl font-bold text-gray-900 md:text-4xl"
        >
          احجز موعدك بكل سهولة
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mx-auto mb-10 max-w-2xl text-gray-600"
        >
          استشارة مجانية - املأ النموذج وسنتصل بك خلال 24 ساعة
        </motion.p>

        <AnimatePresence mode="wait">
          {status === "success" ? (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="mx-auto max-w-md rounded-2xl bg-green-50 p-10"
            >
              <Icon name="CheckCircle2" size={56} className="mx-auto mb-4 text-green-500" />
              <p className="text-2xl font-bold text-green-700">تم إرسال طلبك بنجاح!</p>
              <p className="mt-2 text-green-600">سنقوم بالاتصال بك لتأكيد الموعد</p>
            </motion.div>
          ) : status === "error" ? (
            <motion.div
              key="error"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="mx-auto max-w-md rounded-2xl bg-red-50 p-10"
            >
              <Icon name="Siren" size={56} className="mx-auto mb-4 text-red-500" />
              <p className="text-2xl font-bold text-red-700">حدث خطأ!</p>
              <p className="mt-2 text-red-600">يرجى المحاولة لاحقاً أو الاتصال بنا مباشرة</p>
            </motion.div>
          ) : (
            <motion.form
              key="form"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              onSubmit={handleSubmit}
              className="mx-auto max-w-2xl rounded-2xl bg-white p-8 shadow-lg"
            >
              <div className="grid gap-6 md:grid-cols-2">
                <div className="text-right">
                  <label htmlFor="fullname" className="mb-2 block text-sm font-bold text-gray-700">
                    الاسم الكامل <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="fullname"
                    name="fullname"
                    required
                    value={form.name}
                    onChange={(e) => update("name", e.target.value)}
                    className={inputClass}
                    placeholder="أدخل اسمك"
                  />
                </div>
                <div className="text-right">
                  <label htmlFor="phone" className="mb-2 block text-sm font-bold text-gray-700">
                    رقم الجوال <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    required
                    type="tel"
                    value={form.phone}
                    onChange={(e) => update("phone", e.target.value)}
                    className={inputClass}
                    placeholder="07xxxxxxxx"
                    pattern="07[0-9]{8}"
                    title="يرجى إدخال رقم أردني صحيح: 07xxxxxxxx"
                  />
                </div>
                <div className="text-right">
                  <label htmlFor="service" className="mb-2 block text-sm font-bold text-gray-700">الخدمة المطلوبة</label>
                  <select
                    id="service"
                    name="service"
                    value={form.service}
                    onChange={(e) => update("service", e.target.value)}
                    className={inputClass}
                  >
                    <option value="">اختر الخدمة...</option>
                    {services.map((s) => (
                      <option key={s.id} value={s.title}>
                        {s.title}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="text-right">
                  <label htmlFor="date" className="mb-2 block text-sm font-bold text-gray-700">
                    التاريخ المفضل <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="date"
                    name="date"
                    type="date"
                    required
                    value={form.date}
                    onChange={(e) => update("date", e.target.value)}
                    className={inputClass}
                  />
                </div>
                <div className="text-right">
                  <label htmlFor="time" className="mb-2 block text-sm font-bold text-gray-700">الوقت المفضل</label>
                  <select
                    id="time"
                    name="time"
                    value={form.time}
                    onChange={(e) => update("time", e.target.value)}
                    className={inputClass}
                  >
                    <option value="">اختر الوقت...</option>
                    {timeSlots.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="mt-6 text-right">
                <label htmlFor="message" className="mb-2 block text-sm font-bold text-gray-700">ملاحظات (اختياري)</label>
                <textarea
                  id="message"
                  name="message"
                  rows={3}
                  value={form.message}
                  onChange={(e) => update("message", e.target.value)}
                  className={inputClass}
                  placeholder="أي ملاحظات إضافية..."
                />
              </div>
              <motion.button
                type="submit"
                disabled={status === "loading"}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="mt-8 w-full rounded-full bg-primary px-8 py-3.5 text-lg font-bold text-white shadow-lg shadow-primary/30 transition hover:bg-primary-dark disabled:cursor-not-allowed disabled:opacity-60"
              >
                {status === "loading" ? (
                  <span className="flex items-center justify-center gap-2">
                    <svg className="h-5 w-5 animate-spin" viewBox="0 0 24 24" fill="none">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                    </svg>
                    جاري الإرسال...
                  </span>
                ) : (
                  "إرسال طلب الحجز"
                )}
              </motion.button>
            </motion.form>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
