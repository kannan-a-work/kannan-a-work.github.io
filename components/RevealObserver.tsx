"use client";

import { useEffect } from "react";

/**
 * Reveals every [data-reveal] element once it scrolls into view.
 * One shared IntersectionObserver; elements are unobserved after revealing.
 * Stagger is set per element with the --d CSS variable.
 */
export function RevealObserver() {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.setAttribute("data-shown", ""));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.setAttribute("data-shown", "");
            io.unobserve(e.target);
          }
        }
      },
      // Huge top margin: anything already scrolled past also counts, so fast jumps never leave content hidden.
      { rootMargin: "100000px 0px -8% 0px", threshold: 0 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return null;
}

