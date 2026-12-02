"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";

export type DeckCard = {
  key: string;
  href: string;
  title: string;
  text: string;
  price: string;
  cta: string;
  className: string;
  art: ReactNode;
};

const CARD = 620;
const SPINE = 76;
const GAP = 12;

// Not [data-reveal]: this markup swaps after mount, and Reveal only watches what exists on mount.
// "Cards that fold into spines": a pinned stage where each step slides the next card in from the right
// and squeezes the earlier ones into spines at the left. Phones, reduced motion and no-script get a plain stack.
export function SpineDeck({ heading, cards, footer }: { heading: string; cards: DeckCard[]; footer: ReactNode }) {
  const wrap = useRef<HTMLDivElement>(null);
  const [pinned, setPinned] = useState(false);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const wide = window.matchMedia("(min-width: 1024px)");
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setPinned(wide.matches && !still.matches);
    update();
    wide.addEventListener("change", update);
    still.addEventListener("change", update);
    return () => {
      wide.removeEventListener("change", update);
      still.removeEventListener("change", update);
    };
  }, []);

  useEffect(() => {
    if (!pinned) return;
    const onScroll = () => {
      const el = wrap.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const travel = el.offsetHeight - window.innerHeight;
      const p = Math.min(1, Math.max(0, -rect.top / travel));
      setActive(Math.round(p * (cards.length - 1)));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pinned, cards.length]);

  const goTo = (i: number) => {
    const el = wrap.current;
    if (!el) return;
    const travel = el.offsetHeight - window.innerHeight;
    const top = el.getBoundingClientRect().top + window.scrollY + (travel * i) / (cards.length - 1);
    window.scrollTo({ top, behavior: "smooth" });
  };

  const card = (c: DeckCard, extra = "") => (
    <div className={`flex h-full w-full flex-col p-6 md:p-8 ${c.className} ${extra}`}>
      <div className="flex min-h-0 flex-1 gap-4">
        <div className="min-w-0 flex-1">
          <h3 className="wordmark text-[24px] leading-[1.1] md:text-[30px]">{c.title}</h3>
          <p className="mt-3 max-w-[30ch] text-[16px] leading-snug">{c.text}</p>
        </div>
        <div className="flex w-[38%] shrink-0 items-center">{c.art}</div>
      </div>
      <div className="mt-4 flex items-baseline justify-between text-[16px]">
        <span className="font-semibold tabular-nums">{c.price}</span>
        <Link href={c.href} className="font-semibold underline underline-offset-4 hover:no-underline">
          {c.cta}
        </Link>
      </div>
    </div>
  );

  if (!pinned) {
    return (
      <section id="objects" className="bg-coal px-4 py-20 text-cream md:px-6">
        <h2 className="wordmark text-[10vw] md:text-[clamp(3rem,4.2vw,4rem)]">
          {heading}
        </h2>
        <div className="mt-8 grid gap-3 md:grid-cols-2">
          {cards.map((c) => (
            <div key={c.key} className="min-h-[260px]">
              {card(c)}
            </div>
          ))}
        </div>
        <div className="mt-12 text-[17px]">{footer}</div>
      </section>
    );
  }

  return (
    <section id="objects" ref={wrap} className="relative h-[240svh] bg-coal text-cream">
      <div className="sticky top-[64px] flex h-[calc(100svh-64px)] flex-col overflow-hidden px-8 pt-[min(120px,10svh)]">
        <h2 className="wordmark text-[clamp(3rem,4.2vw,4rem)]">{heading}</h2>
        <div className="relative mt-8 h-[360px] overflow-hidden">
          {cards.map((c, i) => {
            const left = i <= active ? i * SPINE : active * SPINE + CARD + GAP + (i - active - 1) * (CARD + GAP);
            const width = i < active ? SPINE - 4 : CARD;
            return (
              <div
                key={c.key}
                className="absolute top-0 h-full overflow-hidden transition-[left,width] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
                style={{ left, width }}
              >
                <div className="h-full" style={{ width: CARD }}>
                  {card(c)}
                </div>
                {i < active && (
                  <button
                    type="button"
                    onClick={() => goTo(i)}
                    className="absolute inset-0 cursor-pointer"
                    aria-label={`Show ${c.title}`}
                  />
                )}
              </div>
            );
          })}
        </div>
        <div className="mt-12 text-[17px]">{footer}</div>
      </div>
    </section>
  );
}
