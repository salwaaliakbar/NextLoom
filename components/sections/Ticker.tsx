import { techStack } from "@/lib/content";

/** Endless mono ticker of the real tech stack. The list is rendered twice for a seamless loop; the copy is hidden from AT. */
export default function Ticker() {
  return (
    <section className="ticker" aria-label="What we build with">
      <div className="ticker-track">
        <ul>
          {techStack.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
        <ul aria-hidden="true">
          {techStack.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
