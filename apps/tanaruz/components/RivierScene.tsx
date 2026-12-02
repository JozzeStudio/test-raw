"use client";

import Link from "next/link";
import { motion, transform, useMotionValueEvent, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { useRef } from "react";
import { WaterCamera, calmWater, type WaterState } from "./WaterCamera";
import { rivierRender, type Variant } from "@/content/boats";
import { VariantVisual } from "./VariantVisual";

type Card = { slug: string; name: string; finish: Variant["finish"]; tagline: string; summary: string };

type RivierSceneProps = {
  name: string; // RIVIER
  word: string; // "class", set in script under the name
  scroll: string;
  title: string;
  meet: string;
  unveil: string;
  href: string;
  cards: Card[];
};

/*
  The RIVIER class, told by scrolling:
  1. The name splashes across the whole screen, "class" in script beneath it, drops flying off.
  2. It shrinks to the top. The camera dips into the water (WaterCamera) until it sits one-third
     submerged, moves in on the hull and glances along it as you scroll.
  3. It stops, and the three variants appear: Classic (navy), Sport (white), Club (still under its cover).
  The camera films rivierRender; a sharper render or a real over-under photo will lift it a lot.
*/
export function RivierScene(props: RivierSceneProps) {
  const reduce = useReducedMotion();
  return reduce ? <StillScene {...props} /> : <ScrollScene {...props} />;
}

// Droplets around the name. Fixed so server and browser agree.
const drops = Array.from({ length: 34 }, (_, i) => {
  const angle = (i / 34) * Math.PI * 2 + (i % 3) * 0.21;
  const ring = 0.62 + ((i * 37) % 10) / 22;
  // Rounded so the server and the browser print the same numbers.
  return {
    x: Math.round(Math.cos(angle) * ring * 4600) / 100,
    y: Math.round(Math.sin(angle) * ring * 3000) / 100,
    size: 6 + ((i * 53) % 18),
  };
});

function ScrollScene({ name, word, scroll, title, meet, unveil, href, cards }: RivierSceneProps) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });
  // Every value is computed from progress in script. Plain ranges would let Framer hand opacity to the
  // browser's native scroll timeline, which measures the whole page instead of this section.

  // 1 → 2: the name goes small and to the top.
  const titleScale = useRange(p, [0, 0.2], [1, 0.3]);
  const titleY = useRange(p, [0, 0.2], ["0vh", "-34vh"]);
  const dropsOut = useRange(p, [0, 0.16], [1, 2.4]);
  const dropsOpacity = useRange(p, [0, 0.05, 0.16], [1, 1, 0]);
  const hintOpacity = useRange(p, [0, 0.06], [1, 0]);

  // 2: the camera goes into the water, one-third under, and glances along the boat.
  const camOpacity = useRange(p, [0.03, 0.16], [0, 1]);
  const water = useRef<WaterState>({ ...calmWater(1.1), zoom: 1 });
  useMotionValueEvent(p, "change", (v) => {
    const s = water.current;
    s.level = transform(v, [0.1, 0.38], [1.1, 0.667]);
    s.zoom = transform(v, [0.1, 0.42], [1, 1.5]);
    s.focusX = transform(v, [0.2, 0.66], [0.4, 0.58]);
    s.roll = transform(v, [0.1, 0.4, 0.66], [0, -0.018, 0.01]);
  });

  // 3: the variants.
  const cardsOpacity = useRange(p, [0.68, 0.78], [0, 1]);
  const cardsY = useRange(p, [0.68, 0.8], [60, 0]);

  return (
    <section ref={ref} className="relative h-[480vh] bg-[#e7e3e4]">
      <div className="sticky top-0 h-svh overflow-hidden bg-[linear-gradient(180deg,#efe9e6_0%,#e2e0e4_45%,#cdd3dc_100%)] text-[#1d2747]">
        {/* 1. The splash */}
        <motion.div
          style={{ scale: titleScale, y: titleY }}
          className="absolute inset-0 z-10 grid origin-center place-items-center"
        >
          <div className="relative text-center">
            {drops.map((d, i) => (
              <Drop key={i} d={d} out={dropsOut} opacity={dropsOpacity} />
            ))}
            <h2 className="font-display text-[clamp(3.5rem,19vw,18rem)] leading-[0.8] tracking-[0.04em]">{name}</h2>
            <p className="-mt-[0.35em] font-script text-[clamp(3rem,13vw,12rem)] leading-none text-[#3a5a8c]">{word}</p>
          </div>
        </motion.div>

        <motion.p
          style={{ opacity: hintOpacity }}
          className="absolute inset-x-0 bottom-8 z-10 text-center text-xs uppercase tracking-[0.35em] text-[#1d2747]/70"
        >
          {scroll}
        </motion.p>

        {/* 2. The camera in the water, glancing along the boat */}
        <motion.div style={{ opacity: camOpacity }} className="pointer-events-none absolute inset-0">
          <WaterCamera src={rivierRender} state={water} />
        </motion.div>
        {/* A veil of mist behind the variants, so they read over the water */}
        <motion.div style={{ opacity: cardsOpacity }} className="pointer-events-none absolute inset-0 bg-[#e7e3e4]/80 backdrop-blur-md" />

        {/* 3. The variants */}
        <motion.div
          style={{ opacity: cardsOpacity, y: cardsY }}
          className="absolute inset-x-0 top-[24vh] bottom-[4vh] z-10 flex flex-col justify-center"
        >
          <p className="px-4 text-center font-display text-xl sm:text-2xl md:text-3xl">{title}</p>
          <ul className="mx-auto mt-6 flex w-full max-w-7xl flex-1 snap-x gap-4 overflow-x-auto px-4 pb-2 sm:px-6 md:grid md:flex-none md:grid-cols-3 md:gap-6 md:overflow-visible">
            {cards.map((card) => (
              <li key={card.slug} className="w-[78vw] shrink-0 snap-center md:w-auto">
                <Link href={`${href}#${card.slug}`} className="group block">
                  <VariantVisual
                    finish={card.finish}
                    label={card.finish === "covered" ? unveil : undefined}
                    className="aspect-[4/3] rounded-3xl transition-transform duration-500 group-hover:scale-[1.02] md:aspect-[5/4] lg:aspect-[4/3]"
                  />
                  <h3 className="mt-4 font-display text-2xl md:text-3xl">{card.name}</h3>
                  <p className="mt-1 font-semibold">{card.tagline}</p>
                  <p className="mt-1 hidden text-sm text-[#1d2747]/75 lg:block">{card.summary}</p>
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-6 text-center">
            <Link
              href={href}
              className="inline-block rounded-full bg-[#1d2747] px-7 py-3 text-sm font-semibold text-mist hover:bg-[#2a3866]"
            >
              {meet}
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// Maps scroll progress through input → output ranges, in script (see ScrollScene).
function useRange<T>(p: MotionValue<number>, input: number[], output: T[]) {
  return useTransform(p, (v) => transform(v, input, output));
}

function Drop({
  d,
  out,
  opacity,
}: {
  d: { x: number; y: number; size: number };
  out: MotionValue<number>;
  opacity: MotionValue<number>;
}) {
  const x = useTransform(out, (o) => `${Math.round(d.x * o * 100) / 100}vw`);
  const y = useTransform(out, (o) => `${Math.round(d.y * o * 100) / 100}vh`);
  return (
    <motion.span
      aria-hidden
      style={{ x, y, opacity, width: d.size, height: d.size * 1.25 }}
      className="absolute top-1/2 left-1/2 rounded-[50%_50%_50%_50%/60%_60%_40%_40%] bg-[#3a5a8c]/70"
    />
  );
}

// Without motion: the name, the boat, the three variants, one after the other.
function StillScene({ name, word, title, meet, unveil, href, cards }: RivierSceneProps) {
  return (
    <section className="bg-[linear-gradient(180deg,#efe9e6_0%,#cdd3dc_100%)] py-24 text-center text-[#1d2747]">
      <h2 className="font-display text-[clamp(4rem,18vw,14rem)] leading-[0.8]">{name}</h2>
      <p className="-mt-4 font-script text-[clamp(3rem,10vw,8rem)] leading-none text-[#3a5a8c]">{word}</p>
      <p className="mt-12 px-4 font-display text-2xl">{title}</p>
      <ul className="mx-auto mt-10 grid max-w-7xl gap-6 px-4 text-left sm:px-6 md:grid-cols-3">
        {cards.map((card) => (
          <li key={card.slug}>
            <Link href={`${href}#${card.slug}`} className="block">
              <VariantVisual finish={card.finish} label={card.finish === "covered" ? unveil : undefined} className="aspect-[4/3] rounded-3xl" />
              <h3 className="mt-4 font-display text-3xl">{card.name}</h3>
              <p className="mt-1 font-semibold">{card.tagline}</p>
              <p className="mt-1 text-sm opacity-75">{card.summary}</p>
            </Link>
          </li>
        ))}
      </ul>
      <Link href={href} className="mt-10 inline-block rounded-full bg-[#1d2747] px-7 py-3 text-sm font-semibold text-mist">
        {meet}
      </Link>
    </section>
  );
}
