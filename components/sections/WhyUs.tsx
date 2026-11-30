import { sectionHeads, whyUs } from "@/lib/content";
import SectionHead from "./SectionHead";

/** Four statements set large; the body text rises from faint to full ink on hover. */
export default function WhyUs() {
  const head = sectionHeads.why;
  return (
    <section className="sec" id="why" aria-labelledby="why-title">
      <div className="container">
        <SectionHead index="04" label={head.label} title={head.title} id="why-title" />
        <ul className="why-list">
          {whyUs.map((w, i) => (
            <li key={w.title} className="why-item reveal" style={{ "--i": i % 2 } as React.CSSProperties}>
              <span className="label label-line">
                <span className="idx">0{i + 1}</span>
              </span>
              <p>
                {w.title}. <span>{w.body}</span>
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
