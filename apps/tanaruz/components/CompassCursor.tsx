"use client";

import { useEffect, useRef } from "react";

/*
  The pointer is a small compass, and its needle always points at "Rent a boat".
  - North is the visible "Rent a boat" link (the header button first). Point the mouse anywhere and
    the orange tip shows the way to it.
  - The needle sits on a spring: shake the mouse or stop dead and it swings past, wobbles and settles,
    like a real compass needle. Tune STIFFNESS, DAMPING and KICK below.
  - Mouse and trackpad only: touch screens keep their normal behaviour. With reduced motion the needle
    points straight at the target, no wobble.
  - Over a form field the normal text cursor comes back; while a dialog is open the compass hides
    and the normal cursor is used (dialogs sit above everything else).
*/
const STIFFNESS = 120; // pull back toward the target (1/s²)
const DAMPING = 4.5; // how fast the wobble dies out (1/s); lower wobbles longer
const KICK = 0.007; // how much a jolt of the mouse swings the needle
const MAX_SPIN = 12; // rad/s, so a wild shake never spins it round and round

const TARGET = 'a[href="/rent"]';

// Shortest signed difference between two angles, in radians.
const wrap = (a: number) => Math.atan2(Math.sin(a), Math.cos(a));

export function CompassCursor() {
  const compass = useRef<HTMLDivElement>(null);
  const needle = useRef<SVGGElement>(null);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const root = document.documentElement;
    root.classList.add("tz-compass");

    const el = compass.current!;
    const pointer = { x: -100, y: -100, seen: false };
    let angle = 0; // needle angle in radians, 0 = up, clockwise
    let spin = 0; // angular velocity, rad/s
    let prev: { x: number; y: number; vx: number; vy: number; t: number } | null = null;
    let frame = 0;

    // The visible "Rent a boat" link nearest the top of the screen (the header button on desktop).
    const target = () => {
      for (const link of document.querySelectorAll<HTMLElement>(TARGET)) {
        const r = link.getBoundingClientRect();
        if (r.width && r.height && r.bottom > 0 && r.top < innerHeight) return r;
      }
      return null;
    };

    const bearing = () => {
      const r = target();
      if (!r) return null;
      const dx = r.left + r.width / 2 - pointer.x;
      const dy = r.top + r.height / 2 - pointer.y;
      if (Math.hypot(dx, dy) < 6) return null; // on the button itself: hold still
      return Math.atan2(dx, -dy);
    };

    const render = () => {
      if (needle.current) needle.current.style.transform = `rotate(${angle}rad)`;
    };

    const step = (now: number) => {
      const dt = prev ? Math.min((now - prev.t) / 1000, 0.05) : 1 / 60;
      const goal = bearing();

      if (reduce) {
        if (goal !== null) angle = goal;
        render();
        frame = 0;
        return;
      }

      // The pointer's acceleration this frame: a jolt throws the needle the other way (its inertia).
      const vx = prev ? (pointer.x - prev.x) / dt : 0;
      const vy = prev ? (pointer.y - prev.y) / dt : 0;
      if (prev) {
        const ax = (vx - prev.vx) / dt;
        const ay = (vy - prev.vy) / dt;
        const nx = Math.sin(angle);
        const ny = -Math.cos(angle);
        spin -= (nx * ay - ny * ax) * KICK * dt;
      }
      prev = { x: pointer.x, y: pointer.y, vx, vy, t: now };

      // The spring back to the target, with damping.
      const off = goal === null ? 0 : wrap(goal - angle);
      spin += (STIFFNESS * off - DAMPING * spin) * dt;
      spin = Math.max(-MAX_SPIN, Math.min(MAX_SPIN, spin));
      angle += spin * dt;
      render();

      const settled = Math.abs(spin) < 0.01 && Math.abs(off) < 0.002 && Math.hypot(vx, vy) < 1;
      frame = settled ? 0 : requestAnimationFrame(step);
    };

    const wake = () => {
      if (!frame) {
        prev = prev && { ...prev, t: performance.now() - 16 };
        frame = requestAnimationFrame(step);
      }
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" && e.pointerType !== "pen") return;
      el.style.opacity = document.querySelector("dialog[open]") ? "0" : "1";
      el.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      if (!pointer.seen) {
        // First sight of the mouse: point straight at the target, no swing in from nowhere.
        pointer.seen = true;
        angle = bearing() ?? 0;
        render();
        prev = null;
      }
      wake();
    };

    const onLeave = () => {
      el.style.opacity = "0";
      pointer.seen = false;
    };
    const onOver = (e: PointerEvent) => {
      const over = e.target as Element;
      el.dataset.over = over.closest("a, button, summary, [role=button]") ? "link" : "";
      el.dataset.hidden = over.closest("input, textarea, select") ? "1" : "";
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerover", onOver, { passive: true });
    // The target moves on the page when scrolling (on pages where it isn't in the sticky header).
    window.addEventListener("scroll", wake, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    return () => {
      root.classList.remove("tz-compass");
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerover", onOver);
      window.removeEventListener("scroll", wake);
      document.removeEventListener("pointerleave", onLeave);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div
      ref={compass}
      aria-hidden
      style={{ opacity: 0 }}
      className="compass pointer-events-none fixed top-0 left-0 z-[61] -mt-4 -ml-4 size-8 transition-opacity duration-150"
    >
      <svg viewBox="0 0 32 32" className="size-full transition-transform duration-200">
        {/* the bezel, with its four points */}
        <circle cx="16" cy="16" r="10" fill="rgba(15,29,36,0.82)" stroke="#f3f4f1" strokeWidth="1.4" />
        <g stroke="#f3f4f1" strokeWidth="1.4" strokeLinecap="round">
          <path d="M16 3.5v3M16 25.5v3M3.5 16h3M25.5 16h3" />
        </g>
        {/* the needle: the orange tip points at "Rent a boat" */}
        <g ref={needle} className="compass-needle">
          <path d="M16 8.5l2.4 7.5h-4.8z" fill="#e9893a" />
          <path d="M16 23.5l2.4-7.5h-4.8z" fill="#f3f4f1" />
          <circle cx="16" cy="16" r="1.3" fill="#0f1d24" />
        </g>
      </svg>
    </div>
  );
}
