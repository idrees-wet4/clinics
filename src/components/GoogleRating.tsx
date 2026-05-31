"use client";

import { motion } from "framer-motion";
import Icon from "@/components/Icon";
import { clinicInfo as fallbackClinicInfo } from "@/data/clinic";
import { useData } from "@/hooks/useData";

export default function GoogleRating() {
  const clinicInfo = useData("/api/settings", fallbackClinicInfo);
  return (
    <section className="bg-white py-16">
      <div className="mx-auto max-w-4xl px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="overflow-hidden rounded-2xl border border-gray-100 bg-gradient-to-br from-yellow-50 to-white shadow-sm"
        >
          <div className="flex flex-col items-center gap-6 p-8 text-center md:flex-row md:text-right">
            <div className="flex shrink-0 flex-col items-center">
              <Icon name="Star" size={48} className="fill-yellow-400 text-yellow-400" />
              <span className="mt-1 text-sm font-bold text-gray-500">Google</span>
            </div>
            <div className="flex-1">
              <div className="mb-1 flex items-center justify-center gap-2 md:justify-start">
                <span className="text-3xl font-bold text-gray-900">{clinicInfo.ratingValue}</span>
                <span className="flex text-yellow-400">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Icon key={i} name="Star" size={18} className="fill-yellow-400 text-yellow-400" />
                  ))}
                </span>
              </div>
              <p className="text-sm font-medium text-gray-600">
                {clinicInfo.reviewCount} تقييماً موثّقاً على Google
              </p>
              <p className="mt-1 text-xs text-gray-400">
                &ldquo;أفضل عيادة أسنان في عمان&rdquo; - بناءً على آراء المرضى
              </p>
            </div>
            <div className="hidden items-center gap-2 rounded-xl bg-yellow-50 px-4 py-2 text-sm font-bold text-yellow-800 md:flex">
              <Icon name="BadgeCheck" size={16} />
              موثّق
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
