import { profile, skills, stats } from "@/lib/content";
import {
  ArrowRightIcon,
  DownloadIcon,
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
  MapPinIcon,
  TechIcon,
} from "./icons";

const stagger = (ms: number) => ({ animationDelay: `${ms}ms` });

/** Wraps the configured keywords of the summary in emphasis. */
function Highlighted({ text, words }: { text: string; words: string[] }) {
  const escaped = words.map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  const parts = text.split(new RegExp(`(${escaped.join("|")})(?=[,\\s.])`, "g"));
  return (
    <>
      {parts.map((p, i) =>
        words.includes(p) ? (
          <strong key={i} className="font-medium text-fg underline decoration-accent/40 decoration-1 underline-offset-[5px]">
            {p}
          </strong>
        ) : (
          <span key={i}>{p}</span>
        ),
      )}
    </>
  );
}

const techRow = skills.flatMap((g) => g.items).filter((s) => s.icon !== "rest");

export function Hero() {
  return (
    <section id="top" tabIndex={-1} aria-label="Introduction" className="relative isolate overflow-hidden outline-none">
      {/* Background: masked grid + two slowly drifting gradient fields (transform only). */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_35%,#000_30%,transparent_75%)]" />
        <div className="absolute -left-[15%] -top-[20%] h-[70vmax] w-[70vmax] animate-drift rounded-full bg-[radial-gradient(circle_at_center,rgba(45,212,191,0.16),transparent_60%)] will-change-transform" />
        <div className="absolute -right-[20%] top-[10%] h-[60vmax] w-[60vmax] animate-drift-alt rounded-full bg-[radial-gradient(circle_at_center,rgba(59,130,246,0.13),transparent_60%)] will-change-transform" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-bg" />
      </div>

      <div className="shell grid min-h-[100svh] grid-cols-1 items-center gap-14 pb-16 pt-[calc(var(--nav-h)+3rem)] lg:grid-cols-12 lg:gap-10 lg:pb-20">
        {/* Copy */}
        <div className="min-w-0 lg:col-span-7">
          <p
            className="inline-flex animate-enter items-center gap-2.5 rounded-full border border-border-strong bg-surface/60 px-3.5 py-1.5 font-mono text-xs text-muted backdrop-blur"
            style={stagger(0)}
          >
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-pulse-dot rounded-full bg-accent" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            {profile.availability}
          </p>

          <p className="mt-8 animate-enter text-base font-medium text-muted sm:text-lg" style={stagger(80)}>
            Hi, I&apos;m <span className="text-fg">{profile.name}</span>
            <span className="mx-2 text-faint" aria-hidden="true">/</span>
            <span className="text-accent">{profile.title}</span>
          </p>

          <h1 className="mt-5 max-w-[16ch] animate-enter text-display font-semibold text-fg" style={stagger(160)}>
            I build{" "}
            <span className="whitespace-nowrap pr-1 font-serif font-normal italic text-gradient">reliable</span>{" "}
            backend systems and{" "}
            <span className="text-muted/90">scalable web applications.</span>
          </h1>

          <p className="mt-7 max-w-2xl animate-enter text-lead text-muted" style={stagger(260)}>
            <Highlighted text={profile.summary} words={profile.highlights} />
          </p>

          <div className="mt-10 flex animate-enter flex-wrap items-center gap-3" style={stagger(360)}>
            <a href="#projects" className="btn-primary group">
              View My Projects
              <ArrowRightIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
            <a href={profile.resume} download={profile.resumeFileName} className="btn-outline">
              <DownloadIcon className="h-4 w-4" />
              Download Resume
            </a>
            <a href="#contact" className="btn-ghost">
              Contact Me
            </a>
          </div>

          <div className="mt-10 flex animate-enter flex-wrap items-center gap-x-6 gap-y-3 text-sm text-muted" style={stagger(440)}>
            <div className="flex items-center gap-2">
              {[
                { href: profile.links.github, label: "GitHub", Icon: GitHubIcon, ext: true },
                { href: profile.links.linkedin, label: "LinkedIn", Icon: LinkedInIcon, ext: true },
                { href: `mailto:${profile.email}`, label: "Email", Icon: MailIcon, ext: false },
              ].map(({ href, label, Icon, ext }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  {...(ext ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="grid h-10 w-10 place-items-center rounded-full border border-border bg-surface/60 transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/60 hover:text-accent"
                >
                  <Icon className="h-[18px] w-[18px]" />
                </a>
              ))}
            </div>
            <span className="inline-flex items-center gap-2">
              <MapPinIcon className="h-4 w-4 text-faint" />
              {profile.location}
            </span>
          </div>
        </div>

        {/* Visual: code window describing the stack (real data only). */}
        <div className="relative min-w-0 animate-enter lg:col-span-5" style={stagger(300)}>
          <div aria-hidden="true" className="absolute -inset-6 -z-10 rounded-[2rem] bg-[radial-gradient(60%_60%_at_60%_40%,rgba(45,212,191,0.18),transparent_70%)] blur-2xl" />
          <figure className="overflow-hidden rounded-2xl border border-border-strong bg-[#0b0d10]/90 shadow-card backdrop-blur">
            <div className="flex items-center gap-2 border-b border-border px-4 py-3">
              <span className="h-3 w-3 rounded-full bg-[#ff5f57]/80" aria-hidden="true" />
              <span className="h-3 w-3 rounded-full bg-[#febc2e]/80" aria-hidden="true" />
              <span className="h-3 w-3 rounded-full bg-[#28c840]/80" aria-hidden="true" />
              <figcaption className="ml-3 font-mono text-xs text-faint">engineer.go</figcaption>
            </div>
            <pre tabIndex={0} aria-label="Code sample describing my stack" className="overflow-x-auto p-5 font-mono text-[0.8rem] leading-7 sm:p-6 sm:text-[0.86rem] lg:text-[0.74rem] xl:text-[0.86rem]">
              <code>
                <span className="text-[#c792ea]">package</span> <span className="text-fg">main</span>
                {"\n\n"}
                <span className="text-[#c792ea]">type</span> <span className="text-accent">Engineer</span>{" "}
                <span className="text-[#c792ea]">struct</span> {"{"}
                {"\n"}  <span className="text-fg">Role</span>   <span className="text-[#82aaff]">string</span>
                {"\n"}  <span className="text-fg">Stack</span>  []<span className="text-[#82aaff]">string</span>
                {"\n"}  <span className="text-fg">Cloud</span>  []<span className="text-[#82aaff]">string</span>
                {"\n"}  <span className="text-fg">Data</span>   []<span className="text-[#82aaff]">string</span>
                {"\n"}
                {"}"}
                {"\n\n"}
                <span className="text-[#c792ea]">var</span> <span className="text-fg">kannan</span> = <span className="text-accent">Engineer</span>
                {"{"}
                {"\n"}  <span className="text-fg">Role</span>:  <span className="text-[#c3e88d]">&quot;Software Engineer&quot;</span>,
                {"\n"}  <span className="text-fg">Stack</span>: []<span className="text-[#82aaff]">string</span>{"{"}
                <span className="text-[#c3e88d]">&quot;Go&quot;</span>, <span className="text-[#c3e88d]">&quot;.NET&quot;</span>,{" "}
                <span className="text-[#c3e88d]">&quot;React&quot;</span>{"}"},
                {"\n"}  <span className="text-fg">Cloud</span>: []<span className="text-[#82aaff]">string</span>{"{"}
                <span className="text-[#c3e88d]">&quot;AWS&quot;</span>, <span className="text-[#c3e88d]">&quot;Docker&quot;</span>,{" "}
                <span className="text-[#c3e88d]">&quot;Kubernetes&quot;</span>{"}"},
                {"\n"}  <span className="text-fg">Data</span>:  []<span className="text-[#82aaff]">string</span>{"{"}
                <span className="text-[#c3e88d]">&quot;PostgreSQL&quot;</span>, <span className="text-[#c3e88d]">&quot;SQL Server&quot;</span>
                {"}"},
                {"\n"}
                {"}"}
              </code>
            </pre>
          </figure>

          {/* Stats */}
          <dl className="mt-4 grid grid-cols-3 gap-3">
            {stats.map((s) => (
              <div key={s.label} className="flex flex-col gap-1 rounded-xl border border-border bg-surface/60 p-3 backdrop-blur sm:p-4">
                <dt className="text-[0.7rem] leading-snug text-faint sm:text-xs">{s.label}</dt>
                <dd className="order-first text-2xl font-semibold text-fg sm:text-3xl">{s.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      {/* Tech strip */}
      <div className="border-y border-border/70 bg-bg-soft/60">
        <ul
          aria-label="Core technologies"
          className="shell flex flex-wrap items-center justify-center gap-x-8 gap-y-4 py-6 xl:justify-between"
        >
          {techRow.map((t, i) => (
            <li
              key={t.name}
              className="group flex animate-enter items-center gap-2.5 font-mono text-xs uppercase tracking-[0.14em] text-faint transition-colors duration-300 hover:text-fg"
              style={stagger(500 + i * 40)}
            >
              <TechIcon name={t.icon} className="h-5 w-5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:text-accent" />
              {t.name}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
