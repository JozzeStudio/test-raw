"use client";

import Image from "next/image";
import Link from "next/link";
import { ParkMenu, sites } from "@raw/ui";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useCart } from "@/context/CartContext";
import { LOCALE_COOKIE, locales, type Locale } from "@/content/i18n";

// v8 header, after the STANQ reference (inspiration 2/style inspo page.jpg): the black strip above is the
// shared park bar, turned black in v8.css; here, plain links left, the logo centred, small icon + text links
// right ("Bag (0)") and the shared RAW World menu in the corner. Shop opens a small panel with Catalog and Misprints; the current page is underlined.
const shopLinks = [
  { href: "/v8/shop", label: "Catalog" },
  { href: "/v8/misprints", label: "Misprints" },
];
const links = [
  { href: "/v8/process", label: "Process" },
  { href: "/v8/mission", label: "Mission" },
  { href: "/v8/about", label: "About us" },
];

function Chevron({ open }: { open: boolean }) {
  return (
    <svg viewBox="0 0 24 24" className={`h-3.5 w-3.5 transition-transform ${open ? "rotate-180" : ""}`} aria-hidden>
      <path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" strokeWidth="2.2" />
    </svg>
  );
}

function BagIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" aria-hidden>
      <path d="M3 4h2.2l2.1 10.2a1.5 1.5 0 0 0 1.5 1.2h8.6a1.5 1.5 0 0 0 1.5-1.1L20.5 8H6.1" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round" />
      <circle cx="9.5" cy="19.5" r="1.3" fill="currentColor" />
      <circle cx="17" cy="19.5" r="1.3" fill="currentColor" />
    </svg>
  );
}

function GlobeIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" aria-hidden>
      <circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <path d="M3.5 12h17M12 3.5c2.4 2.4 3.6 5.2 3.6 8.5s-1.2 6.1-3.6 8.5c-2.4-2.4-3.6-5.2-3.6-8.5s1.2-6.1 3.6-8.5Z" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
    </svg>
  );
}

function Bag({ withLabel = true }: { withLabel?: boolean }) {
  const { count } = useCart();
  return (
    <Link href="/cart" aria-label={`Bag, ${count} ${count === 1 ? "item" : "items"}`} className="inline-flex h-11 items-center gap-2 text-[14px] hover:underline hover:underline-offset-4">
      <BagIcon />
      {withLabel ? <span>Bag ({count})</span> : <span className="tabular-nums">({count})</span>}
    </Link>
  );
}

