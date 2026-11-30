import type { CSSProperties } from "react";
import HeroLoom from "../HeroLoom";
import Magnetic from "../ui/Magnetic";
import { hero } from "@/lib/content";

const i = (n: number) => ({ "--i": n }) as CSSProperties;

export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <HeroLoom />
      <div className="container hero-inner">
        <div className="hero-meta reveal" style={i(0)}>
          <span className="label">
            <span className="idx">(NL)</span> {hero.kicker}
          </span>
          <span className="label">Remote-first · Working worldwide</span>
        </div>

        <h1 id="hero-title" className="hero-title reveal reveal-lines">
          {hero.lines.map((l, n) => (
            <span key={l.text} className="line" style={i(n)}>
              <span>{l.text}</span>
            </span>
          ))}
        </h1>

        <div className="hero-bottom">
          <div className="hero-actions reveal" style={i(5)}>
            <Magnetic>
              <a href={hero.primaryCta.href} className="btn btn-accent">
                {hero.primaryCta.label} <span className="arrow" aria-hidden="true">↗</span>
              </a>
            </Magnetic>
            <Magnetic>
              <a href={hero.secondaryCta.href} className="btn">{hero.secondaryCta.label}</a>
            </Magnetic>
          </div>
        </div>
      </div>

      <div className="container hero-foot reveal" style={i(6)}>
        <ul className="hero-proof" aria-label="Highlights">
          {hero.proof.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
        <span className="scroll-cue" aria-hidden="true">
          Scroll <i />
        </span>
      </div>
    </section>
  );
}
