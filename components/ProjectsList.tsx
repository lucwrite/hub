"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { Project, Category } from "@/lib/projects";
import { CATEGORIES } from "@/lib/projects";
import type { Presentation } from "@/lib/db/schema";

const ACCENT = "text-[#0071e3] dark:text-[#2997ff]";
const MUTED = "text-[#6e6e73] dark:text-[#86868b]";
const CARD = "rounded-2xl bg-white/50 p-6 shadow-[0_4px_24px_-12px_rgba(0,0,0,0.12)] backdrop-blur-xl transition-[transform,box-shadow] duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_32px_-12px_rgba(0,113,227,0.25)] dark:bg-white/[0.035] dark:hover:shadow-[0_12px_32px_-12px_rgba(41,151,255,0.25)]";

type Filter = "All" | Category | "Presentations";

const cardMotion = {
  initial: { opacity: 0, y: 12, scale: 0.98 },
  animate: { opacity: 1, y: 0, scale: 1 },
  exit: { opacity: 0, y: -8, scale: 0.98 },
  transition: { duration: 0.35, ease: [0.16, 1, 0.3, 1] as const },
};

function Card({ p }: { p: Project }) {
  return (
    <motion.a
      layout
      {...cardMotion}
      href={p.url}
      target="_blank"
      rel="noopener noreferrer"
      className={`group block ${CARD}`}
    >
      <div className="flex items-baseline justify-between gap-3">
        <div className="flex items-baseline gap-2.5">
          <h3 className="text-lg font-semibold text-[#1d1d1f] transition-colors group-hover:text-[#0071e3] dark:text-[#f5f5f7] dark:group-hover:text-[#2997ff]">
            {p.name}
          </h3>
          <span className={`text-xs font-medium uppercase tracking-wide ${MUTED}`}>{p.category}</span>
        </div>
        <span className={`shrink-0 text-sm ${ACCENT} opacity-0 transition-opacity group-hover:opacity-100`}>
          Visit →
        </span>
      </div>
      <p className={`mt-1 text-sm font-medium ${MUTED}`}>{p.tagline}</p>
      <p className={`mt-3 max-w-xl text-[15px] leading-relaxed ${MUTED}`}>{p.description}</p>
      <div className="mt-4 flex flex-wrap gap-x-3 gap-y-1">
        {p.tags.map((tag) => (
          <span key={tag} className={`text-xs ${MUTED}`}>
            {tag}
          </span>
        ))}
      </div>
    </motion.a>
  );
}

function PresentationCard({ p }: { p: Presentation }) {
  return (
    <motion.div layout {...cardMotion} className={CARD}>
      <div className="flex items-baseline gap-2.5">
        <h3 className="text-lg font-semibold text-[#1d1d1f] dark:text-[#f5f5f7]">{p.title}</h3>
        <span className={`text-xs font-medium uppercase tracking-wide ${MUTED}`}>Presentation</span>
      </div>
      <p className={`mt-1 max-w-xl text-[15px] leading-relaxed ${MUTED}`}>{p.description}</p>
      <div className="mt-4 aspect-video w-full overflow-hidden rounded-xl">
        <iframe src={p.embedUrl} className="h-full w-full" allowFullScreen loading="lazy" />
      </div>
    </motion.div>
  );
}

export default function ProjectsList({
  projects,
  presentations,
}: {
  projects: Project[];
  presentations: Presentation[];
}) {
  const [filter, setFilter] = useState<Filter>("All");

  const tabs: Filter[] = ["All", ...CATEGORIES, "Presentations"];

  const counts = {
    All: projects.length,
    ...Object.fromEntries(CATEGORIES.map((c) => [c, projects.filter((p) => p.category === c).length])),
    Presentations: presentations.length,
  } as Record<Filter, number>;

  const filteredProjects = filter === "All" || filter === "Presentations" ? projects : projects.filter((p) => p.category === filter);

  const items =
    filter === "Presentations"
      ? presentations.length === 0
        ? [
            <motion.p key="empty-pres" {...cardMotion} className={`text-sm ${MUTED}`}>
              Talks and workshops will show up here.
            </motion.p>,
          ]
        : presentations.map((p) => <PresentationCard key={p.id} p={p} />)
      : filteredProjects.length === 0
        ? [
            <motion.p key="empty-proj" {...cardMotion} className={`text-sm ${MUTED}`}>
              Nothing in this category yet.
            </motion.p>,
          ]
        : filteredProjects.map((p) => <Card key={p.id} p={p} />);

  return (
    <div>
      <div className="mb-8 flex flex-wrap gap-1.5">
        {tabs.map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => setFilter(f)}
            className={`relative rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
              filter === f ? "text-white dark:text-black" : `${MUTED} hover:text-[#1d1d1f] dark:hover:text-[#f5f5f7]`
            }`}
          >
            {filter === f && (
              <motion.span
                layoutId="tab-pill"
                className="absolute inset-0 rounded-full bg-[#1d1d1f] dark:bg-[#f5f5f7]"
                transition={{ type: "spring", stiffness: 420, damping: 32 }}
              />
            )}
            <span className="relative tabular-nums">
              {f} ({counts[f]})
            </span>
          </button>
        ))}
      </div>

      <div className="flex flex-col gap-4">
        <AnimatePresence mode="popLayout">{items}</AnimatePresence>
      </div>
    </div>
  );
}
