import { Section } from "./Section";
import { experience } from "@/lib/content";

export function Experience() {
  return (
    <Section id="experience" label="03. where I've worked" title="Experience">
      <div className="space-y-8">
        {experience.map((job) => (
          <div
            key={job.company}
            className="relative border-l border-border pl-6"
          >
            <span className="absolute -left-[5px] top-1.5 h-2.5 w-2.5 rounded-full bg-accent" />
            <div className="flex flex-wrap items-baseline justify-between gap-x-3">
              <h3 className="text-lg font-semibold text-fg">
                {job.role}{" "}
                <span className="text-accent">· {job.company}</span>
              </h3>
              <p className="font-mono text-xs text-muted">{job.period}</p>
            </div>
            <p className="text-sm text-muted">{job.location}</p>
            <ul className="mt-4 space-y-2">
              {job.points.map((pt, i) => (
                <li key={i} className="flex gap-3 text-sm leading-relaxed text-muted">
                  <span className="mt-2 h-1 w-1 flex-shrink-0 rounded-full bg-accent" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
