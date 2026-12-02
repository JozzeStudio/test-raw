"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";

type NavMenuProps = {
  label: string;
  items: { href: string; label: string }[];
};

// A menu item that drops down its children (Classes, Get aboard). Built on <details> so it opens
// without script; script closes it on an outside click, Escape, or a choice.
export function NavMenu({ label, items }: NavMenuProps) {
  const ref = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    const menu = ref.current;
    if (!menu) return;
    const close = () => menu.removeAttribute("open");
    const onPointer = (event: PointerEvent) => !menu.contains(event.target as Node) && close();
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && close();
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  return (
    <details ref={ref} className="group relative">
      <summary className="flex cursor-pointer list-none items-center gap-1.5 text-muted hover:text-fg group-open:text-fg [&::-webkit-details-marker]:hidden">
        {label}
        <svg aria-hidden viewBox="0 0 12 12" className="size-2.5 transition-transform group-open:rotate-180">
          <path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.8" />
        </svg>
      </summary>
      <ul className="absolute top-[calc(100%+14px)] left-1/2 z-50 min-w-48 -translate-x-1/2 rounded-xl bg-surface p-1.5 normal-case tracking-normal shadow-xl">
        {items.map((item) => (
          <li key={item.href}>
            <Link
              href={item.href}
              onClick={() => ref.current?.removeAttribute("open")}
              className="block rounded-lg px-3 py-2 text-sm text-fg hover:bg-bg"
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </details>
  );
}
