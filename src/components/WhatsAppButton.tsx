"use client";

import { motion } from "framer-motion";
import Icon from "@/components/Icon";
import { clinicInfo } from "@/data/clinic";

export default function WhatsAppButton() {
  return (
    <motion.a
      href={`https://wa.me/${clinicInfo.whatsapp}`}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      whileHover={{ scale: 1.1 }}
      className="fixed bottom-24 left-4 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-green-500 text-white shadow-lg shadow-green-500/30 transition-shadow hover:shadow-xl hover:shadow-green-500/40 md:bottom-6"
      aria-label="تواصل عبر واتساب"
    >
      <Icon name="MessageCircle" size={28} />
    </motion.a>
  );
}

