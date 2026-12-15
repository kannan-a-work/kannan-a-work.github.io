import { Section } from "./Section";
import { skills } from "@/lib/content";
import { reveal } from "@/lib/reveal";
import { TechIcon, brandColorOf } from "./icons";

export function Skills() {
  return (
    <Section
      id="skills"
      index="02"
      eyebrow="Skills"
      title="Technologies I work with"
      description="The stack I use in production at work, grouped by where it sits in the system."
      className="bg-bg-soft/40"
    >
      <div className="grid gap-4 lg:grid-cols-12 lg:gap-5">
        {skills.map((g, gi) => (
          <div key={g.group} {...reveal(gi * 90)} className={`card p-5 sm:p-6 ${g.span}`}>
            <div className="flex items-baseline justify-between gap-4">
              <h3 className="text-base font-semibold text-fg">{g.group}</h3>
              <p className="font-mono text-xs text-faint">{g.blurb}</p>
            </div>
            <ul className="mt-5 grid grid-cols-[repeat(auto-fill,minmax(11rem,1fr))] gap-3">
              {g.items.map((s) => (
                <li
                  key={s.name}
                  style={{ ["--brand" as string]: brandColorOf(s.icon) }}
                  className="group relative flex items-center gap-3 overflow-hidden rounded-xl border border-border bg-bg-soft px-4 py-3.5 transition-all duration-300 hover:-translate-y-0.5 hover:border-[color:var(--brand)] hover:bg-surface-2"
                >
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 bg-[radial-gradient(120%_120%_at_0%_0%,var(--brand),transparent_55%)] opacity-0 transition-opacity duration-500 group-hover:opacity-[0.12]"
                  />
                  <span className="relative grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-border-strong bg-surface text-muted transition-[color,transform] duration-300 group-hover:scale-110 group-hover:text-[color:var(--brand)]">
                    <TechIcon name={s.icon} className="h-5 w-5" />
                  </span>
                  <span className="relative text-sm font-medium text-fg">{s.name}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
