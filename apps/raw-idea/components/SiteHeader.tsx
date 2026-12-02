import Link from "next/link";
import { ParkMenu, sites } from "@raw/ui";
import { HeaderLogo } from "./HeaderLogo";
import { nav } from "@/content/site";
import { HeaderQuote } from "./HeaderQuote";
import { QuoteButton } from "./QuoteButton";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 bg-bg">
      <div className="frame flex h-16 items-center gap-3 md:h-20 md:gap-8">
        <HeaderLogo />
        <nav aria-label="Main" className="mx-auto hidden lg:block">
          <ul className="flex items-center gap-8">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="label decoration-accent decoration-[3px] underline-offset-[6px] hover:underline"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <HeaderQuote>
          <QuoteButton dot={false} className="min-h-11 px-5 text-small sm:min-h-12">
            <span className="lg:hidden">Get a quote</span>
            <span className="hidden lg:inline">Get your quotation</span>
          </QuoteButton>
        </HeaderQuote>
        {/* The way to the other worlds, in the right corner; on small screens it lives in the menu */}
        <ParkMenu current="raw-idea" className="hidden lg:block" />
        <details className="group relative ml-3 lg:hidden">
          <summary className="btn btn-paper min-h-11 cursor-pointer list-none px-4 [&::-webkit-details-marker]:hidden">
            Menu
          </summary>
          <div className="fixed inset-x-0 top-16 md:top-20 hidden rounded-b-card bg-fg p-[var(--gutter)] text-surface shadow-xl group-open:block">{/* taste-skill-ignore: open menu floats */}
            <ul className="space-y-1">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="block py-2 font-display text-sub">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <QuoteButton variant="paper" className="mt-6 w-full" />
            <p className="label mt-8 opacity-60">RAW World</p>
            <ul className="mt-2 grid gap-1">
              {sites.map((site) => (
                <li key={site.id}>
                  <a
                    href={site.url}
                    aria-current={site.id === "raw-idea" ? "page" : undefined}
                    className="flex items-baseline justify-between gap-3 py-1.5"
                  >
                    <span className="font-semibold">{site.name}</span>
                    <span className="text-small opacity-60">{site.id === "raw-idea" ? "You are here" : site.tagline}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </details>
      </div>
    </header>
  );
}
