"use client";

import { motion } from "framer-motion";
import Icon from "@/components/Icon";
import { clinicInfo } from "@/data/clinic";

export default function MapSection() {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-4 inline-block rounded-full bg-primary-light px-4 py-1.5 text-sm font-medium text-primary-dark"
        >
          موقعنا
        </motion.div>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-4 text-3xl font-bold text-gray-900 md:text-4xl"
        >
          تجدوننا في
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mx-auto mb-8 max-w-xl text-gray-600"
        >
          {clinicInfo.address} - {clinicInfo.nearbyLandmarks}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="overflow-hidden rounded-2xl shadow-lg"
        >
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3384.2472215240363!2d35.868301!3d31.973222!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x151ca15af5c193ad%3A0xcbf6827f105010c4!2sAmman!5e0!3m2!1sen!2sjo!4v1"
            width="100%"
            height="400"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="موقع عيادة سما للاسنان"
          />
        </motion.div>

        <div className="mt-6 flex flex-wrap justify-center gap-4 text-sm text-gray-500">
          <span className="inline-flex items-center gap-1">
            <Icon name="Car" size={16} />
            {clinicInfo.parkingAvailable ? "مواقف خاصة متوفرة" : ""}
          </span>
          <span className="inline-flex items-center gap-1">
            <Icon name="Accessibility" size={16} />
            {clinicInfo.accessibilityFeatures}
          </span>
          <span className="inline-flex items-center gap-1">
            <Icon name="MapPin" size={16} />
            {clinicInfo.addressShort}
          </span>
        </div>
      </div>
    </section>
  );
}
