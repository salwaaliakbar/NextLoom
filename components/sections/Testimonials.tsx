"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { sectionHeads, testimonials } from "@/lib/content";
import SectionHead from "./SectionHead";

const pad = (n: number) => String(n).padStart(2, "0");

/** One real review at a time, set as a pull-quote, with an index of reviewers beside it. */
export default function Testimonials() {
  const [active, setActive] = useState(0);
  const listRef = useRef<HTMLOListElement>(null);
  const head = sectionHeads.testimonials;
  const t = testimonials[active];
  const total = testimonials.length;

  const go = (n: number) => setActive((n + total) % total);

  // Arrow keys move through the index like a listbox.
  const onKey = (e: React.KeyboardEvent) => {
    if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
    e.preventDefault();
    const next = (active + (e.key === "ArrowDown" ? 1 : -1) + total) % total;
    go(next);
    listRef.current?.querySelectorAll("button")[next]?.focus();
  };

  return (
    <section className="sec" id="testimonials" aria-labelledby="testimonials-title">
      <div className="container">
        <SectionHead index="05" label={head.label} title={head.title} id="testimonials-title" />

        <div className="reviews">
          <div className="review-stage reveal" aria-live="polite">
            <span className="review-mark" aria-hidden="true">“</span>
            <AnimatePresence mode="wait" initial={false}>
              <motion.figure
                key={active}
                initial={{ opacity: 0, y: 18, filter: "blur(4px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -10, filter: "blur(4px)" }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              >
                <blockquote className={`review-quote${t.quote.length > 260 ? " long" : ""}`}>{t.quote}</blockquote>
                <figcaption className="review-meta">
                  <b>{t.author}</b>
                  <span>
                    <span aria-hidden="true">{t.flag} </span>
                    {t.country}
                  </span>
                  <span className="stars" aria-label="5 out of 5 stars">★★★★★</span>
                  {t.tag && <span className="tag">{t.tag}</span>}
                </figcaption>
              </motion.figure>
            </AnimatePresence>
            <div className="review-foot">
              <div className="review-nav">
                <span className="count">
                  {pad(active + 1)} / {pad(total)}
                </span>
                <span className="review-arrows">
                  <button className="icon-btn" onClick={() => go(active - 1)} aria-label="Previous review">
                    <ArrowLeft aria-hidden="true" />
                  </button>
                  <button className="icon-btn" onClick={() => go(active + 1)} aria-label="Next review">
                    <ArrowRight aria-hidden="true" />
                  </button>
                </span>
              </div>
              <p className="review-source">{head.source}</p>
            </div>
          </div>

          <div className="review-index reveal" style={{ "--i": 1 } as React.CSSProperties}>
            <ol ref={listRef} aria-label="Choose a review" onKeyDown={onKey}>
              {testimonials.map((r, i) => (
                <li key={r.author}>
                  <button aria-current={i === active ? "true" : undefined} onClick={() => go(i)}>
                    <span>{r.author}</span>
                    <span>{pad(i + 1)}</span>
                  </button>
                </li>
              ))}
            </ol>

          </div>
        </div>
      </div>
    </section>
  );
}
