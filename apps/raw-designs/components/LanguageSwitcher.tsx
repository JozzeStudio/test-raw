"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { LOCALE_COOKIE, localeNames, locales, type Locale } from "@/content/i18n";

// Globe in the same flat, funky style as the section symbols: a mustard circle with coal meridians.
function GlobeMark() {
  return (
    <svg viewBox="0 0 32 32" className="h-[26px] w-[26px]" aria-hidden>
      <circle cx="16" cy="16" r="13" fill="var(--raw-mustard)" />
      <g fill="none" stroke="var(--raw-coal)" strokeWidth="2.2" strokeLinecap="round">
        <ellipse cx="16" cy="16" rx="5.5" ry="13" />
        <path d="M4 12 H28 M4 20 H28" />
      </g>
    </svg>
  );
}

function saveLocale(next: Locale) {
  document.cookie = `${LOCALE_COOKIE}=${next}; path=/; max-age=31536000; samesite=lax`;
}

// Picks the language and reloads the server-rendered page in it. The choice is kept for a year.
export function LanguageSwitcher({ locale, label }: { locale: Locale; label: string }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const close = (e: MouseEvent) => !ref.current?.contains(e.target as Node) && setOpen(false);
    document.addEventListener("click", close);
    return () => document.removeEventListener("click", close);
  }, [open]);

  function choose(next: Locale) {
    saveLocale(next);
    setOpen(false);
    router.refresh();
  }

  return (
    <div ref={ref} className="relative" onKeyDown={(e) => e.key === "Escape" && setOpen(false)}>
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`${label}: ${localeNames[locale]}`}
        onClick={() => setOpen((v) => !v)}
        className="flex items-center gap-1.5 transition-transform duration-300 hover:rotate-12"
      >
        <GlobeMark />
        <span className="wordmark text-[13px] uppercase text-cream/80">{locale}</span>
      </button>
      {open && (
        <ul role="listbox" aria-label={label} className="absolute right-0 top-full z-50 mt-3 w-44 bg-cream p-1.5 text-coal shadow-[0_12px_30px_-10px_rgba(0,0,0,0.6)]">
          {locales.map((l) => (
            <li key={l}>
              <button
                type="button"
                role="option"
                aria-selected={l === locale}
                onClick={() => choose(l)}
                className={`wordmark flex w-full items-center justify-between px-3 py-2 text-left text-lg ${l === locale ? "bg-mustard" : "hover:bg-coal/10"}`}
              >
                {localeNames[l]}
                <span className="font-mono text-[10px] uppercase">{l}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
