"use client";

import { useEffect } from "react";
import Lenis from "lenis";

let instance: Lenis | null = null;
/** Lets other components pause smooth scrolling (e.g. while the mobile menu is open). */
export const getLenis = () => instance;

/**
 * Lenis smooth scrolling for the landing page. Uses native window scroll underneath, so sticky
 * sections, IntersectionObserver and Motion's useScroll keep working. Skipped for reduced motion
 * and touch devices (native scrolling is better there).
 */
export default function SmoothScroll() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || matchMedia("(pointer: coarse)").matches) return;
    const header = parseInt(getComputedStyle(document.documentElement).getPropertyValue("--header-h")) || 72;
    const lenis = new Lenis({ autoRaf: true, lerp: 0.1, anchors: { offset: -header } });
    instance = lenis;
    return () => {
      lenis.destroy();
      instance = null;
    };
  }, []);
  return null;
}
