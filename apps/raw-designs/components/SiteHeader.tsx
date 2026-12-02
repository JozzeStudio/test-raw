"use client";

import Link from "next/link";
import { ParkMenu, sites } from "@raw/ui";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { collections } from "@/content/catalog";
import { sectionText, type Dictionary, type Locale } from "@/content/i18n";
import { CartLink } from "./CartLink";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { Mark } from "./Marks";

// Same chunky face as the colour-block labels on the homepage, just smaller.
const linkClass = (active: boolean) =>
  `wordmark whitespace-nowrap text-cream ${active ? "underline decoration-mustard decoration-2 underline-offset-[6px]" : "opacity-80 hover:opacity-100"}`;

// Hover a link and its symbol from the colour grid pops in beside it.
function MarkLink({ href, label, active, tabIndex }: { href: string; label: string; active: boolean; tabIndex?: number }) {
  return (
    <Link href={href} tabIndex={tabIndex} className={`group inline-flex items-center leading-[0.9] ${linkClass(active)}`}>
      <Mark
        href={href}
        className={`h-[24px] transition-[width,margin,transform,opacity] duration-300 ease-out ${
          active ? "mr-0.5 w-8 scale-100 opacity-100" : "mr-0 w-0 scale-50 opacity-0 group-hover:mr-0.5 group-hover:w-8 group-hover:scale-100 group-hover:opacity-100 group-focus-visible:mr-0.5 group-focus-visible:w-8 group-focus-visible:scale-100 group-focus-visible:opacity-100"
        }`}
      />
      {label}
    </Link>
  );
}

// Slim header: Shop All, About, Contact. Clicking Shop All slides it left and opens the branches beside it
// (Catalog, Interior, Decoration, Office). It stays open until Shop All is clicked again or Escape is pressed.
export function SiteHeader({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const inCatalog = pathname.startsWith("/shop") || pathname.startsWith("/collections");
  const sections = [
    { href: "/shop", label: dict.nav.catalog },
    ...collections.map((c) => ({ href: `/collections/${c.slug}`, label: sectionText(dict, c.slug).name })),
  ];

  return (
    <header className="v7-site-header sticky top-0 z-40 bg-coal">
      <div className="flex h-16 items-center gap-6 px-5 sm:px-8">
        <Link href="/" className="wordmark text-2xl text-cream">
          RAW Designs<sup className="ml-0.5 align-super text-[0.35em] tracking-normal">®</sup>
        </Link>

        <nav aria-label="Main" className="ml-auto hidden md:block">
          <ul className="flex items-center gap-6 text-[19px] leading-[0.9]">
            <li className="flex items-center" onKeyDown={(e) => e.key === "Escape" && setOpen(false)}>
              <button
                type="button"
                aria-expanded={open}
                aria-controls="catalog-sections"
                onClick={() => setOpen((v) => !v)}
                className="inline-flex items-center gap-1.5 text-cream"
              >
                <span className={linkClass(inCatalog)}>{dict.nav.shopAll}</span>
                <span aria-hidden className={`inline-block text-[0.8em] leading-none transition-transform duration-300 ${open ? "rotate-45" : ""}`}>
                  +
                </span>
              </button>
              {/* Sections unfold to the right; the right-aligned nav pushes Catalog to the left as they open. */}
              <ul
                id="catalog-sections"
                inert={!open}
                className={`flex items-center gap-5 overflow-hidden transition-[max-width,opacity,margin] duration-500 ease-out ${
                  open ? "ml-5 max-w-[32rem] opacity-100" : "ml-0 max-w-0 opacity-0"
                }`}
              >
                {sections.map((s) => (
                  <li key={s.href} className="flex items-center">
                    <MarkLink href={s.href} label={s.label} active={pathname === s.href} tabIndex={open ? 0 : -1} />
                  </li>
                ))}
              </ul>
            </li>
            <li className="flex items-center">
              <MarkLink href="/about" label={dict.nav.about} active={pathname.startsWith("/about")} />
            </li>
            <li className="flex items-center">
              <MarkLink href="/contact" label={dict.nav.contact} active={pathname.startsWith("/contact")} />
            </li>
          </ul>
        </nav>

        <div className="ml-auto flex items-center gap-5 md:ml-0">
          <LanguageSwitcher locale={locale} label={dict.nav.language} />
          <CartLink />
          {/* The way to the other RAW worlds, in the right corner, the same on all three sites */}
          <ParkMenu current="raw-designs" className="hidden text-cream sm:block" />
        </div>

        <details className="relative md:hidden">
          <summary className="cursor-pointer list-none text-sm text-cream">{dict.nav.menu}</summary>
          <ul className="absolute right-0 mt-3 w-48 bg-cream p-2 text-coal">
            {[...sections, { href: "/about", label: dict.nav.about }, { href: "/contact", label: dict.nav.contact }].map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="wordmark block px-3 py-2 text-lg hover:bg-mustard">
                  {item.label}
                </Link>
              </li>
            ))}
            {/* On phones the RAW World button is hidden, so the three worlds are listed here */}
            <li className="mt-2 border-t border-coal/20 px-3 pt-3 text-xs uppercase tracking-[0.2em] opacity-60 sm:hidden">RAW World</li>
            {sites.map((site) => (
              <li key={site.id} className="sm:hidden">
                <a
                  href={site.url}
                  aria-current={site.id === "raw-designs" ? "page" : undefined}
                  className="block px-3 py-2 text-base hover:bg-mustard"
                >
                  {site.name}
                </a>
              </li>
            ))}
          </ul>
        </details>
      </div>
    </header>
  );
}
