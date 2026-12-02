"use client";

import { useEffect, useRef } from "react";

// The v8 mouse pointer: a small dot (about 4 mm, 15px) with a soft grey glow behind it. The dot is white with
// mix-blend-mode: difference, so it reads black on the light page and flips the colours of whatever it passes
// over (photos, buttons, text). Mouse only: touch screens keep their normal behaviour and the system cursor
// stays wherever the media query in v8.css doesn't hide it.
export function V8Cursor() {
  const dot = useRef<HTMLSpanElement>(null);
  const glow = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    let frame = 0;
    const show = (on: boolean) => {
      for (const el of [dot.current, glow.current]) if (el) el.style.opacity = on ? "1" : "0";
    };
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const { clientX: x, clientY: y } = e;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        for (const el of [dot.current, glow.current]) if (el) el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
        show(true);
      });
    };
    const leave = () => show(false);
    window.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", leave);
    };
  }, []);

  return (
    <>
      <span ref={glow} aria-hidden className="v8-cursor-glow" />
      <span ref={dot} aria-hidden className="v8-cursor-dot" />
    </>
  );
}
