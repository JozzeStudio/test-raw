import type { ReactNode } from "react";
import { MediaPlaceholder } from "./MediaPlaceholder";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  intro?: string;
  media?: string;
  children?: ReactNode;
};

export function PageHero({ eyebrow, title, intro, media, children }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden">
      {media && <MediaPlaceholder label={media} className="absolute inset-0 opacity-40" />}
      {/* Waterline: the deep water every page sits on. */}
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 h-1/3 bg-[linear-gradient(180deg,transparent,color-mix(in_oklab,var(--raw-deep)_70%,transparent))]"
      />
      <div className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 md:py-36">
        <p className="text-xs font-medium uppercase tracking-[0.3em] text-accent">{eyebrow}</p>
        <h1 className="mt-5 max-w-4xl font-display text-4xl leading-[1.05] sm:text-5xl md:text-7xl">{title}</h1>
        {intro && <p className="mt-6 max-w-2xl text-lg text-muted md:text-xl">{intro}</p>}
        {children && <div className="mt-10">{children}</div>}
      </div>
    </section>
  );
}