export function V8Header({ locale }: { locale: Locale }) {
  const router = useRouter();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [shopOpen, setShopOpen] = useState(false);
  const shopRef = useRef<HTMLLIElement>(null);
  const inShop = shopLinks.some((l) => pathname.startsWith(l.href));

  // The Shop panel closes on Escape or a click anywhere outside it.
  useEffect(() => {
    if (!shopOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setShopOpen(false);
    const onDown = (e: PointerEvent) => !shopRef.current?.contains(e.target as Node) && setShopOpen(false);
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [shopOpen]);

  const setLocale = (next: Locale) => {
    document.cookie = `${LOCALE_COOKIE}=${next}; path=/; max-age=31536000; samesite=lax`;
    router.refresh();
  };

  return (
    <header className="sticky top-0 z-50 border-b border-[#e3e3df] bg-[#f4f4f2]">
      <div className="grid h-[68px] grid-cols-[1fr_auto_1fr] items-center px-4 md:px-8">
        {/* Left: plain links (a menu button on a phone) */}
        <nav aria-label="Main" className="justify-self-start">
          <ul className="v8-ui hidden items-center gap-8 text-[16px] md:flex">
            <li ref={shopRef} className="relative">
              <button
                type="button"
                aria-expanded={shopOpen}
                aria-controls="v8-shop-menu"
                onClick={() => setShopOpen((v) => !v)}
                className={`inline-flex h-11 items-center gap-1.5 underline-offset-4 hover:underline ${inShop ? "underline decoration-2" : ""}`}
              >
                Shop
                <Chevron open={shopOpen} />
              </button>
              {shopOpen && (
                <ul id="v8-shop-menu" className="absolute left-0 top-full z-50 mt-[12px] min-w-[220px] border border-[#e3e3df] bg-[#f4f4f2] py-2 shadow-[0_18px_40px_-16px_rgb(0_0_0/0.35)]">
                  {shopLinks.map((l) => (
                    <li key={l.href}>
                      <Link
                        href={l.href}
                        onClick={() => setShopOpen(false)}
                        aria-current={pathname.startsWith(l.href) ? "page" : undefined}
                        className="flex h-12 items-center justify-between px-5 hover:bg-[#e8e8e5] aria-[current=page]:underline aria-[current=page]:decoration-2 aria-[current=page]:underline-offset-4"
                      >
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </li>
            {links.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  aria-current={pathname.startsWith(l.href) ? "page" : undefined}
                  className="underline-offset-4 hover:underline aria-[current=page]:underline aria-[current=page]:decoration-2"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <button
            type="button"
            aria-expanded={open}
            aria-controls="v8-menu"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-11 items-center gap-2 text-[14px] md:hidden"
          >
            <span aria-hidden className="grid gap-[5px]">
              <span className="block h-[1.5px] w-5 bg-current" />
              <span className="block h-[1.5px] w-5 bg-current" />
            </span>
            Menu
          </button>
        </nav>

        {/* Centre: the logo */}
        <Link href="/v8" aria-label="RAW Designs, home" className="justify-self-center">
          <Image src="/media/v8/raw-designs-logo.webp" alt="RAW Designs" width={1977} height={637} className="h-9 w-auto md:h-11" priority />
        </Link>

        {/* Right: language, contact, bag */}
        <div className="flex items-center justify-self-end gap-6">
          {/* Language: a small globe beside the code */}
          <label htmlFor="v8-lang" className="hidden h-11 cursor-pointer items-center gap-1.5 text-[14px] md:inline-flex">
            <GlobeIcon />
            <span className="sr-only">Language</span>
            <select
              id="v8-lang"
              value={locale}
              onChange={(e) => setLocale(e.target.value as Locale)}
              className="h-11 cursor-pointer bg-transparent text-[14px] hover:underline"
            >
              {locales.map((l) => (
                <option key={l} value={l}>
                  {l.toUpperCase()}
                </option>
              ))}
            </select>
          </label>
          <Link href="#contact" className="hidden h-11 items-center text-[14px] hover:underline hover:underline-offset-4 md:inline-flex">
            Contact
          </Link>
          <span className="md:hidden">
            <Bag withLabel={false} />
          </span>
          <span className="hidden md:inline">
            <Bag />
          </span>
          {/* The way to the other RAW worlds, the same button as on RAW Idea and Tanaruz */}
          <ParkMenu current="raw-designs" className="hidden md:block" />
        </div>
      </div>

      {/* Phone menu */}
      {open && (
        <div id="v8-menu" className="border-t border-[#e3e3df] bg-[#f4f4f2] px-4 pb-6 pt-2 md:hidden">
          <ul className="grid text-[17px]">
            <li className="pt-3 text-[13px] font-semibold uppercase tracking-[0.04em] text-[#5f5f5c]">Shop</li>
            {shopLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} onClick={() => setOpen(false)} className="block py-3 pl-4">
                  {l.label}
                </Link>
              </li>
            ))}
            {[...links, { href: "#contact", label: "Contact" }].map((l) => (
              <li key={l.href}>
                <Link href={l.href} onClick={() => setOpen(false)} className="block py-3">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          {/* The three RAW worlds, since the RAW World button is hidden on phones */}
          <ul className="mt-2 grid border-t border-[#e3e3df] pt-2 text-[17px]">
            <li className="pt-3 text-[13px] font-semibold uppercase tracking-[0.04em] text-[#5f5f5c]">RAW World</li>
            {sites.map((site) => (
              <li key={site.id}>
                <a href={site.url} aria-current={site.id === "raw-designs" ? "page" : undefined} className="block py-3 pl-4">
                  {site.name}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-3 flex gap-4 text-[15px]">
            {locales.map((l) => (
              <button key={l} type="button" onClick={() => setLocale(l)} className={l === locale ? "font-bold underline underline-offset-4" : ""}>
                {l.toUpperCase()}
              </button>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
