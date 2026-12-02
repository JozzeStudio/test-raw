import type { ReactNode } from "react";
import { RawIdeaMark } from "./RawIdeaMark";
import { sites, type SiteId } from "./sites";

type FooterProps = {
  current: SiteId;
  // App-specific columns (sitemap, contact, legal) rendered beside the park block.
  children?: ReactNode;
};

export function Footer({ current, children }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-(--raw-footer-bg) text-(--raw-footer-fg)">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-[1fr_2fr]">
        <div>
          <p className="text-xs uppercase tracking-widest opacity-60">Explore the park</p>
          <ul className="mt-4 space-y-3">
            {sites.map((site) => (
              <li key={site.id}>
                <a
                  href={site.url}
                  aria-current={site.id === current ? "page" : undefined}
                  className="group block"
                >
                  <span className="font-semibold group-hover:underline">{site.name}</span>
                  <span className="block text-sm opacity-60">{site.tagline}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="grid gap-8 sm:grid-cols-3">{children}</div>
      </div>
      <div className="border-t border-(--raw-park-border)">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-3 px-4 py-5 text-xs opacity-70 sm:px-6">
          <RawIdeaMark className="h-3 w-auto" />
          <span>Printed by RAW Idea. © {year}</span>
        </div>
      </div>
    </footer>
  );
}
