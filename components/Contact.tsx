import { profile } from "@/lib/content";
import { reveal } from "@/lib/reveal";
import { ArrowUpRightIcon, DownloadIcon, GitHubIcon, LinkedInIcon, MailIcon, MapPinIcon, PhoneIcon } from "./icons";

const channels = [
  {
    label: "Email",
    value: profile.email,
    href: `mailto:${profile.email}`,
    Icon: MailIcon,
    external: false,
    download: false,
  },
  {
    label: "LinkedIn",
    value: "in/kannan-a-597386233",
    href: profile.links.linkedin,
    Icon: LinkedInIcon,
    external: true,
    download: false,
  },
  {
    label: "GitHub",
    value: "github.com/kannan-a-work",
    href: profile.links.github,
    Icon: GitHubIcon,
    external: true,
    download: false,
  },
  {
    label: "Resume",
    value: "Download PDF",
    href: profile.resume,
    Icon: DownloadIcon,
    external: false,
    download: true,
  },
];

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="relative py-20 sm:py-28">
      <div className="shell">
        <div className="relative isolate overflow-hidden rounded-[2rem] border border-border-strong bg-surface/70 p-6 sm:p-10 lg:p-14">
          <div aria-hidden="true" className="absolute inset-0 -z-10">
            <div className="bg-grid absolute inset-0 opacity-70 [mask-image:radial-gradient(ellipse_at_top_left,#000,transparent_65%)]" />
            <div className="absolute -left-32 -top-32 h-96 w-96 rounded-full bg-accent/15 blur-3xl" />
            <div className="absolute -bottom-40 right-0 h-96 w-96 rounded-full bg-blue/15 blur-3xl" />
          </div>

          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <p className="eyebrow" {...reveal()}>
                <span className="text-faint">05</span>
                <span className="h-px w-8 bg-accent/50" aria-hidden="true" />
                Contact
              </p>
              <h2 id="contact-title" className="mt-4 text-h2 font-semibold text-fg" {...reveal(80)}>
                Let&apos;s work{" "}
                <span className="font-serif font-normal italic text-gradient">together.</span>
              </h2>
              <p className="mt-5 max-w-lg text-lead text-muted" {...reveal(160)}>
                I&apos;m open to Software Engineer, Backend, and Full Stack roles. The best way to reach me is by email.
              </p>
              <div className="mt-8 flex flex-wrap gap-3" {...reveal(240)}>
                <a href={`mailto:${profile.email}`} className="btn-primary">
                  <MailIcon className="h-4 w-4" />
                  Email me
                </a>
                <a href={profile.resume} download={profile.resumeFileName} className="btn-outline">
                  <DownloadIcon className="h-4 w-4" />
                  Download Resume
                </a>
              </div>
              <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-faint" {...reveal(300)}>
                <a href={`tel:${profile.phone.replace(/\s/g, "")}`} className="inline-flex items-center gap-2 transition-colors hover:text-fg">
                  <PhoneIcon className="h-4 w-4" />
                  {profile.phone}
                </a>
                <span className="inline-flex items-center gap-2">
                  <MapPinIcon className="h-4 w-4" />
                  {profile.location}
                </span>
              </div>
            </div>

            <ul className="grid gap-3 sm:grid-cols-2 lg:col-span-6">
              {channels.map(({ label, value, href, Icon, external, download }, i) => (
                <li key={label} {...reveal(120 + i * 80)}>
                  <a
                    href={href}
                    {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    {...(download ? { download: profile.resumeFileName } : {})}
                    className="group flex h-full items-center gap-4 rounded-2xl border border-border bg-bg-soft/80 p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/50 hover:bg-surface-2 active:scale-[0.99]"
                  >
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-border-strong bg-surface text-muted transition-colors duration-300 group-hover:text-accent">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm font-medium text-fg">{label}</span>
                      <span className="block truncate text-xs text-faint">{value}</span>
                    </span>
                    <ArrowUpRightIcon className="h-4 w-4 shrink-0 text-faint transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
                    {external && <span className="sr-only">(opens in a new tab)</span>}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
