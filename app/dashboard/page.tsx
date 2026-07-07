import { PROJECTS } from "@/lib/projects";
import { fetchStatus } from "@/lib/fetchStatus";
import { getBio } from "@/lib/getBio";
import { getPresentations } from "@/lib/getPresentations";
import BioEditor from "@/components/BioEditor";
import PresentationsEditor from "@/components/PresentationsEditor";

export const dynamic = "force-dynamic";

export default async function Dashboard() {
  const withStatus = PROJECTS.filter((p) => p.statusEndpoint);
  const [results, bio, presentations] = await Promise.all([
    Promise.all(withStatus.map(async (p) => ({ project: p, result: await fetchStatus(p.statusEndpoint!) }))),
    getBio(),
    getPresentations(),
  ]);

  return (
    <div className="mx-auto flex w-full max-w-4xl flex-1 flex-col px-6 py-12 sm:px-8">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-stone-900 dark:text-stone-50">
            Dashboard
          </h1>
          <p className="text-sm text-stone-500 dark:text-stone-400">
            Live status across every app — reload the page to refresh.
          </p>
        </div>
        <a
          href="/"
          className="text-sm font-medium text-stone-500 hover:text-stone-800 dark:text-stone-400 dark:hover:text-stone-200"
        >
          ← Public portfolio
        </a>
      </div>

      <div className="mb-8 grid grid-cols-1 gap-4 lg:grid-cols-2">
        <BioEditor initial={bio} />
        <PresentationsEditor initial={presentations} />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {results.map(({ project, result }) => (
          <div
            key={project.id}
            className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm dark:border-stone-800 dark:bg-stone-900"
          >
            <div className="flex items-center justify-between gap-2">
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-stone-900 hover:underline dark:text-stone-50"
              >
                {project.name}
              </a>
              <span
                className={`h-2 w-2 rounded-full ${
                  result.ok ? "bg-emerald-500" : "bg-red-400"
                }`}
                title={result.ok ? "Reachable" : "Unreachable"}
              />
            </div>

            {result.ok ? (
              <div className="mt-3 grid grid-cols-2 gap-3">
                {result.status.stats.map((s) => (
                  <div key={s.label}>
                    <div className="text-lg font-bold text-stone-900 dark:text-stone-50">{s.value}</div>
                    <div className="text-xs text-stone-500 dark:text-stone-400">{s.label}</div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="mt-3 text-sm text-red-500 dark:text-red-400">
                Couldn&rsquo;t reach this app ({result.error})
              </p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
