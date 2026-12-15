import type { CSSProperties } from "react";

/** Props for a scroll-revealed element with an optional stagger delay in ms (see RevealObserver). */
export function reveal(delay = 0) {
  return { "data-reveal": "", style: { ["--d" as string]: `${delay}ms` } as CSSProperties };
}
