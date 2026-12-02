import Link from "next/link";
import { ParkMenu, sites } from "@raw/ui";
import type { Dictionary, Locale } from "@/content/i18n";
import { nav } from "@/content/site";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { Logo } from "./Logo";
import { NavMenu } from "./NavMenu";

export function SiteHeader({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const t = dict.nav;

  return (
    <header className="sticky top-0 z-40 bg-bg/90 backdrop-blur">
      <div className="flex items-center">
        {/* Tanaruz's own bar */}
        <div className="mx-auto flex w-full max-w-7xl min-w-0 items-center gap-4 px-4 py-4 sm:gap-6 sm:px-6">
          <Link href="/" aria-label={t.home} className="text-lg sm:text-xl">
            <Logo />
          </Link>
          <nav aria-label={t.main} className="ml-auto hidden lg:block">
            <ul className="flex items-center gap-7 whitespace-nowrap text-xs uppercase tracking-[0.2em]">
              {nav.map((item) => (
                <li key={item.key}>
                  {item.children ? (
                    <NavMenu label={t[item.key]} items={item.children.map((c) => ({ href: c.href, label: t[c.key] }))} />
                  ) : (
                    <Link href={item.href} className="text-muted hover:text-fg">
                      {t[item.key]}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </nav>
          <Link
            href="/rent"
            className="ml-auto hidden whitespace-nowrap rounded-full bg-accent px-5 py-2 text-sm font-semibold text-accent-fg sm:block lg:ml-0"
          >
            {t.rentCta}
          </Link>
          <div className="ml-auto sm:ml-0">
            <LanguageSwitcher locale={locale} label={t.language} />
          </div>
          <details className="relative lg:hidden">
            <summary className="cursor-pointer list-none text-sm [&::-webkit-details-marker]:hidden">{t.menu}</summary>
            <ul className="absolute right-0 z-50 mt-3 w-60 rounded-xl bg-surface p-2 shadow-xl">
              {nav.map((item) => (
                <li key={item.key}>
                  {item.children ? (
                    <>
                      <p className="px-3 pt-3 pb-1 text-xs uppercase tracking-[0.2em] text-muted">{t[item.key]}</p>
                      {item.children.map((child) => (
                        <Link key={child.href} href={child.href} className="block rounded-lg px-3 py-2 text-sm hover:bg-bg">
                          {t[child.key]}
                        </Link>
                      ))}
                    </>
                  ) : (
                    <Link href={item.href} className="block rounded-lg px-3 py-2 text-sm hover:bg-bg">
                      {t[item.key]}
                    </Link>
                  )}
                </li>
              ))}
              <li className="sm:hidden">
                <Link href="/rent" className="mt-2 block rounded-lg bg-accent px-3 py-2 text-sm font-semibold text-accent-fg">
                  {t.rentCta}
                </Link>
              </li>
              {/* On phones the RAW World button is hidden, so the three worlds are listed here */}
              <li className="mt-2 border-t border-line px-3 pt-3 text-xs uppercase tracking-[0.2em] text-muted sm:hidden">RAW World</li>
              {sites.map((site) => (
                <li key={site.id} className="sm:hidden">
                  <a
                    href={site.url}
                    aria-current={site.id === "tanaruz" ? "page" : undefined}
                    className="block rounded-lg px-3 py-2 text-sm hover:bg-bg"
                  >
                    {site.name}
                  </a>
                </li>
              ))}
            </ul>
          </details>
        </div>

        {/* The RAW World sits apart, in the far corner: part of the park, not of Tanaruz's own menu */}
        <div className="hidden shrink-0 items-center self-stretch border-l border-line px-4 sm:flex sm:px-6">
          <ParkMenu current="tanaruz" />
        </div>
      </div>
    </header>
  );
}
