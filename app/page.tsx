import { PROJECTS } from "@/lib/projects";
import { PRESENTATIONS } from "@/lib/presentations";
import { OPEN_RESOURCES } from "@/lib/resources";

const ACCENT = "text-[#0071e3] dark:text-[#2997ff]";
const MUTED = "text-[#6e6e73] dark:text-[#86868b]";

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="mb-8 text-2xl font-semibold tracking-tight text-[#1d1d1f] dark:text-[#f5f5f7]">
      {children}
    </h2>
  );
}

function EmptyState({ children }: { children: React.ReactNode }) {
  return <p className={`text-sm ${MUTED}`}>{children}</p>;
}

export default function Portfolio() {
  return (
    <div className="mx-auto flex w-full max-w-2xl flex-1 flex-col px-6 py-20 sm:px-8 sm:py-32">
      {/* Hero */}
      <section className="mb-28">
        <h1 className="text-4xl font-semibold tracking-tight text-[#1d1d1f] dark:text-[#f5f5f7] sm:text-5xl">
          Lucas Wright
        </h1>
        <p className={`mt-4 text-xl font-medium ${ACCENT}`}>
          Educator moving into corporate training &amp; EdTech
        </p>
        <p className={`mt-8 max-w-xl text-lg leading-relaxed ${MUTED}`}>
          I&rsquo;m a trained K-12 educator based in Vancouver, BC, exploring a shift into
          corporate training and instructional design. Alongside teaching, I build practical
          web tools to solve real problems I actually have — job-search automation, citation
          management, habit-building systems — pairing a teaching background with hands-on
          software development.
        </p>
      </section>

      {/* Projects */}
      <section className="mb-24">
        <SectionLabel>Projects</SectionLabel>
        <div className="flex flex-col">
          {PROJECTS.map((p, i) => (
            <a
              key={p.id}
              href={p.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`group py-7 ${i > 0 ? "border-t border-[#d2d2d7] dark:border-[#424245]" : ""}`}
            >
              <div className="flex items-baseline justify-between gap-3">
                <h3 className={`text-lg font-semibold text-[#1d1d1f] transition-colors group-hover:text-[#0071e3] dark:text-[#f5f5f7] dark:group-hover:text-[#2997ff]`}>
                  {p.name}
                </h3>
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
      </section>

      {/* Presentations */}
      <section className="mb-24">
        <SectionLabel>Presentations</SectionLabel>
        {PRESENTATIONS.length === 0 ? (
          <EmptyState>Talks and workshops will show up here.</EmptyState>
        ) : (
          <div className="flex flex-col">
            {PRESENTATIONS.map((p, i) => (
              <div key={p.id} className={`py-7 ${i > 0 ? "border-t border-[#d2d2d7] dark:border-[#424245]" : ""}`}>
                {p.url ? (
                  <a href={p.url} target="_blank" rel="noopener noreferrer" className="group">
                    <h3 className={`text-lg font-semibold text-[#1d1d1f] transition-colors group-hover:text-[#0071e3] dark:text-[#f5f5f7] dark:group-hover:text-[#2997ff]`}>
                      {p.title}
                    </h3>
                  </a>
                ) : (
                  <h3 className="text-lg font-semibold text-[#1d1d1f] dark:text-[#f5f5f7]">{p.title}</h3>
                )}
                {p.date && <p className={`mt-1 text-sm ${MUTED}`}>{p.date}</p>}
                <p className={`mt-3 max-w-xl text-[15px] leading-relaxed ${MUTED}`}>{p.description}</p>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Open Resources */}
      <section className="mb-24">
        <SectionLabel>Open Resources</SectionLabel>
        {OPEN_RESOURCES.length === 0 ? (
          <EmptyState>Free templates, guides, and tools will show up here.</EmptyState>
        ) : (
          <div className="flex flex-col">
            {OPEN_RESOURCES.map((r, i) => (
              <a
                key={r.id}
                href={r.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`group py-7 ${i > 0 ? "border-t border-[#d2d2d7] dark:border-[#424245]" : ""}`}
              >
                <h3 className={`text-lg font-semibold text-[#1d1d1f] transition-colors group-hover:text-[#0071e3] dark:text-[#f5f5f7] dark:group-hover:text-[#2997ff]`}>
                  {r.title}
                </h3>
                <p className={`mt-3 max-w-xl text-[15px] leading-relaxed ${MUTED}`}>{r.description}</p>
              </a>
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
