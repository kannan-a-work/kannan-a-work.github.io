import { Section } from "./Section";
import { projects } from "@/lib/content";
import { ArrowIcon } from "./icons";

export function Projects() {
  return (
    <Section id="projects" label="04. things I've built" title="Projects">
      <div className="grid gap-4 sm:grid-cols-2">
        {projects.map((p) => {
          const Wrapper = p.link ? "a" : "div";
          return (
            <Wrapper
              key={p.name}
              {...(p.link
                ? { href: p.link, target: "_blank", rel: "noreferrer" }
                : {})}
              className={`group flex flex-col rounded-lg border border-border bg-surface p-5 transition-colors hover:border-accent ${
                p.featured ? "sm:col-span-1" : ""
              }`}
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="font-mono text-xs text-accent">{p.tag}</p>
                  <h3 className="mt-1 text-lg font-semibold text-fg">
                    {p.name}
                  </h3>
                </div>
                {p.link && (
                  <ArrowIcon className="h-4 w-4 text-muted transition-colors group-hover:text-accent" />
                )}
              </div>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
                {p.description}
              </p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {p.stack.map((t) => (
                  <li
                    key={t}
                    className="font-mono text-xs text-muted"
                  >
                    {t}
                  </li>
                ))}
              </ul>
            </Wrapper>
          );
        })}
      </div>
    </Section>
  );
}
