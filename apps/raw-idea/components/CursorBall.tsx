"use client";

import { useEffect, useRef } from "react";

/*
  The pointer as a small lime ball. The fill is see-through, so the letters under it stay readable;
  a lime rim and a fine dark edge keep it visible on grey, lime and black sections alike.
  - Mouse and trackpad only, and never under reduced motion: touch screens keep their own behaviour.
  - Text fields keep the text cursor, and the native cursor returns while the quote dialog is open
    (the dialog sits in the browser's top layer, above anything the page can draw).
*/
export function CursorBall() {
  const ballRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ball = ballRef.current;
    if (!fine || reduce || !ball) return;

    const root = document.documentElement;
    root.classList.add("has-cursor-ball");

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" && event.pointerType !== "pen") return;
      const dialogOpen = !!document.querySelector("dialog[open]");
      root.classList.toggle("cursor-ball-paused", dialogOpen);
      if (dialogOpen) return;
      ball.style.opacity = "1";
      ball.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0)`;
      const target = event.target as Element | null;
      ball.dataset.over = target?.closest("a, button, summary, label, [role='button']") ? "action" : "";
    };
    const onLeave = () => {
      ball.style.opacity = "0";
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    return () => {
      root.classList.remove("has-cursor-ball", "cursor-ball-paused");
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <div ref={ballRef} aria-hidden="true" className="cursor-ball pointer-events-none fixed top-0 left-0 z-[91] opacity-0">
      <span />
    </div>
  );
}
