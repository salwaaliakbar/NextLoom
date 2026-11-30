"use client";

import { useState } from "react";
import { sectionHeads, services } from "@/lib/content";
import SectionHead from "./SectionHead";

export default function Services() {
  const [open, setOpen] = useState<number | null>(null); // all services start closed
  const head = sectionHeads.services;

  return (
    <section className="sec" id="services" aria-labelledby="services-title">
      <div className="container">
        <SectionHead index="01" label={head.label} title={head.title} id="services-title">
          {head.body}
        </SectionHead>

        <ol className="svc-list">
          {services.map((s, i) => {
            const isOpen = open === i;
            const panelId = `svc-panel-${i}`;
            return (
              <li
                key={s.title}
                className={`svc reveal${s.featured ? " core" : ""}`}
                data-open={isOpen}
                style={{ "--i": i % 3 } as React.CSSProperties}
              >
                <h3>
                  <button
                    className="svc-btn"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpen(isOpen ? null : i)}
                  >
                    <span className="svc-num" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                    <span className="svc-title">{s.title}</span>
                    <span className="svc-tag">{s.featured ? "Core offering" : "Service"}</span>
                    <span className="svc-plus" aria-hidden="true" />
                  </button>
                </h3>
                <div id={panelId} className="svc-panel" role="region" aria-label={s.title} inert={!isOpen}>
                  <div>
                    <div className="svc-body">
                      <p>{s.body}</p>
                      {s.ticks && (
                        <ul>
                          {s.ticks.map((t) => (
                            <li key={t}>{t}</li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
