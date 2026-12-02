"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";

/*
  The header's "Get your quotation" waits until the visitor has scrolled past the hero,
  where "Start your own" already does that job. On pages without a hero it shows straight away.
*/
export function HeaderQuote({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [pastHero, setPastHero] = useState(false);
  const shown = pathname !== "/" || pastHero;

  useEffect(() => {
    const hero = document.getElementById("hero");
    if (!hero) return;
    const observer = new IntersectionObserver(([entry]) => setPastHero(!entry.isIntersecting), {
      rootMargin: "-120px 0px 0px 0px",
    });
    observer.observe(hero);
    return () => observer.disconnect();
  }, [pathname]);

  return (
    <div
      inert={!shown}
      className={`ml-auto transition-[opacity,translate] duration-300 lg:ml-0 ${
        shown ? "opacity-100" : "pointer-events-none -translate-y-2 opacity-0"
      }`}
    >
      {children}
    </div>
  );
}
