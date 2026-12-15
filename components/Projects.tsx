import { Section } from "./Section";
import { projects } from "@/lib/content";
import { reveal } from "@/lib/reveal";
import { ArrowUpRightIcon, TechIcon } from "./icons";

export function Projects() {
  return (
    <Section
      id="projects"
      index="04"
      eyebrow="Projects"
      title="Things I've built"
      description="Company products delivered at Menthee Technologies. Source code is private; live links are shown where the product is public."
      className="bg-bg-soft/40"
    >
      <ul className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {projects.map((p, i) => (
          <li key={p.name} {...reveal(i * 90)} className="h-full">
            <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-surface/70 shadow-card transition-all duration-500 hover:-translate-y-1.5 hover:border-accent/40 hover:shadow-[0_30px_60px_-30px_rgba(45,212,191,0.35)]">
              {/* Artwork (no screenshots available, so a branded generative cover). */}
              <div className="relative aspect-[16/10] overflow-hidden border-b border-border" aria-hidden="true">
                <div
                  className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-110"
                  style={{ background: `linear-gradient(135deg, ${p.art.from}, ${p.art.to})` }}
                >
                  <div className="bg-grid absolute inset-0 opacity-60 [mask-image:linear-gradient(to_bottom,#000,transparent)]" />
                  <div className="absolute -bottom-10 -right-10 h-48 w-48 rounded-full bg-white/10 blur-2xl" />
                </div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="grid h-16 w-16 place-items-center rounded-2xl border border-white/20 bg-white/10 text-white backdrop-blur-sm transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110">
                    <TechIcon name={p.art.glyph} className="h-8 w-8" />
                  </span>
                </div>
                <span className="absolute left-4 top-4 rounded-full border border-white/20 bg-black/25 px-3 py-1 font-mono text-[0.7rem] text-white/90 backdrop-blur">
                  {p.tag}
                </span>
                {p.link && (
                  <span className="absolute right-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-black/30 px-2.5 py-1 font-mono text-[0.7rem] text-white/90 backdrop-blur">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#4ade80]" />
                    Live
                  </span>
                )}
              </div>

              <div className="flex flex-1 flex-col p-6">
                <h3 className="text-xl font-semibold tracking-tight text-fg">{p.name}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{p.description}</p>
                <ul className="mt-5 flex flex-wrap gap-2" aria-label={`${p.name} technologies`}>
                  {p.stack.map((t, ti) => (
                    <li
                      key={t}
                      className="tag group-hover:border-accent/30 group-hover:text-fg"
                      style={{ transitionDelay: `${ti * 40}ms` }}
                    >
                      {t}
                    </li>
                  ))}
                </ul>
                {p.link && (
                  <a
                    href={p.link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 inline-flex w-fit items-center gap-1.5 text-sm font-medium text-accent transition-colors hover:text-[#5eead4]"
                  >
                    {p.link.label}
                    <ArrowUpRightIcon className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                )}
              </div>
            </article>
          </li>
        ))}
      </ul>
    </Section>
  );
}
