"use client";

import { useEffect, useRef } from "react";
import { QuoteButton } from "./QuoteButton";

/*
  The way in on the hero: a lime circle with "Start your own project" running round it.
  - The arrow in the middle eases round to point at the pointer wherever it is on the hero.
  - When the pointer enters the circle, the arrow gives way to a black dot in the centre.
    Clicking opens the quotation form.
  - Touch screens and reduced motion keep a still arrow pointing down and right.
*/
export function HeroOrb() {
  const orbRef = useRef<HTMLSpanElement>(null);
  const arrowRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const hero = document.getElementById("hero");
    if (!fine || reduce || !hero) return;

    let frame = 0;
    let current = 45;
    let target = 45;

    // Each frame the arrow covers a share of the remaining turn, always the short way round.
    const tick = () => {
      const delta = ((target - current + 540) % 360) - 180;
      current += delta * 0.12;
      if (arrowRef.current) arrowRef.current.style.transform = `rotate(${current.toFixed(2)}deg)`;
      frame = Math.abs(delta) > 0.1 ? requestAnimationFrame(tick) : 0;
    };
    const onMove = (event: PointerEvent) => {
      const orb = orbRef.current;
      if (!orb) return;
      const box = orb.getBoundingClientRect();
      const angle = Math.atan2(event.clientY - (box.top + box.height / 2), event.clientX - (box.left + box.width / 2));
      target = (angle * 180) / Math.PI;
      if (!frame) frame = requestAnimationFrame(tick);
    };
    hero.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      hero.removeEventListener("pointermove", onMove);
    };
  }, []);

  return (
    <QuoteButton variant="orb" className="group relative mt-7 size-44 md:size-52">
      <span ref={orbRef} className="absolute inset-0" aria-hidden="true" />
      <span className="sr-only">Start your own project</span>

      {/* The label runs round the inside of the circle and turns slowly */}
      <svg viewBox="0 0 200 200" aria-hidden="true" className="spin-slow absolute inset-0 size-full">
        <defs>
          <path id="orb-ring" d="M100,100 m-76,0 a76,76 0 1,1 152,0 a76,76 0 1,1 -152,0" />
        </defs>
        <text className="fill-fg font-display text-[17px] uppercase">
          <textPath href="#orb-ring" startOffset="0" textLength={470} lengthAdjust="spacing">
            Start your own project ·{" "}
          </textPath>
        </text>
      </svg>

      {/* The arrow follows the pointer; on hover it gives way to a dot in the centre */}
      <span
        aria-hidden="true"
        className="relative grid size-16 place-items-center transition-[opacity,scale] duration-300 group-hover:scale-50 group-hover:opacity-0"
      >
        <span ref={arrowRef} className="block text-[3rem] leading-none [transform:rotate(45deg)]">
          →
        </span>
      </span>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 size-5 -translate-x-1/2 -translate-y-1/2 scale-0 rounded-full bg-fg transition-[scale] duration-300 group-hover:scale-100"
      />
    </QuoteButton>
  );
}
