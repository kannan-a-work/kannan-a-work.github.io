import { Section } from "./Section";
import { about, education, focusAreas, profile } from "@/lib/content";
import { reveal } from "@/lib/reveal";
import { BriefcaseIcon, CloudIcon, DatabaseIcon, GradCapIcon, LayoutIcon, MapPinIcon, ServerIcon } from "./icons";

const focusIcon = { server: ServerIcon, layout: LayoutIcon, cloud: CloudIcon, database: DatabaseIcon };

export function About() {
  return (
    <Section
      id="about"
      index="01"
      eyebrow="About"
      title={
        <>
          Backend depth,{" "}
          <span className="font-serif font-normal italic text-gradient">full-stack</span> delivery.
        </>
      }
      description="Software engineering across APIs, data, frontends, and the cloud infrastructure that runs them."
    >
      <div className="grid gap-6 lg:grid-cols-12 lg:gap-8">
        {/* Story */}
        <div className="flex flex-col gap-6 lg:col-span-6 xl:col-span-5">
          <div className="space-y-5 text-[1.05rem] leading-relaxed text-muted">
            {about.map((p, i) => (
              <p key={i} {...reveal(i * 90)}>
                {p}
              </p>
            ))}
          </div>

          <div className="mt-auto grid gap-3 sm:grid-cols-2" {...reveal(280)}>
            <div className="card flex items-start gap-3 p-4">
              <BriefcaseIcon className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
              <div>
                <p className="text-sm font-medium text-fg">Menthee Technologies</p>
                <p className="text-xs text-faint">{profile.role} · since 2022</p>
              </div>
            </div>
            <div className="card flex items-start gap-3 p-4">
              <GradCapIcon className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
              <div>
                <p className="text-sm font-medium text-fg">{education.degree}</p>
                <p className="text-xs text-faint">
                  {education.school} · {education.year}
                </p>
              </div>
            </div>
            <div className="card flex items-center gap-3 p-4 sm:col-span-2">
              <MapPinIcon className="h-5 w-5 shrink-0 text-accent" />
              <p className="text-sm text-muted">Based in {profile.location}</p>
            </div>
          </div>
        </div>

        {/* Focus areas */}
        <ul className="grid gap-4 sm:grid-cols-2 lg:col-span-6 xl:col-span-7">
          {focusAreas.map((f, i) => {
            const Icon = focusIcon[f.icon];
            return (
              <li
                key={f.title}
                {...reveal(120 + i * 90)}
                className="group card relative overflow-hidden p-6 transition-[border-color,transform] duration-500 hover:-translate-y-1 hover:border-accent/40 sm:p-7"
              >
                <div
                  aria-hidden="true"
                  className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-accent/10 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
                />
                <span className="grid h-11 w-11 place-items-center rounded-xl border border-border-strong bg-bg-soft text-accent transition-transform duration-500 group-hover:scale-110">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-6 text-lg font-semibold text-fg">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{f.text}</p>
                <span className="mt-6 block font-mono text-xs text-faint">0{i + 1}</span>
              </li>
            );
          })}
        </ul>
      </div>
    </Section>
  );
}
