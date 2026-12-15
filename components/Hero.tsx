import { profile } from "@/lib/content";
import { GitHubIcon, LinkedInIcon, MailIcon, DownloadIcon } from "./icons";

export function Hero() {
  return (
    <section className="flex min-h-[88vh] flex-col justify-center pt-24">
      <p className="animate-fade-up font-mono text-sm text-accent">
        Hi, my name is
      </p>
      <h1 className="mt-3 animate-fade-up text-4xl font-bold tracking-tight text-fg sm:text-6xl [animation-delay:60ms] [animation-fill-mode:both]">
        {profile.name}.
      </h1>
      <h2 className="mt-2 animate-fade-up text-3xl font-bold tracking-tight text-muted sm:text-5xl [animation-delay:120ms] [animation-fill-mode:both]">
        I build reliable backend systems and web applications.
      </h2>
      <p className="mt-6 max-w-xl animate-fade-up text-base leading-relaxed text-muted [animation-delay:180ms] [animation-fill-mode:both]">
        {profile.tagline}
      </p>

      <div className="mt-8 flex animate-fade-up flex-wrap items-center gap-3 [animation-delay:240ms] [animation-fill-mode:both]">
        <a
          href="#projects"
          className="rounded-md bg-accent px-5 py-2.5 text-sm font-medium text-bg transition-opacity hover:opacity-90"
        >
          View my work
        </a>
        <a
          href={profile.resume}
          className="inline-flex items-center gap-2 rounded-md border border-border px-5 py-2.5 text-sm font-medium text-fg transition-colors hover:border-accent hover:text-accent"
        >
          <DownloadIcon className="h-4 w-4" />
          Resume
        </a>
      </div>

      <div className="mt-8 flex animate-fade-up items-center gap-5 text-muted [animation-delay:300ms] [animation-fill-mode:both]">
        <a aria-label="GitHub" href={profile.links.github} target="_blank" rel="noreferrer" className="transition-colors hover:text-accent">
          <GitHubIcon className="h-5 w-5" />
        </a>
        <a aria-label="LinkedIn" href={profile.links.linkedin} target="_blank" rel="noreferrer" className="transition-colors hover:text-accent">
          <LinkedInIcon className="h-5 w-5" />
        </a>
        <a aria-label="Email" href={`mailto:${profile.email}`} className="transition-colors hover:text-accent">
          <MailIcon className="h-5 w-5" />
        </a>
      </div>
    </section>
  );
}
