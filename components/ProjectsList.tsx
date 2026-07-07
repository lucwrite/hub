"use client";

import { useState } from "react";
import type { Project, Category } from "@/lib/projects";
import { CATEGORIES } from "@/lib/projects";

const ACCENT = "text-[#0071e3] dark:text-[#2997ff]";
const MUTED = "text-[#6e6e73] dark:text-[#86868b]";

type Filter = "All" | Category;

export default function ProjectsList({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = useState<Filter>("All");

  const counts: Record<Filter, number> = {
    All: projects.length,
    Application: projects.filter((p) => p.category === "Application").length,
    Website: projects.filter((p) => p.category === "Website").length,
    Resource: projects.filter((p) => p.category === "Resource").length,
  };

  const filtered = filter === "All" ? projects : projects.filter((p) => p.category === filter);

  return (
    <div>
      <div className="mb-8 flex flex-wrap gap-x-6 gap-y-2">
        {(["All", ...CATEGORIES] as Filter[]).map((f) => (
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

      {filtered.length === 0 ? (
        <p className={`text-sm ${MUTED}`}>Nothing in this category yet.</p>
      ) : (
        <div className="flex flex-col">
          {filtered.map((p, i) => (
            <a
              key={p.id}
              href={p.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`group py-7 ${i > 0 ? "border-t border-[#d2d2d7] dark:border-[#424245]" : ""}`}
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
          ))}
        </div>
      )}
    </div>
  );
}
