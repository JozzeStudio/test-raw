"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { LOCALE_COOKIE, localeNames, locales, type Locale } from "@/content/i18n";

// Monoline globe, drawn to match Waterlijn's round strokes.
function GlobeMark() {
  return (
    <svg viewBox="0 0 24 24" className="size-5" aria-hidden>
      <g fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
        <circle cx="12" cy="12" r="9" />
        <ellipse cx="12" cy="12" rx="4" ry="9" />
        <path d="M3.5 9h17M3.5 15h17" />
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
        className="flex items-center gap-1.5 text-muted hover:text-fg"
      >
        <GlobeMark />
        <span className="text-xs uppercase tracking-[0.2em]">{locale}</span>
      </button>
      {open && (
        <ul role="listbox" aria-label={label} className="absolute right-0 top-full z-50 mt-3 w-44 rounded-xl bg-surface p-1.5 shadow-xl">
          {locales.map((l) => (
            <li key={l}>
              <button
                type="button"
                role="option"
                aria-selected={l === locale}
                onClick={() => choose(l)}
                className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm ${l === locale ? "text-accent" : "hover:bg-bg"}`}
              >
                {localeNames[l]}
                <span className="text-[10px] uppercase tracking-[0.2em] text-muted">{l}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
