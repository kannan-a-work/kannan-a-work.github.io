"use client";

import { useEffect, useState } from "react";
import { navLinks, profile } from "@/lib/content";
import { ArrowUpIcon, GitHubIcon, LinkedInIcon, MailIcon } from "./icons";

export function Footer() {
  // Static export: render the build year, then correct to the visitor's current year.
  const [year, setYear] = useState(2026);
  useEffect(() => setYear(new Date().getFullYear()), []);

  const toTop = () => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
    document.getElementById("top")?.focus({ preventScroll: true });
  };

  return (
    <footer className="border-t border-border bg-bg-soft/60">
      <div className="shell grid gap-10 py-12 md:grid-cols-12 md:items-center">
        <div className="md:col-span-4">
          <p className="text-lg font-semibold text-fg">{profile.name}</p>
          <p className="text-sm text-faint">{profile.title}</p>
        </div>

        <nav aria-label="Footer" className="md:col-span-5">
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted md:justify-center">
            {navLinks.map((l) => (
              <li key={l.id}>
                <a href={`#${l.id}`} className="transition-colors hover:text-fg">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2 md:col-span-3 md:justify-end">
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
              className="grid h-10 w-10 place-items-center rounded-full border border-border text-muted transition-colors hover:border-accent/60 hover:text-accent"
            >
              <Icon className="h-[18px] w-[18px]" />
            </a>
          ))}
          <button
            type="button"
            onClick={toTop}
            aria-label="Back to top"
            className="group ml-2 grid h-10 w-10 place-items-center rounded-full bg-accent text-bg transition-transform duration-300 hover:-translate-y-0.5 active:scale-95"
          >
            <ArrowUpIcon className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5" />
          </button>
        </div>
      </div>
      <div className="border-t border-border/70">
        <p className="shell py-5 text-center font-mono text-xs text-faint md:text-left">
          © {year} {profile.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
