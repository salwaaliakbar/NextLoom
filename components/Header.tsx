"use client";

import { useEffect, useRef, useState } from "react";
import Logo from "./Logo";
import ThemeToggle from "./ThemeToggle";
import Magnetic from "./ui/Magnetic";
import { getLenis } from "./ui/SmoothScroll";
import { navLinks, site } from "@/lib/content";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const btnRef = useRef<HTMLButtonElement>(null);

  // Solid background once scrolled; hide on scroll down, reveal on scroll up.
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      setHidden(y > 480 && y > last + 4 ? true : y < last - 4 ? false : (h) => h);
      last = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Highlight the section currently in view.
  useEffect(() => {
    const sections = navLinks
      .map((l) => document.querySelector<HTMLElement>(l.href))
      .filter((el): el is HTMLElement => !!el);
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(`#${e.target.id}`)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  // Mobile menu: lock scroll, close on Escape, move focus in and back out.
  useEffect(() => {
    const lenis = getLenis();
    if (open) {
      lenis?.stop();
      document.body.style.overflow = "hidden";
      menuRef.current?.querySelector<HTMLAnchorElement>("a")?.focus();
      const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
      window.addEventListener("keydown", onKey);
      return () => window.removeEventListener("keydown", onKey);
    }
    lenis?.start();
    document.body.style.overflow = "";
  }, [open]);

  const close = (refocus = false) => {
    setOpen(false);
    if (refocus) btnRef.current?.focus();
  };

  return (
    <>
      <header className={`site-header${scrolled ? " scrolled" : ""}${hidden && !open ? " hidden" : ""}`} id="top">
        <div className="container nav">
          <Logo />
          <nav className="nav-links" aria-label="Primary">
            {navLinks.map((l) => (
              <a key={l.href} href={l.href} className="nav-link" aria-current={active === l.href ? "true" : undefined}>
                <sup>{l.num}</sup>
                {l.label}
              </a>
            ))}
          </nav>
          <div className="nav-actions">
            <ThemeToggle />
            <span className="nav-cta">
              <Magnetic>
                <a href="#contact" className="btn btn-accent btn-sm">Book a free call</a>
              </Magnetic>
            </span>
            <button
              ref={btnRef}
              className="menu-btn"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((o) => !o)}
            >
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>

      <div
        ref={menuRef}
        id="mobile-menu"
        className={`mobile-menu${open ? " open" : ""}`}
        aria-hidden={!open}
        inert={!open}
        data-lenis-prevent
      >
        <nav aria-label="Mobile">
          <ol>
            {[...navLinks, { href: "#contact", label: "Contact", num: "06" }].map((l, i) => (
              <li key={l.href}>
                <a href={l.href} onClick={() => close()}>
                  <span className="line" style={{ "--i": i } as React.CSSProperties}>
                    <span>{l.label}</span>
                  </span>
                  <small>{l.num}</small>
                </a>
              </li>
            ))}
          </ol>
        </nav>
        <div className="mobile-menu-foot">
          <a href="#contact" className="btn btn-accent btn-block" onClick={() => close()}>Book a free call</a>
          <a href={`mailto:${site.email}`} className="label">{site.email}</a>
        </div>
      </div>
    </>
  );
}
