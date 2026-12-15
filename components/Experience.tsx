import { Section } from "./Section";
import { experience } from "@/lib/content";
import { reveal } from "@/lib/reveal";
import { TimelineProgress } from "./TimelineProgress";
import { MapPinIcon } from "./icons";

export function Experience() {
  return (
    <Section
      id="experience"
      index="03"
      eyebrow="Experience"
      title="Where I've worked"
      description="Professional experience since April 2022, building and running production systems end to end."
    >
      <div className="space-y-16">
        {experience.map((job) => (
          <article key={job.company} className="grid gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Role summary (sticky on desktop) */}
            <div className="lg:col-span-4">
              <div className="card relative overflow-hidden p-6 sm:p-8 lg:sticky lg:top-[calc(var(--nav-h)+1.5rem)]" {...reveal()}>
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/70 to-transparent"
                />
                <div className="flex flex-wrap items-center gap-2">
                  <span className="tag">{job.period}</span>
                  {job.current && (
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/30 bg-accent/10 px-3 py-1 font-mono text-[0.72rem] text-accent">
                      <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
                      Current
                    </span>
                  )}
                </div>
                <h3 className="mt-6 text-2xl font-semibold tracking-tight text-fg sm:text-3xl">{job.role}</h3>
                <p className="mt-1 text-lg text-accent">{job.company}</p>
                <p className="mt-3 inline-flex items-center gap-2 text-sm text-faint">
                  <MapPinIcon className="h-4 w-4" />
                  {job.location}
                </p>
                <p className="mt-6 text-sm leading-relaxed text-muted">{job.summary}</p>

                <h4 className="mt-8 font-mono text-xs uppercase tracking-[0.16em] text-faint">Technologies</h4>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {job.tech.map((t) => (
                    <li key={t} className="tag hover:border-accent/50 hover:text-fg">
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Timeline of responsibilities */}
            <div className="relative pl-10 lg:col-span-8">
              <TimelineProgress />
              <ol className="space-y-5">
              {job.groups.map((g, i) => (
                <li key={g.title} className="relative" {...reveal(i * 60)}>
                  <span
                    aria-hidden="true"
                    className="absolute -left-10 top-6 grid h-[23px] w-[23px] place-items-center rounded-full border border-border-strong bg-bg"
                  >
                    <span className="h-2 w-2 rounded-full bg-accent shadow-[0_0_0_4px_rgba(45,212,191,0.15)]" />
                  </span>
                  <div className="card p-5 transition-[border-color,transform] duration-500 hover:translate-x-1 hover:border-accent/35 sm:p-7">
                    <div className="flex items-baseline justify-between gap-4">
                      <h4 className="text-base font-semibold text-fg sm:text-lg">{g.title}</h4>
                      <span className="font-mono text-xs text-faint">0{i + 1}</span>
                    </div>
                    <ul className="mt-4 space-y-3">
                      {g.points.map((pt) => (
                        <li key={pt} className="flex gap-3 text-[0.95rem] leading-relaxed text-muted">
                          <span className="mt-[0.6rem] h-1.5 w-1.5 shrink-0 rounded-full bg-accent/70" aria-hidden="true" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>
              ))}
              </ol>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
