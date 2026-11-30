import Logo from "./Logo";
import { navLinks, site } from "@/lib/content";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <Logo />
            <p>AI-first IT services &amp; consulting. Weaving intelligence into everyday work.</p>
          </div>
          <nav className="footer-col" aria-label="Footer">
            <span className="label">Explore</span>
            {navLinks.map((l) => (
              <a key={l.href} href={l.href}>{l.label}</a>
            ))}
          </nav>
          <div className="footer-col">
            <span className="label">Contact</span>
            <a href={`mailto:${site.email}`}>{site.email}</a>
            <a href="#contact">Start a project</a>
          </div>
        </div>
        <p className="footer-mark" aria-hidden="true">
          Next<i>Loom</i>
        </p>
        <div className="footer-base">
          <span>© {new Date().getFullYear()} NextLoom. All rights reserved.</span>
          <a href="#top" className="link-u">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}
