import { Section } from "./Section";
import { about, education } from "@/lib/content";

export function About() {
  return (
    <Section id="about" label="01. who I am" title="About">
      <div className="space-y-4 text-base leading-relaxed text-muted">
        {about.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </div>
      <div className="mt-6 rounded-lg border border-border bg-surface p-4">
        <p className="font-mono text-xs uppercase tracking-wide text-accent">
          Education
        </p>
        <p className="mt-2 text-fg">{education.degree}</p>
        <p className="text-sm text-muted">
          {education.school} · {education.year}
        </p>
      </div>
    </Section>
  );
}
