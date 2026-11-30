/** NL mark: the "N" is the warp; a madder weft thread passes over its verticals and under its diagonal. */
export function LogoMark({ className = "brand-mark" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <path className="mk-t" d="M8 32h48" strokeWidth="4" strokeLinecap="round" />
      <path className="mk-n" d="M18 48V16l28 32V16" strokeWidth="5" strokeLinecap="square" strokeLinejoin="miter" />
      <path className="mk-t" d="M13 32h10M41 32h10" strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}

export default function Logo({ href = "#top" }: { href?: string }) {
  return (
    <a href={href} className="brand" aria-label="NextLoom home">
      <LogoMark />
      <span className="brand-word">Next<i>Loom</i></span>
    </a>
  );
}
