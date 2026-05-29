import { Section } from "./Section";
import { skills } from "@/lib/content";

export function Skills() {
  return (
    <Section id="skills" label="02. what I work with" title="Skills">
      <div className="grid gap-4 sm:grid-cols-2">
        {skills.map((s) => (
          <div
            key={s.group}
            className="rounded-lg border border-border bg-surface p-4"
          >
            <p className="font-mono text-xs uppercase tracking-wide text-accent">
              {s.group}
            </p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {s.items.map((item) => (
                <li
                  key={item}
                  className="rounded-md border border-border bg-bg px-2.5 py-1 text-sm text-fg"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
