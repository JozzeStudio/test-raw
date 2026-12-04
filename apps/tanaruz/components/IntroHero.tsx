"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { ButtonLink } from "./ButtonLink";
import { WaterCamera, calmWater, type WaterState } from "./WaterCamera";
import { wordmarkLetters } from "./Wordmark";
import type { Dictionary } from "@/content/i18n";

/*
  The opening, on the over-under photo (half boat, half water):
  1. The Tanaruz mark swipes in, right to left: each of its three strips starts at its own tip and
     runs along its own direction, one after the other.                    0.2 – 1.7 s
  2. The mark holds, then disappears, and TANARUZ comes in where it was.    3.6 s
  3. The first page arrives under the water.                                4.6 s
  The strips are cut from public/media/logo/tanaruz logo.png into media/logo/strips/ (white on
  transparent, drawn as masks in the text colour).
  The photo (hero-rivier.webp) is our hull, cut from hf_20261201_….png (trailer hidden under the water,
  re-angled as if seen from low at the waterline), set into hero-overunder.jpg. The
  haze, water and light spots around it still come from that stand-in (another brand's shot from the
  inspiration board): replace with our own over-under photo of the RIVIER before going live.
*/
const ease = [0.22, 1, 0.36, 1] as const;
const swipe = [0.65, 0, 0.25, 1] as const; // quick through the middle, soft at both ends
const heroPhoto = "/media/images/hero-rivier.webp"; // our hull (hero boat.PNG) set into the over-under scene
const LEVEL = 1.06; // the camera's own waterline sits below the frame: only the photo's water shows
const MARK_OUT = 3.6; // the logo holds a good moment once it's complete
const TITLE_IN = 3.8;
const PAGE_IN = 4.6;

// The mark's strips, in the order they swipe in, each from its right-hand tip to its left end.
const strips = [
  { src: "/media/logo/strips/1-top.png", delay: 0.2, duration: 0.95 },
  { src: "/media/logo/strips/2-middle.png", delay: 0.38, duration: 1.05 },
  { src: "/media/logo/strips/3-lower.png", delay: 0.56, duration: 1.15 },
];

// Where the camera is t seconds in: still, floating a little with the water.
function opening(s: WaterState, t: number) {
  s.level = LEVEL;
  s.zoom = 1;
  s.eye = 0;
  s.roll = 0.004 * Math.sin(t * 0.55) + 0.002 * Math.sin(t * 1.3);
  s.focusY = 0.856 + 0.003 * Math.sin(t * 0.8); // the waterline about three-quarters down the frame
  s.focusX = 0.5 + 0.004 * Math.sin(t * 0.3);
}

type IntroHeroProps = {
  t: Dictionary["hero"];
  line: string;
  cities: string[];
};

export function IntroHero({ t, line, cities }: IntroHeroProps) {
  const reduce = useReducedMotion() ?? false;
  // The opening waits for the photo, so the mark always swipes in over it.
  const [momentZero] = useState(() => {
    const s = calmWater(LEVEL);
    opening(s, 0);
    return s;
  });
  const state = useRef<WaterState>(momentZero);
  const [loaded, setLoaded] = useState(false);
  const started = loaded || reduce;
  const from = <T,>(value: T) => (reduce ? false : value);
  const play = <T,>(value: T) => (started ? value : undefined);

  useEffect(() => {
    if (reduce) {
      opening(state.current, 20);
      return;
    }
    if (!loaded) return;
    let frame = 0;
    const start = performance.now();
    const tick = (now: number) => {
      opening(state.current, (now - start) / 1000);
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [reduce, loaded]);

  return (
    <section className="relative h-[calc(100svh-4.25rem)] min-h-[600px] overflow-hidden bg-[linear-gradient(180deg,#eef0ec_0%,#dfe7e4_45%,#2f7f86_70%,#0d4a5c_100%)] text-ink">
      {/* The photo (WaterCamera); the background roughly matches it while it loads */}
      <WaterCamera src={heroPhoto} state={state} still={reduce} poster={reduce} onReady={() => setLoaded(true)} />

      {/* 1–2. The mark swipes in strip by strip, holds and goes; TANARUZ comes in where it was */}
      <div className="absolute inset-x-0 top-[29%] grid place-items-center px-4">
        <motion.div
          aria-hidden
          className="relative col-start-1 row-start-1 aspect-[1200/388] w-[clamp(11rem,26vw,21rem)]"
          initial={reduce ? { opacity: 0 } : { opacity: 1, x: 0 }}
          animate={reduce ? { opacity: 0 } : play({ opacity: 0, x: -14 })}
          transition={{ duration: 0.5, delay: MARK_OUT, ease: "easeInOut" }}
        >
          {strips.map((strip) => {
            const shape = `url(${strip.src}) center / contain no-repeat`;
            return (
              <motion.span
                key={strip.src}
                className="absolute inset-0 bg-ink"
                style={{ mask: shape, WebkitMask: shape }}
                initial={from({ clipPath: "inset(0% 0% 0% 100%)", x: 24 })}
                animate={play({ clipPath: "inset(0% 0% 0% 0%)", x: 0 })}
                transition={{ duration: strip.duration, delay: strip.delay, ease: swipe }}
              />
            );
          })}
        </motion.div>
        <motion.h1
          className="col-start-1 row-start-1 font-display text-[clamp(2.25rem,7vw,5.5rem)] leading-none tracking-[0.12em]"
          initial={from({ opacity: 0, letterSpacing: "0.3em" })}
          animate={play({ opacity: 1, letterSpacing: "0.12em" })}
          transition={{ duration: 1.4, ease, delay: TITLE_IN }}
        >
          <span className="sr-only">Tanaruz</span>
          <span aria-hidden>{wordmarkLetters.join("")}</span>
        </motion.h1>
      </div>

      {/* 4. The first page, under the water */}
      <motion.div
        className="absolute inset-x-0 top-0 flex justify-between px-4 pt-6 text-[10px] uppercase leading-relaxed tracking-[0.35em] sm:px-8 sm:text-xs"
        initial={from({ opacity: 0 })}
        animate={play({ opacity: 1 })}
        transition={{ duration: 1, delay: PAGE_IN }}
      >
        <p>
          {cities.map((city) => (
            <span key={city} className="block">
              {city}
            </span>
          ))}
        </p>
        <p className="text-right">
          {t.classLabel}
          <span className="block">2026</span>
        </p>
      </motion.div>

      <motion.div
        className="absolute inset-x-0 bottom-0 px-4 pb-10 text-mist sm:px-8 sm:pb-14"
        initial={from({ opacity: 0, y: 28 })}
        animate={play({ opacity: 1, y: 0 })}
        transition={{ duration: 1, ease, delay: PAGE_IN }}
      >
        <div className="mx-auto flex max-w-7xl flex-col items-start gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-display text-2xl md:text-4xl">{line}</p>
            <p className="mt-3 max-w-md text-sm text-mist/80 md:text-base">{t.intro}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <ButtonLink href="/rent">{t.rent}</ButtonLink>
            <ButtonLink href="/classes/rivier" variant="secondary">
              {t.meet}
            </ButtonLink>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
