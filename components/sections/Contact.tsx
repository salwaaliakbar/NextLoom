import { sectionHeads, site } from "@/lib/content";
import ContactForm from "../ContactForm";

export default function Contact() {
  const head = sectionHeads.contact;
  return (
    <section className="sec contact" id="contact" aria-labelledby="contact-title">
      <div className="container">
        <span className="label reveal">
          <span className="sec-num">06</span> — {head.label}
        </span>
        <h2 id="contact-title" className="contact-title reveal reveal-lines" aria-label={head.title}>
          {head.titleLines.map((l, i) => (
            <span key={l} className="line" style={{ "--i": i } as React.CSSProperties} aria-hidden="true">
              <span>{l}</span>
            </span>
          ))}
        </h2>

        <div className="contact-grid">
          <div className="contact-aside reveal">
            <p>{head.body}</p>
            <dl>
              <div>
                <dt className="label">Email</dt>
                <dd>
                  <a className="link-u" href={`mailto:${site.email}`}>{site.email}</a>
                </dd>
              </div>
              <div>
                <dt className="label">Where</dt>
                <dd>Remote-first, working with clients worldwide</dd>
              </div>
              <div>
                <dt className="label">Reply time</dt>
                <dd>Within one business day</dd>
              </div>
            </dl>
          </div>
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
