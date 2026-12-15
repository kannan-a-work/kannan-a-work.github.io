"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { navLinks, profile } from "@/lib/content";
import { DownloadIcon } from "./icons";

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("");
  const toggleRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);

  // Scroll-based styling.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Active section indicator: the section crossing the middle band of the viewport.
  useEffect(() => {
    const sections = navLinks
      .map((l) => document.getElementById(l.id))
      .filter((s): s is HTMLElement => !!s);
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((s) => io.observe(s));
    const onTop = () => {
      if (window.scrollY < 200) setActive("");
    };
    window.addEventListener("scroll", onTop, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onTop);
    };
  }, []);

  const close = useCallback((returnFocus = false) => {
    setOpen(false);
    if (returnFocus) toggleRef.current?.focus();
  }, []);

  // Mobile menu: lock background scroll, Escape to close, focus first link, close on resize to desktop.
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    firstLinkRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close(true);
    };
    const mq = window.matchMedia("(min-width: 768px)");
    const onMq = () => mq.matches && close();
    window.addEventListener("keydown", onKey);
    mq.addEventListener("change", onMq);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onMq);
    };
  }, [open, close]);

  const solid = scrolled || open;

  return (
    <>
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-500 ${
        solid ? "border-b border-border/80 bg-bg/75 backdrop-blur-xl" : "border-b border-transparent"
      }`}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-[60] focus:rounded-md focus:bg-accent focus:px-4 focus:py-2 focus:text-bg"
      >
        Skip to content
      </a>
      <nav aria-label="Primary" className="shell flex h-[var(--nav-h)] items-center justify-between gap-6">
        <a href="#top" className="group flex items-center gap-3" aria-label={`${profile.name}, back to top`}>
          <span className="grid h-9 w-9 place-items-center rounded-xl border border-border-strong bg-surface font-mono text-sm font-semibold text-accent transition-colors duration-300 group-hover:border-accent/60">
            {profile.initials}
          </span>
          <span className="hidden flex-col leading-tight lg:flex">
            <span className="text-sm font-semibold text-fg">{profile.name}</span>
            <span className="text-xs text-faint">{profile.role}</span>
          </span>
        </a>

        <ul className="hidden items-center gap-1 rounded-full border border-border/80 bg-surface/50 p-1 backdrop-blur md:flex">
          {navLinks.map((l) => {
            const isActive = active === l.id;
            return (
              <li key={l.id}>
                <a
                  href={`#${l.id}`}
                  aria-current={isActive ? "true" : undefined}
                  className={`relative block rounded-full px-4 py-2 text-sm transition-colors duration-300 ${
                    isActive ? "text-fg" : "text-muted hover:text-fg"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`absolute inset-0 rounded-full bg-surface-2 ring-1 ring-border-strong transition-all duration-300 ${
                      isActive ? "scale-100 opacity-100" : "scale-90 opacity-0"
                    }`}
                  />
                  <span className="relative">{l.label}</span>
                </a>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-2">
          <a
            href={profile.resume}
            download={profile.resumeFileName}
            className="btn-outline hidden px-4 py-2 md:inline-flex"
          >
            <DownloadIcon className="h-4 w-4" />
            Resume
          </a>

          <button
            ref={toggleRef}
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
            className="relative grid h-10 w-10 place-items-center rounded-xl border border-border-strong bg-surface text-fg md:hidden"
          >
            <span className="sr-only">Menu</span>
            <span aria-hidden="true" className="relative block h-3.5 w-5">
              <span
                className={`absolute left-0 top-0 h-0.5 w-5 rounded bg-current transition-transform duration-300 ${
                  open ? "translate-y-[6px] rotate-45" : ""
                }`}
              />
              <span
                className={`absolute left-0 top-[6px] h-0.5 w-5 rounded bg-current transition-opacity duration-200 ${
                  open ? "opacity-0" : ""
                }`}
              />
              <span
                className={`absolute left-0 top-3 h-0.5 w-5 rounded bg-current transition-transform duration-300 ${
                  open ? "-translate-y-[6px] -rotate-45" : ""
                }`}
              />
            </span>
          </button>
        </div>
      </nav>
    </header>

      {/* Mobile menu: kept outside the blurred header so its fixed positioning is relative to the viewport. */}
      <div
        id="mobile-menu"
        hidden={!open}
        className="fixed inset-x-0 bottom-0 top-[var(--nav-h)] z-40 bg-bg/95 backdrop-blur-xl md:hidden"
      >
        <div className="shell flex h-full flex-col justify-between overflow-y-auto pb-10 pt-6">
          <ul className="space-y-1">
            {navLinks.map((l, i) => (
              <li
                key={l.id}
                className="animate-enter"
                style={{ animationDelay: `${60 + i * 50}ms`, animationDuration: "0.5s" }}
              >
                <a
                  ref={i === 0 ? firstLinkRef : undefined}
                  href={`#${l.id}`}
                  onClick={() => close()}
                  aria-current={active === l.id ? "true" : undefined}
                  className="flex items-baseline justify-between border-b border-border py-4 text-3xl font-semibold tracking-tight text-fg transition-colors hover:text-accent"
                >
                  {l.label}
                  <span className="font-mono text-xs text-faint">0{i + 1}</span>
                </a>
              </li>
            ))}
          </ul>
          <a
            href={profile.resume}
            download={profile.resumeFileName}
            onClick={() => close()}
            className="btn-primary mt-10 w-full animate-enter"
            style={{ animationDelay: "320ms", animationDuration: "0.5s" }}
          >
            <DownloadIcon className="h-4 w-4" />
            Download Resume
          </a>
        </div>
      </div>
    </>
  );
}
