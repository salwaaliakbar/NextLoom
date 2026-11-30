"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { processSteps, sectionHeads } from "@/lib/content";
import SectionHead from "./SectionHead";

const ROMAN = ["i.", "ii.", "iii.", "iv.", "v.", "vi."];

/**
 * Desktop (>980px, motion allowed): the section pins and vertical scroll drives the track sideways.
 * Without JS the track is a native horizontal scroller; below 980px it is a vertical list.
 */
export default function Process() {
  const pinRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [distance, setDistance] = useState(0);
  const [pinned, setPinned] = useState(false);
  const head = sectionHeads.process;

  useEffect(() => {
    const mq = matchMedia("(min-width: 981px) and (prefers-reduced-motion: no-preference)");
    const measure = () => {
      const track = trackRef.current;
      const on = mq.matches;
      setPinned(on);
      setDistance(on && track ? Math.max(0, track.scrollWidth - window.innerWidth) : 0);
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (trackRef.current) ro.observe(trackRef.current);
    mq.addEventListener("change", measure);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      mq.removeEventListener("change", measure);
      window.removeEventListener("resize", measure);
    };
  }, []);

  const { scrollYProgress } = useScroll({ target: pinRef, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, [0, 1], [0, -distance]);

  return (
    <section className="sec proc" id="process" aria-labelledby="process-title">
      <div
        ref={pinRef}
        className={`proc-pin${pinned ? " pinned" : ""}`}
        style={pinned ? { height: `calc(100svh + ${distance}px)` } : undefined}
      >
        <div className="proc-sticky">
          <div className="container proc-head">
            <SectionHead index="03" label={head.label} title={head.title} id="process-title" />
          </div>
          <motion.div ref={trackRef} className="proc-track" style={pinned ? { x } : undefined}>
            {processSteps.map((s, i) => (
              <article key={s.title} className="proc-item reveal" style={{ "--i": i } as React.CSSProperties}>
                <span className="roman" aria-hidden="true">{ROMAN[i]}</span>
                <div>
                  <span className="label">Step 0{i + 1}</span>
                  <h3>{s.title}</h3>
                  <p>{s.body}</p>
                </div>
              </article>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
