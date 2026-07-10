"use client";

import { motion } from "framer-motion";

const ACCENT = "text-[#0071e3] dark:text-[#2997ff]";
const MUTED = "text-[#6e6e73] dark:text-[#86868b]";

export default function AnimatedHero({
  name,
  tagline,
  paragraph,
}: {
  name: string;
  tagline: string;
  paragraph: string;
}) {
  const stagger = {
    hidden: {},
    show: { transition: { staggerChildren: 0.12, delayChildren: 0.05 } },
  };
  const rise = {
    hidden: { opacity: 0, y: 16 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as const } },
  };

  return (
    <motion.section
      variants={stagger}
      initial="hidden"
      animate="show"
      className="mb-14 rounded-[28px] bg-white/55 p-8 shadow-[0_8px_40px_-16px_rgba(0,0,0,0.15)] backdrop-blur-2xl backdrop-saturate-150 dark:bg-white/[0.04] dark:shadow-[0_8px_40px_-16px_rgba(0,0,0,0.7)] sm:p-10"
    >
      <motion.h1 variants={rise} className="text-4xl font-semibold tracking-tight text-[#1d1d1f] dark:text-[#f5f5f7] sm:text-5xl">
        {name}
      </motion.h1>
      <motion.p variants={rise} className={`mt-3 text-xl font-medium ${ACCENT}`}>
        {tagline}
      </motion.p>
      <motion.p variants={rise} className={`mt-4 max-w-xl whitespace-pre-line text-base leading-relaxed ${MUTED}`}>
        {paragraph}
      </motion.p>
    </motion.section>
  );
}
