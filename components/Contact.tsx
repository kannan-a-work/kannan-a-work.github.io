import { Section } from "./Section";
import { profile } from "@/lib/content";
import { GitHubIcon, LinkedInIcon, MailIcon } from "./icons";

export function Contact() {
  return (
    <Section id="contact" label="05. get in touch" title="Contact">
      <div className="rounded-lg border border-border bg-surface p-8 text-center">
        <h3 className="text-xl font-semibold text-fg">
          Let&apos;s build something.
        </h3>
        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-muted">
          I&apos;m open to backend and full-stack opportunities. Whether you have
          a question or just want to say hi, my inbox is always open.
        </p>
        <a
          href={`mailto:${profile.email}`}
          className="mt-6 inline-flex items-center gap-2 rounded-md bg-accent px-6 py-3 text-sm font-medium text-bg transition-opacity hover:opacity-90"
        >
          <MailIcon className="h-4 w-4" />
          {profile.email}
        </a>
        <div className="mt-6 flex items-center justify-center gap-5 text-muted">
          <a aria-label="GitHub" href={profile.links.github} target="_blank" rel="noreferrer" className="transition-colors hover:text-accent">
            <GitHubIcon className="h-5 w-5" />
          </a>
          <a aria-label="LinkedIn" href={profile.links.linkedin} target="_blank" rel="noreferrer" className="transition-colors hover:text-accent">
            <LinkedInIcon className="h-5 w-5" />
          </a>
        </div>
        <p className="mt-6 font-mono text-xs text-muted">
          {profile.phone} · {profile.location}
        </p>
      </div>
    </Section>
  );
}
