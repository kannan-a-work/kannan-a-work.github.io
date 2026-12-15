import { reveal } from "@/lib/reveal";

export function Section({
  id,
  index,
  eyebrow,
  title,
  description,
  children,
  className = "",
}: {
  id: string;
  index: string;
  eyebrow: string;
  title: React.ReactNode;
  description?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`relative py-20 sm:py-28 ${className}`}>
      <div className="shell">
        <header className="mb-12 grid gap-5 sm:mb-16 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="eyebrow" {...reveal()}>
              <span className="text-faint">{index}</span>
              <span className="h-px w-8 bg-accent/50" aria-hidden="true" />
              {eyebrow}
            </p>
            <h2 id={`${id}-title`} className="mt-4 text-h2 font-semibold text-fg" {...reveal(80)}>
              {title}
            </h2>
          </div>
          {description && (
            <p className="max-w-xl text-base leading-relaxed text-muted lg:col-span-5 lg:justify-self-end" {...reveal(160)}>
              {description}
            </p>
          )}
        </header>
        {children}
      </div>
    </section>
  );
}
