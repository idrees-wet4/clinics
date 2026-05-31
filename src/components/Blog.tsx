"use client";

import { motion } from "framer-motion";
import Icon from "@/components/Icon";
import { blogPosts as fallbackPosts } from "@/data/blog";
import { useData } from "@/hooks/useData";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function Blog() {
  const blogPosts = useData("/api/blog", fallbackPosts);
  const visiblePosts = blogPosts
    .filter(Boolean)
    .filter((post) => post && post.title)
    .sort((a, b) => {
      const aDate = a.date ?? "";
      const bDate = b.date ?? "";
      return bDate.localeCompare(aDate);
    });

  return (
    <section id="blog" className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-4 inline-block rounded-full bg-primary-light px-4 py-1.5 text-sm font-medium text-primary-dark"
        >
          المقالات
        </motion.div>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-4 text-3xl font-bold text-gray-900 md:text-4xl"
        >
          أحدث المقالات الطبية
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mx-auto mb-12 max-w-2xl text-gray-600"
        >
          مقالات طبية موثوقة لتعزيز معرفتك بصحة أسنانك
        </motion.p>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3"
        >
          {visiblePosts.map((post) => (
            <motion.div
              key={post.id}
              variants={item}
              whileHover={{ y: -4 }}
              className="group cursor-pointer rounded-2xl border border-gray-100 bg-white p-6 text-right shadow-sm transition-shadow hover:shadow-xl"
            >
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary-light">
                <Icon name={post.icon} size={24} className="text-primary" />
              </div>
              <div className="mb-2 flex items-center gap-2 text-xs text-gray-400">
                <span className="rounded-full bg-primary-light px-2.5 py-0.5 text-xs font-medium text-primary-dark">
                  {post.category}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Icon name="Clock3" size={10} />
                  {post.readTime}
                </span>
              </div>
              <h3 className="mb-2 text-lg font-bold text-gray-900 transition-colors group-hover:text-primary">
                {post.title}
              </h3>
              <p className="mb-4 text-sm leading-relaxed text-gray-600">
                {post.excerpt}
              </p>
              <span className="inline-flex items-center gap-1 text-sm font-semibold text-primary">
                اقرأ المزيد
                <Icon name="ArrowLeft" size={14} />
              </span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
