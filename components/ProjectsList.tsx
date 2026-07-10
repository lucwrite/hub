"use client";

import { useState } from "react";
import type { Project, Category } from "@/lib/projects";
import { CATEGORIES } from "@/lib/projects";
import type { Presentation } from "@/lib/db/schema";

const ACCENT = "text-[#0071e3] dark:text-[#2997ff]";
const MUTED = "text-[#6e6e73] dark:text-[#86868b]";

type Filter = "All" | Category | "Presentations";

function Card({ p, bordered }: { p: Project; bordered: boolean }) {
  const borderClass = bordered ? "border-t border-[#d2d2d7] dark:border-[#424245]" : "";

  return (
    <a
      href={p.url}
      target="_blank"
      rel="noopener noreferrer"
      className={`group block py-7 ${borderClass}`}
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
    </a>
  );
}

function PresentationCard({ p, bordered }: { p: Presentation; bordered: boolean }) {
  const borderClass = bordered ? "border-t border-[#d2d2d7] dark:border-[#424245]" : "";

  return (
    <div className={`py-7 ${borderClass}`}>
      <div className="flex items-baseline gap-2.5">
        <h3 className="text-lg font-semibold text-[#1d1d1f] dark:text-[#f5f5f7]">{p.title}</h3>
        <span className={`text-xs font-medium uppercase tracking-wide ${MUTED}`}>Presentation</span>
      </div>
      <p className={`mt-1 max-w-xl text-[15px] leading-relaxed ${MUTED}`}>{p.description}</p>
      <div className="mt-4 aspect-video w-full overflow-hidden rounded-xl border border-[#d2d2d7] dark:border-[#424245]">
        <iframe src={p.embedUrl} className="h-full w-full" allowFullScreen loading="lazy" />
      </div>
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
  const [filter, setFilter] = useState<Filter>("All");

  const tabs: Filter[] = ["All", ...CATEGORIES, "Presentations"];

  const counts = {
    All: projects.length,
    ...Object.fromEntries(CATEGORIES.map((c) => [c, projects.filter((p) => p.category === c).length])),
    Presentations: presentations.length,
  } as Record<Filter, number>;

  const filteredProjects = filter === "All" || filter === "Presentations" ? projects : projects.filter((p) => p.category === filter);

  return (
    <div>
      <div className="mb-8 flex flex-wrap gap-x-6 gap-y-2">
        {tabs.map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => setFilter(f)}
            className={`text-sm font-medium transition-colors ${
              filter === f ? `${ACCENT}` : `${MUTED} hover:text-[#1d1d1f] dark:hover:text-[#f5f5f7]`
            }`}
          >
            {f} <span className="tabular-nums">({counts[f]})</span>
          </button>
        ))}
      </div>

      {filter === "Presentations" ? (
        presentations.length === 0 ? (
          <p className={`text-sm ${MUTED}`}>Talks and workshops will show up here.</p>
        ) : (
          <div className="flex flex-col">
            {presentations.map((p, i) => (
              <PresentationCard key={p.id} p={p} bordered={i > 0} />
            ))}
          </div>
        )
      ) : filteredProjects.length === 0 ? (
        <p className={`text-sm ${MUTED}`}>Nothing in this category yet.</p>
      ) : (
        <div className="flex flex-col">
          {filteredProjects.map((p, i) => (
            <Card key={p.id} p={p} bordered={i > 0} />
          ))}
        </div>
      )}
    </div>
  );
}
