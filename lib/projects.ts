export type Category = "Application" | "Website" | "Presentation";

/**
 * The categories a Project entry can carry, and the CATEGORIES-derived tabs
 * ProjectsList builds from PROJECTS. "Presentation" is a peer Category value
 * type-wise (used to label cards in ProjectsList's Presentations view), but
 * excluded here since Presentations are DB-backed and never appear in
 * PROJECTS — ProjectsList appends its own "Presentations" tab manually,
 * backed by a separate `presentations` prop rather than this array.
 *
 * No "All" or "Misc" tab (removed 2026-07-10) — every project fits a real
 * category now, and there's no catch-all tab to browse everything at once.
 */
export const CATEGORIES: Category[] = ["Application", "Website"];

export interface Project {
  id: string;
  name: string;
  url?: string;
  /** Only apps with a live backend expose this — resource-style entries typically won't. */
  statusEndpoint?: string;
  /** Set true to keep a project off the public portfolio list while still showing it on the private /dashboard (if it has a statusEndpoint). */
  hidden?: boolean;
  category: Category;
  /** Free-text build date/range shown on the card, e.g. "Jul 2026" or "Jun–Jul 2026". */
  date: string;
  tagline: string;
  description: string;
  tags: string[];
}

/**
 * Single source of truth for every built app/site shown on the portfolio
 * and (for anything with a statusEndpoint) the private dashboard. Adding a
 * new item to either surface is one entry here — apps that expose the
 * shared {app, url, stats, updatedAt} contract at `statusEndpoint` get
 * picked up by the dashboard automatically; Misc entries just omit that
 * field. Presentations are a separate, DB-backed, self-service section
 * (lib/getPresentations.ts) rendered on their own in app/page.tsx — not a
 * Project category, since they're their own high-level section rather than
 * a filter within Projects.
 */
