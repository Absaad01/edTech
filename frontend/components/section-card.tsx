'use client';

import { motion } from 'framer-motion';

export function SectionCard({ title, items }: { title: string; items: string[] }) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.35 }}
      className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900"
    >
      <h2 className="mb-4 text-2xl font-semibold">{title}</h2>
      <ul className="space-y-2 text-slate-600 dark:text-slate-300">
        {items.map((item) => (
          <li key={item} className="rounded-xl bg-slate-100 px-4 py-2 dark:bg-slate-800">
            {item}
          </li>
        ))}
      </ul>
    </motion.section>
  );
}
