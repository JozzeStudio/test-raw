"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { useReducedMotion } from "./useReducedMotion";

// The idea is human, the machine makes it real. A hand reaches down from the top, the RAW Idea print arm
// reaches up from the bottom; as you scroll they close in, and just before they touch the logo takes the
// centre. Geometry lives in CSS (calc on a few variables); the script only sets the variables from the
// scroll position. Without script you see the opening state; with reduced motion, the finished one.

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const range = (p: number, from: number, to: number) => clamp((p - from) / (to - from));
const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);

// Measured on the cut-out images: where the fingertip and the nozzle sit, as fractions of each image.
const HAND = { w: 707, h: 1400, tipX: 0.642 };
const ROBOT = { w: 1336, h: 1800, tipX: 0.275 };

// mx: where the hands meet across the width (right of centre on desktop, beside the opening line).
function vars(p: number, mx = 0.62): Record<string, string | number> {
  const close = easeOut(range(p, 0, 0.7));
  const toCentre = easeOut(range(p, 0.7, 0.95));
  return {
    "--mx": mx,
    // the logo grows out of the meeting point and travels to the centre of the screen
    "--lx": (mx + (0.5 - mx) * toCentre).toFixed(4),
    // fraction of the stage height between each tip and the meeting point; on a phone the arms start further
    // out so the hand stays clear of the opening line
    "--gap": ((mx === 0.5 ? 0.46 : 0.3) - close * ((mx === 0.5 ? 0.46 : 0.3) - 0.02)).toFixed(4),
    "--head-o": (1 - range(p, 0.42, 0.62)).toFixed(3),
    "--spark-s": (range(p, 0.6, 0.74) * 1.8).toFixed(3),
    "--spark-o": (range(p, 0.6, 0.7) * (1 - range(p, 0.78, 0.9))).toFixed(3),
    "--logo-o": range(p, 0.7, 0.86).toFixed(3),
    "--logo-s": (0.55 + easeOut(range(p, 0.7, 0.92)) * 0.45).toFixed(3),
    "--arms-o": (1 - range(p, 0.74, 0.9) * 0.82).toFixed(3),
    "--tag-o": range(p, 0.86, 0.98).toFixed(3),
  };
}

export function V8Hero() {
  const wrap = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const still = useReducedMotion();
  const [reached, setReached] = useState(false);
  const done = still || reached;

  useEffect(() => {
    const apply = (p: number) => {
      const el = stage.current;
      if (!el) return;
      const mx = window.innerWidth >= 768 ? 0.62 : 0.5;
      for (const [k, v] of Object.entries(vars(p, mx))) el.style.setProperty(k, String(v));
    };
    if (still) {
      apply(1);
      return;
    }
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const el = wrap.current;
        if (!el) return;
        const travel = el.offsetHeight - window.innerHeight;
        const p = clamp(-el.getBoundingClientRect().top / Math.max(1, travel));
        apply(p);
        setReached(p > 0.9);
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [still]);

  const S = "var(--S)";
  return (
    <section ref={wrap} className={still ? "relative" : "relative h-[300svh]"} aria-label="RAW Designs">
      <div
        ref={stage}
        className="sticky top-[76px] h-[calc(100svh-76px)] overflow-hidden"
        style={{ "--S": "calc(100svh - 76px)", ...vars(0) } as CSSProperties}
      >
        {/* The hand, from the top: the idea */}
        <Image
          src="/media/v8/hand.webp"
          alt="A human hand reaching down, from Michelangelo's Creation of Adam"
          width={HAND.w}
          height={HAND.h}
          priority
          className="v8-hero__hand left-[calc(var(--mx)*100%)] w-auto max-w-none"
          style={{
            height: `calc(${S} * 0.62)`,
            top: `calc(${S} * (0.52 - var(--gap) - 0.62))`,
            transform: `translateX(-${HAND.tipX * 100}%)`,
            opacity: "var(--arms-o)",
          }}
        />
        {/* The machine, from the bottom: RAW Idea's print arm */}
        <Image
          src="/media/v8/robot-arm.webp"
          alt="RAW Idea's robotic print arm reaching up, nozzle first"
          width={ROBOT.w}
          height={ROBOT.h}
          priority
          className="v8-hero__robot left-[calc(var(--mx)*100%)] w-auto max-w-none"
          style={{
            height: `calc(${S} * 0.72)`,
            top: `calc(${S} * (0.52 + var(--gap)))`,
            transform: `translateX(-${ROBOT.tipX * 100}%)`,
            opacity: "var(--arms-o)",
          }}
        />
        {/* The spark where they almost touch */}
        <span
          aria-hidden
          className="v8-hero__spark left-[calc(var(--mx)*100%)]"
          style={{ top: `calc(${S} * 0.52)`, transform: "scale(var(--spark-s))", opacity: "var(--spark-o)" }}
        />
        {/* The logo takes the centre */}
        <div
          className="v8-hero__logo left-[calc(var(--lx)*100%)] w-[min(72vw,780px)]"
          style={{ top: `calc(${S} * 0.5)`, transform: "translate(-50%, -50%) scale(var(--logo-s))", opacity: "var(--logo-o)" }}
        >
          <Image src="/media/v8/raw-designs-logo.webp" alt="" width={1977} height={637} className="h-auto w-full" />
        </div>

        {/* Opening line, left */}
        <div
          className="absolute left-4 right-4 top-6 z-10 md:left-8 md:right-auto md:top-1/2 md:max-w-[34vw] md:-translate-y-1/2"
          style={{ opacity: "var(--head-o)" }}
        >
          <h1 className="v8-display text-[15vw] md:text-[clamp(56px,6.6vw,112px)]">
            Machines don&apos;t have ideas.
          </h1>
          <p className="mt-5 max-w-[34ch] text-[17px] leading-snug text-[#5f5f5c] md:text-[19px]">
            We do. RAW Designs draws furniture and objects by hand, then RAW Idea&apos;s machines print them, layer by
            layer.
          </p>
        </div>

        {/* After the logo: one line and the way in */}
        <div
          className="absolute inset-x-4 bottom-[7%] z-10 flex flex-col items-center gap-5 text-center"
          style={{ opacity: "var(--tag-o)", pointerEvents: done ? "auto" : "none" }}
        >
          <p className="text-[18px] font-medium md:text-[20px]">Designed by people. Printed by machines. Never boxed.</p>
          <Link
            href="/shop"
            tabIndex={done ? 0 : -1}
            className="inline-flex h-12 items-center gap-2 rounded-[6px] bg-[#39ff14] px-6 text-[16px] font-semibold text-black transition-transform hover:-translate-y-0.5"
          >
            Shop the collection
            <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden>
              <path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2.2" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
