export interface Project {
  id: string;
  name: string;
  url: string;
  statusEndpoint: string;
  tagline: string;
  description: string;
  tags: string[];
}

/**
 * Single source of truth for every app in both the public portfolio and the
 * private dashboard. Adding a new app to either surface is one entry here —
 * as long as it exposes the shared {app, url, stats, updatedAt} contract at
 * `statusEndpoint`, the dashboard picks it up automatically.
 */
export const PROJECTS: Project[] = [
  {
    id: "job-radar",
    name: "Job Radar",
    url: "https://job-radar-chi-nine.vercel.app",
    statusEndpoint: "https://job-radar-chi-nine.vercel.app/api/hub-status",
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
    tagline: "Read-it-later app with built-in citation generation",
    description:
      "Combines a Pocket-style save-for-later reading list with Zotero-style citation management — auto-generates APA, MLA, Chicago, and Harvard citations and exports annotated bibliographies. Built around metadata scraping, multi-format export (Excel, PDF), and getting citation formatting genuinely correct rather than approximate.",
    tags: ["Next.js", "Postgres", "Metadata extraction", "Export tooling"],
  },
  {
    id: "todo",
    name: "Todoist Dashboard",
    url: "https://todo-eight-kappa-37.vercel.app",
    statusEndpoint: "https://todo-eight-kappa-37.vercel.app/api/hub-status",
    tagline: "Gamified productivity layer on top of Todoist",
    description:
      "Layers points, levels, streaks, and an unlockable rewards shop on top of Todoist's own task data — turns task completion into a habit-building game. Built and iteratively rebalanced based on real usage data, with a full points economy (loot, quests, bounties) tuned to stay motivating without being trivial.",
    tags: ["Firebase", "Real-time sync", "Game design", "Data-driven tuning"],
  },
  {
    id: "worldcup-radio",
    name: "World Cup Radio",
    url: "https://worldcup-radio.vercel.app",
    statusEndpoint: "https://worldcup-radio.vercel.app/api/hub-status",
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
    tagline: "Standings, brackets, and stats tracker for World Cup 2026",
    description:
      "A companion tracker covering group standings, the knockout bracket, live scores, and top scorers for the 2026 tournament, built on the same live sports data feed as World Cup Radio.",
    tags: ["React", "Vite", "Live sports data"],
  },
];
