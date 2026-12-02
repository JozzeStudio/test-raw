import type { ReactNode } from "react";

type SectionProps = {
  id?: string;
  title?: string;
  intro?: ReactNode;
  className?: string;
  children?: ReactNode;
};

// A section of the page: a heading that names it, an optional line under it, then its content.
export function Section({ id, title, intro, className = "", children }: SectionProps) {
  return (
    <section id={id} className={`py-[clamp(88px,11vw,180px)] ${className}`}>
      <div className="frame">
        {title && (
          <h2 data-reveal className="text-title">
            {title}
          </h2>
        )}
        {intro && (
          <p data-reveal style={{ "--i": 1 } as React.CSSProperties} className="mt-6 max-w-[56ch] text-body">
            {intro}
          </p>
        )}
        {children && <div className={title || intro ? "mt-12 md:mt-16" : ""}>{children}</div>}
      </div>
    </section>
  );
}
