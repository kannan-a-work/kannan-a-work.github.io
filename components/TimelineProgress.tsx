"use client";

import { useEffect, useRef } from "react";

/**
 * Vertical timeline rail whose accent fill grows as the timeline scrolls through
 * the viewport. Writes a single CSS variable per animation frame (transform only).
 */
export function TimelineProgress() {
  const railRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const rail = railRef.current;
    const track = rail?.parentElement;
    if (!rail || !track) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      rail.style.setProperty("--p", "1");
      return;
    }
    let frame = 0;
    const update = () => {
      frame = 0;
      const r = track.getBoundingClientRect();
      const anchor = window.innerHeight * 0.6;
      const p = Math.min(1, Math.max(0, (anchor - r.top) / r.height));
      rail.style.setProperty("--p", p.toFixed(4));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div ref={railRef} aria-hidden="true" className="absolute bottom-2 left-[11px] top-2 w-px bg-border" style={{ ["--p" as string]: 0 }}>
      <div className="h-full w-full origin-top bg-gradient-to-b from-accent via-cyan to-blue [transform:scaleY(var(--p))]" />
    </div>
  );
}
