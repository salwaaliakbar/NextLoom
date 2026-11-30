"use client";

import { useEffect } from "react";

/**
 * Reveals `.reveal` elements (sets `data-revealed`) once they reach the viewport.
 *
 * Deliberately simple and self-healing: instead of a one-shot IntersectionObserver (which can
 * miss elements that were re-rendered, hot-reloaded or added later), it sweeps all unrevealed
 * elements on scroll, on resize and every 500ms. Anything that is on screen, or already above
 * the screen, gets revealed, so content can never stay invisible.
 * A data attribute is used (not a class) because React rewrites `className` on re-render.
 */
export default function RevealObserver() {
  useEffect(() => {
    let raf = 0;

    const sweep = () => {
      raf = 0;
      const limit = window.innerHeight * 0.94;
      document.querySelectorAll<HTMLElement>(".reveal:not([data-revealed])").forEach((el) => {
        const r = el.getBoundingClientRect();
        // Skip elements that aren't rendered (e.g. display:none on this breakpoint).
        if (r.width === 0 && r.height === 0) return;
        if (r.top < limit) el.setAttribute("data-revealed", "");
      });
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(sweep);
    };

    sweep();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    const timer = window.setInterval(sweep, 500);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.clearInterval(timer);
    };
  }, []);

  return null;
}
