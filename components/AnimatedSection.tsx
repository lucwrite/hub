"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

const GLASS =
  "rounded-[28px] bg-white/55 p-8 shadow-[0_8px_40px_-16px_rgba(0,0,0,0.15)] backdrop-blur-2xl backdrop-saturate-150 dark:bg-white/[0.04] dark:shadow-[0_8px_40px_-16px_rgba(0,0,0,0.7)] sm:p-10";

export default function AnimatedSection({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className={`${GLASS} ${className}`}
    >
      {children}
    </motion.section>
  );
}
