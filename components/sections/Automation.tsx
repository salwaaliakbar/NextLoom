"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { automationStats, flowExample, flowSteps, sectionHeads } from "@/lib/content";
import SectionHead from "./SectionHead";
import Magnetic from "../ui/Magnetic";
import { getLenis } from "../ui/SmoothScroll";

const STEPS = flowSteps.length;

export default function Automation() {
  const pinRef = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(0);
  const head = sectionHeads.automation;

  const { scrollYProgress } = useScroll({ target: pinRef, offset: ["start start", "end end"] });
  useMotionValueEvent(scrollYProgress, "change", (p) => {
    setStep(Math.min(STEPS - 1, Math.max(0, Math.floor(p * STEPS))));
  });

  // Clicking a step scrolls to the middle of that step's scroll range, so scroll and state never disagree.
  const goTo = (i: number) => {
    const pin = pinRef.current;
    if (!pin) return;
    const top = pin.getBoundingClientRect().top + window.scrollY;
    const range = pin.offsetHeight - window.innerHeight;
    const y = top + range * ((i + 0.5) / STEPS);
    const lenis = getLenis();
    if (lenis) lenis.scrollTo(y, { duration: 1.1 });
    else window.scrollTo({ top: y, behavior: "smooth" });
  };

  const out = flowExample.outputs[step];

  return (
    <section className="auto" id="automation" aria-labelledby="automation-title">
      <div className="container auto-intro">
        <SectionHead
          index="02"
          label={head.label}
          title={head.title}
          id="automation-title"
          aside={
            <ol className="pain-list" aria-label="Work we automate">
              {head.points.map((p, i) => (
                <li key={p.title}>
                  <span className="label label-line">
                    <span className="idx">0{i + 1}</span>
                  </span>
                  <div>
                    <b>{p.title}</b>
                    <span>{p.body}</span>
                  </div>
                </li>
              ))}
            </ol>
          }
        >
          {head.body}
        </SectionHead>
      </div>

      <div className="auto-pin" ref={pinRef}>
        <div className="auto-sticky">
          <div className="container auto-grid">
            <ol className="auto-steps" aria-label="Workflow steps">
              <motion.span className="auto-progress" style={{ scaleY: scrollYProgress }} aria-hidden="true" />
              {flowSteps.map((s, i) => (
                <li key={s.title} className={`auto-step${i === step ? " active" : ""}`}>
                  <button onClick={() => goTo(i)} aria-current={i === step ? "step" : undefined}>
                    <span className="n">0{i + 1}</span>
                    <b>{s.title}</b>
                    <small>{s.body}</small>
                  </button>
                </li>
              ))}
            </ol>

            <div className="auto-panel" role="group" aria-label={flowExample.label}>
              <div className="panel-bar">
                <span className="dots" aria-hidden="true"><i /><i /><i /></span>
                <span className="label">{flowExample.label}</span>
              </div>
              <div className="panel-input">
                <span className="from">From: {flowExample.input.source}</span>
                <p className="subj">“{flowExample.input.subject}”</p>
              </div>
              <div className="panel-output" aria-live="polite">
                <span className="label">
                  Step {step + 1} of {STEPS} · {flowSteps[step].title}
                </span>
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={step}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <p className="panel-status">
                      <span className="pulse" aria-hidden="true" />
                      {out.status}
                    </p>
                    <dl className="panel-rows">
                      {out.lines.map(([k, v]) => (
                        <div key={k}>
                          <dt>{k}</dt>
                          <dd>{v}</dd>
                        </div>
                      ))}
                    </dl>
                  </motion.div>
                </AnimatePresence>
              </div>
              <div className="panel-track" aria-hidden="true">
                {flowSteps.map((s, i) => (
                  <i key={s.title} className={i <= step ? "on" : undefined} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container auto-stats">
        <dl>
          {automationStats.map((s, i) => (
            <div key={s.value} className="reveal" style={{ "--i": i } as React.CSSProperties}>
              <dt>{s.value}</dt>
              <dd>{s.label}</dd>
            </div>
          ))}
        </dl>
        <span className="auto-cta reveal" style={{ "--i": 3 } as React.CSSProperties}>
          <Magnetic>
            <a href="#contact" className="btn btn-accent">
              Get a free automation audit <span className="arrow" aria-hidden="true">↗</span>
            </a>
          </Magnetic>
        </span>
      </div>
    </section>
  );
}
