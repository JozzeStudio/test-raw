import type { ReactNode } from "react";

type SectionProps = {
  id?: string;
  eyebrow?: string;
  title?: string;
  intro?: string;
  tone?: "dark" | "light";
  className?: string;
  children?: ReactNode;
};

export function Section({ id, eyebrow, title, intro, tone = "dark", className = "", children }: SectionProps) {
  return (
    <section id={id} className={`scroll-mt-24 ${tone === "light" ? "tone-light" : ""} ${className}`}>
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 md:py-28">
        {eyebrow && <p className="text-xs font-medium uppercase tracking-[0.3em] text-accent">{eyebrow}</p>}
        {title && (
          <h2 className="mt-4 max-w-3xl font-display text-4xl leading-[1.1] md:text-6xl">{title}</h2>
        )}
        {intro && <p className="mt-6 max-w-2xl text-lg text-muted">{intro}</p>}
        {children && <div className={title || intro ? "mt-12" : ""}>{children}</div>}
      </div>
    </section>
  );
}
