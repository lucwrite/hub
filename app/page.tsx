import { PROJECTS } from "@/lib/projects";
import type { Category } from "@/lib/projects";
import { getBio } from "@/lib/getBio";
import { getPresentations } from "@/lib/getPresentations";
import ProjectsList from "@/components/ProjectsList";

export const dynamic = "force-dynamic";

const PRESENTATION_CATEGORY: Category = "Presentation";

const ACCENT = "text-[#0071e3] dark:text-[#2997ff]";
const MUTED = "text-[#6e6e73] dark:text-[#86868b]";

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="mb-8 text-2xl font-semibold tracking-tight text-[#1d1d1f] dark:text-[#f5f5f7]">
      {children}
    </h2>
  );
}

export default async function Portfolio() {
  const [bio, presentations] = await Promise.all([getBio(), getPresentations()]);

  return (
    <div className="mx-auto flex w-full max-w-2xl flex-1 flex-col px-6 py-20 sm:px-8 sm:py-32">
      {/* Hero — kept short on purpose so Projects isn't buried below the fold */}
      <section className="mb-14">
        <h1 className="text-4xl font-semibold tracking-tight text-[#1d1d1f] dark:text-[#f5f5f7] sm:text-5xl">
          {bio.name}
        </h1>
        <p className={`mt-3 text-xl font-medium ${ACCENT}`}>{bio.tagline}</p>
        <p className={`mt-4 max-w-xl whitespace-pre-line text-base leading-relaxed ${MUTED}`}>
          {bio.paragraph}
        </p>
      </section>

      {/* Projects (filterable: Application / Website / Misc) */}
      <section className="mb-24">
        <SectionLabel>Projects</SectionLabel>
        <ProjectsList projects={PROJECTS.filter((p) => !p.hidden)} />
      </section>

      {/* Presentations — its own high-level section, not a Projects filter */}
      <section className="mb-24">
        <SectionLabel>Presentations</SectionLabel>
        {presentations.length === 0 ? (
          <p className={`text-sm ${MUTED}`}>Talks and workshops will show up here.</p>
        ) : (
          <div className="flex flex-col">
            {presentations.map((p, i) => (
              <div key={p.id} className={`py-7 ${i > 0 ? "border-t border-[#d2d2d7] dark:border-[#424245]" : ""}`}>
                <div className="flex items-baseline gap-2.5">
                  <h3 className="text-lg font-semibold text-[#1d1d1f] dark:text-[#f5f5f7]">{p.title}</h3>
                  <span className={`text-xs font-medium uppercase tracking-wide ${MUTED}`}>{PRESENTATION_CATEGORY}</span>
                </div>
                <p className={`mt-1 max-w-xl text-[15px] leading-relaxed ${MUTED}`}>{p.description}</p>
                <div className="mt-4 aspect-video w-full overflow-hidden rounded-xl border border-[#d2d2d7] dark:border-[#424245]">
                  <iframe src={p.embedUrl} className="h-full w-full" allowFullScreen loading="lazy" />
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Contact */}
      <section>
        <SectionLabel>Get in touch</SectionLabel>
        <div className="flex flex-wrap gap-8">
          <a href="mailto:lright.luc@gmail.com" className={`text-lg font-medium ${ACCENT} hover:underline`}>
            Email
          </a>
          <a
            href="https://www.linkedin.com/in/lucwright/"
            target="_blank"
            rel="noopener noreferrer"
            className={`text-lg font-medium ${ACCENT} hover:underline`}
          >
            LinkedIn
          </a>
        </div>
      </section>

      <footer className={`mt-28 border-t border-[#d2d2d7] pt-8 text-sm dark:border-[#424245] ${MUTED}`}>
        © {new Date().getFullYear()} Lucas Wright
      </footer>
    </div>
  );
}
