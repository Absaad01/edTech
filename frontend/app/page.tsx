'use client';

import { Navbar } from '@/components/navbar';
import { SectionCard } from '@/components/section-card';
import { useLanguage } from '@/contexts/language-context';
import { motion } from 'framer-motion';

const featured = ['React Mastery', 'Backend Engineering with Node.js', 'Digital Freelancing Toolkit'];
const whyLearn = ['Bilingual Delivery (English + Hausa)', 'Project-based curriculum', 'Certificates and mentorship'];
const testimonials = ['“Very practical and clear lessons.”', '“Hausa explanations made it easier.”', '“Best value for career growth.”'];
const pricing = ['Monthly: ₦5,000 / month', 'Yearly: ₦50,000 / year (billed monthly)', 'Full access + resources + certificates'];

export default function HomePage() {
  const { t } = useLanguage();

  return (
    <main>
      <Navbar />
      <section className="section text-center">
        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="bg-gradient-to-r from-brand-600 to-blue-500 bg-clip-text text-4xl font-extrabold text-transparent md:text-6xl"
        >
          {t.headline}
        </motion.h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-600 dark:text-slate-300">{t.subtext}</p>
        <div className="mt-8 flex justify-center gap-3">
          <button className="rounded-xl bg-brand-600 px-5 py-3 font-semibold text-white">{t.startLearning}</button>
          <button className="rounded-xl border border-slate-300 px-5 py-3 font-semibold dark:border-slate-700">{t.browseCourses}</button>
        </div>
      </section>
      <div className="section grid gap-6 md:grid-cols-2">
        <SectionCard title={t.featured} items={featured} />
        <SectionCard title={t.why} items={whyLearn} />
        <SectionCard title={t.testimonials} items={testimonials} />
        <SectionCard title={t.pricing} items={pricing} />
      </div>
      <section className="section">
        <h2 className="mb-4 text-2xl font-semibold">{t.youtube}</h2>
        <div className="aspect-video overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800">
          <iframe
            loading="lazy"
            className="h-full w-full"
            src="https://www.youtube.com/embed?listType=user_uploads&list=AsSiddeeqSoftware"
            title="As-Siddeeq Software videos"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          />
        </div>
      </section>
      <footer className="border-t border-slate-200 py-8 text-center text-sm dark:border-slate-800">
        © {new Date().getFullYear()} As-Siddeeq Software · Hausa + English Tech Education
      </footer>
    </main>
  );
}
