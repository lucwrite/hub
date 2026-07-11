"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import type { Project, Category } from "@/lib/projects";
import { CATEGORIES } from "@/lib/projects";
import type { Presentation } from "@/lib/db/schema";

const ACCENT = "text-[#0071e3] dark:text-[#2997ff]";
const MUTED = "text-[#6e6e73] dark:text-[#86868b]";
const CARD = "rounded-2xl bg-white/50 p-6 shadow-[0_4px_24px_-12px_rgba(0,0,0,0.12)] backdrop-blur-xl transition-[transform,box-shadow] duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_32px_-12px_rgba(0,113,227,0.25)] dark:bg-white/[0.035] dark:hover:shadow-[0_12px_32px_-12px_rgba(41,151,255,0.25)]";

type Filter = Category | "Presentations";

const cardMotion = {
  initial: { opacity: 0, y: 12, scale: 0.98 },
  animate: { opacity: 1, y: 0, scale: 1 },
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
        <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
          <h3 className="text-lg font-semibold text-[#1d1d1f] transition-colors group-hover:text-[#0071e3] dark:text-[#f5f5f7] dark:group-hover:text-[#2997ff]">
            {p.name}
          </h3>
          <span className={`text-xs font-medium uppercase tracking-wide ${MUTED}`}>{p.category}</span>
          <span className={`text-xs ${MUTED}`}>{p.date}</span>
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
      <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
        <h3 className="text-lg font-semibold text-[#1d1d1f] dark:text-[#f5f5f7]">{p.title}</h3>
        <span className={`text-xs font-medium uppercase tracking-wide ${MUTED}`}>Presentation</span>
        {p.eventDate && <span className={`text-xs ${MUTED}`}>{p.eventDate}</span>}
      </div>
      <p className={`mt-1 max-w-xl text-[15px] leading-relaxed ${MUTED}`}>{p.description}</p>
      <div className="mt-4 aspect-video w-full overflow-hidden rounded-xl">
        <iframe src={p.embedUrl} className="h-full w-full" allowFullScreen loading="lazy" />
      </div>
    </motion.div>
  );
}

/** Pulls a 4-digit year out of a free-text eventDate like "Nov 2024" or "2024". */
function extractYear(eventDate: string | null): number | null {
  if (!eventDate) return null;
  const m = eventDate.match(/\d{4}/);
  return m ? Number(m[0]) : null;
}

/**
 * Groups presentations by year (newest first), with anything missing a
 * backfilled eventDate collected into a trailing "Undated" bucket rather
 * than guessed at — see the schema.ts comment on why createdAt (a bulk
 * import timestamp) isn't used as a stand-in.
 */
function groupByYear(items: Presentation[]) {
  const groups = new Map<string, Presentation[]>();
  items.forEach((p) => {
    const year = extractYear(p.eventDate);
    const key = year ? String(year) : "Undated";
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key)!.push(p);
  });
  const yearKeys = Array.from(groups.keys())
    .filter((k) => k !== "Undated")
    .sort((a, b) => Number(b) - Number(a));
  const ordered = yearKeys.map((key) => ({ key, items: groups.get(key)! }));
  if (groups.has("Undated")) ordered.push({ key: "Undated", items: groups.get("Undated")! });
  return ordered;
}

function PresentationsPanel({ presentations }: { presentations: Presentation[] }) {
  if (presentations.length === 0) {
    return <p className={`text-sm ${MUTED}`}>Talks and workshops will show up here.</p>;
  }

  const groups = groupByYear(presentations);

  return (
    <div className="flex flex-col gap-2">
      {groups.map((g, i) => (
        <details key={g.key} open={i === 0} className="group/yr">
          <summary
            className={`mb-3 flex cursor-pointer list-none items-center gap-1.5 text-sm font-semibold ${MUTED} hover:text-[#1d1d1f] dark:hover:text-[#f5f5f7]`}
          >
            <span className="inline-block transition-transform group-open/yr:rotate-90">›</span>
            {g.key === "Undated" ? "Date not yet added" : g.key}
            <span className="tabular-nums">({g.items.length})</span>
          </summary>
          <div className="mb-4 flex flex-col gap-4">
            {g.items.map((p) => (
              <PresentationCard key={p.id} p={p} />
            ))}
          </div>
        </details>
      ))}
    </div>
  );
}

export default function ProjectsList({
  projects,
  presentations,
}: {
  projects: Project[];
  presentations: Presentation[];
}) {
  const [filter, setFilter] = useState<Filter>(CATEGORIES[0]);

  const tabs: Filter[] = [...CATEGORIES, "Presentations"];

  const counts = {
    ...Object.fromEntries(CATEGORIES.map((c) => [c, projects.filter((p) => p.category === c).length])),
    Presentations: presentations.length,
  } as Record<Filter, number>;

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

      {/*
        Every tab's content is always rendered — visibility is a CSS toggle
        (`hidden` vs `flex`), not a conditional-render — so a plain HTML
        fetch/scrape (or a crawler that renders the initial state only) sees
        all three tabs' content, not just whichever tab happens to be the
        default-active one. See the fix note in schema.ts / this file's
        history for why: the previous version only ever put the *active*
        tab's items into the DOM at all.
      */}
      <div className="flex flex-col gap-4">
        {CATEGORIES.map((cat) => {
          const catProjects = projects.filter((p) => p.category === cat);
          return (
            <div key={cat} className={filter === cat ? "animate-panel-in flex flex-col gap-4" : "hidden"}>
              {catProjects.length === 0 ? (
                <p className={`text-sm ${MUTED}`}>Nothing in this category yet.</p>
              ) : (
                catProjects.map((p) => <Card key={p.id} p={p} />)
              )}
            </div>
          );
        })}
        <div className={filter === "Presentations" ? "animate-panel-in" : "hidden"}>
          <PresentationsPanel presentations={presentations} />
        </div>
      </div>
    </div>
  );
}
