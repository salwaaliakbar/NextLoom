import type { ReactNode } from "react";

/** Editorial section head: section number + label on the left, serif title across the remaining columns. */
export default function SectionHead({

  index,
  label,
  title,
  children,
  aside,
  id,
}: {
  index: string;
  label: string;
  title: string;
  children?: ReactNode;
  aside?: ReactNode;
  id?: string;
}) {
  return (
    <header className={`sec-head${aside ? " has-aside" : ""}`}>
      <span className="label reveal">
        <span className="sec-num">{index}</span> — {label}
      </span>
      <h2 id={id} className="reveal" style={{ "--i": 1 } as React.CSSProperties}>{title}</h2>
      {children && (
        <p className="reveal" style={{ "--i": 2 } as React.CSSProperties}>{children}</p>
      )}
      {aside && <div className="sec-aside reveal" style={{ "--i": 3 } as React.CSSProperties}>{aside}</div>}
    </header>
  );
}