export const PROJECTS: Project[] = [
  {
    id: "anchor",
    name: "Anchor",
    url: "https://anchor-fawn-xi.vercel.app",
    statusEndpoint: "https://anchor-fawn-xi.vercel.app/api/hub-status",
    category: "Website",
    date: "Jul 2026",
    tagline: "A small gateway page linking to a growing set of mental-health tools",
    description:
      "A single hero page for a small suite of mental-health apps — currently Grounded (in-the-moment anxiety techniques) and Regulation Practice (a 7-day emotional-regulation workbook), sharing one visual identity so the tools read as one consistent collection instead of scattered one-offs.",
    tags: ["Next.js", "Design system"],
  },
  {
    id: "job-radar",
    name: "Job Radar",
    url: "https://job-radar-chi-nine.vercel.app",
    statusEndpoint: "https://job-radar-chi-nine.vercel.app/api/hub-status",
    category: "Application",
    date: "Jul 2026",
    tagline: "Job-search aggregator for EdTech & corporate training roles",
    description:
      "Pulls live postings from university career sites (Workday, Atom feeds) and government job boards, filtered to education technology, learning design, and corporate training roles in Metro Vancouver. Built to solve my own job search — API integration across mismatched data sources, structured filtering, and a shortlist/notes/export workflow.",
    tags: ["Next.js", "Postgres", "Web scraping", "API integration"],
  },
  {
    id: "stash",
    name: "Stash",
    url: "https://stash-phi-roan.vercel.app",
    statusEndpoint: "https://stash-phi-roan.vercel.app/api/hub-status",
    category: "Application",
    date: "Jul 2026",
    tagline: "Read-it-later app with built-in citation generation",
    description:
      "Combines a Pocket-style save-for-later reading list with Zotero-style citation management — auto-generates APA, MLA, Chicago, and Harvard citations and exports annotated bibliographies. Built around metadata scraping, multi-format export (Excel, PDF), and getting citation formatting genuinely correct rather than approximate.",
    tags: ["Next.js", "Postgres", "Metadata extraction", "Export tooling"],
  },
  {
    id: "todo",
    name: "DoDo",
    url: "https://todo-eight-kappa-37.vercel.app",
    statusEndpoint: "https://todo-eight-kappa-37.vercel.app/api/hub-status",
    category: "Application",
    date: "Jun–Jul 2026",
    tagline: "Gamified productivity layer on top of Todoist",
    description:
      "Layers points, levels, streaks, and an unlockable rewards shop on top of Todoist's own task data — turns task completion into a habit-building game. Built and iteratively rebalanced based on real usage data, with a full points economy (loot, quests, bounties) tuned to stay motivating without being trivial.",
    tags: ["Firebase", "Real-time sync", "Game design", "Data-driven tuning"],
  },
  {
    id: "solidify",
    name: "Solidify",
    url: "https://solidify-wheat.vercel.app",
    statusEndpoint: "https://solidify-wheat.vercel.app/api/hub-status",
    category: "Application",
    date: "Jul 2026",
    tagline: "Turns a 2D image into a full 3D printable model",
    description:
      "Upload a photo, get back a full 3D reconstruction — not just a relief or lithophane — previewable in-browser and downloadable as STL for printing or GLB with color/texture preserved. Built around an async AI generation pipeline (upload, poll, re-host output permanently) with per-browser rate limiting and live cost tracking, since each generation is a real billed API call.",
    tags: ["Next.js", "Postgres", "Replicate", "three.js"],
  },
  {
    id: "worldcup-radio",
    name: "World Cup Radio",
    url: "https://worldcup-radio.vercel.app",
    statusEndpoint: "https://worldcup-radio.vercel.app/api/hub-status",
    category: "Website",
    date: "Jul 2026",
    tagline: "A retro-dial radio for following World Cup 2026 live",
    description:
      "A tactile, retro-styled radio interface for tracking World Cup 2026 matches as they happen, pulling live schedule and score data from ESPN's API.",
    tags: ["Next.js", "Live sports data", "UI design"],
  },
  {
    id: "world-cup-2026",
    name: "World Cup 2026 Tracker",
    url: "https://world-cup-2026-six-beta.vercel.app",
    statusEndpoint: "https://world-cup-2026-six-beta.vercel.app/api/hub-status",
    category: "Website",
    date: "Jul 2026",
    tagline: "Standings, brackets, and stats tracker for World Cup 2026",
    description:
      "A companion tracker covering group standings, the knockout bracket, live scores, and top scorers for the 2026 tournament, built on the same live sports data feed as World Cup Radio.",
    tags: ["React", "Vite", "Live sports data"],
  },
  {
    id: "claude-usage-dashboard",
    name: "Claude Usage Dashboard",
    url: "https://claude-usage-dashboard-psi.vercel.app",
    statusEndpoint: "https://claude-usage-dashboard-psi.vercel.app/api/hub-status",
    category: "Application",
    date: "Jul 2026",
    tagline: "Tracks Claude Code usage over time, with a real energy-cost estimate",
    description:
      "A local CLI (backed by ccusage) that snapshots Claude Code token/cost usage into SQLite for historical trending, then publishes a dashboard covering usage by day/week/month, cache efficiency, session outliers, and rule-based recommendations. Includes a research-sourced energy estimate (with its own full methodology writeup) that translates output tokens into a low/mid/high watt-hour range instead of a single falsely-precise number.",
    tags: ["Python", "SQLite", "ccusage", "Data visualization"],
  },
  {
    id: "grounded",
    name: "Grounded",
    url: "https://grounded-lucwrite.vercel.app",
    statusEndpoint: "https://grounded-lucwrite.vercel.app/api/hub-status",
    category: "Application",
    date: "Jul 2026",
    tagline: "In-the-moment anxiety relief techniques with guided interactive tools",
    description:
      "Twelve evidence-informed anxiety-relief techniques — breathing exercises, sensory grounding, muscle relaxation, and more — each with its own guided interactive tool (animated breathing timer, countdown, or step-through) and a true full-screen focus mode. Uses symptom-based filtering to surface relevant techniques instead of asking someone mid-anxiety to browse a full catalogue.",
    tags: ["Next.js", "React", "UX design", "Accessibility"],
  },
  {
    id: "regulation-practice",
    name: "Regulation Practice",
    url: "https://regulation-practice.vercel.app/practice",
    statusEndpoint: "https://regulation-practice.vercel.app/api/hub-status",
    hidden: true,
    category: "Application",
    date: "Jul 2026",
    tagline: "A private, local-first emotional regulation workbook",
    description:
      "A 7-day DBT-informed practice covering five exercises — emotional thermometer, chain analysis, STOP pause protocol, curious mind, and after-action review. All entries persist in the browser's local storage only, no account or server-side data.",
    tags: ["Next.js", "TypeScript", "Local storage"],
  },
];
