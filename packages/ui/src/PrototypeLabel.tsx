// "Prototype website NOT OFFICIAL": a small red label pinned to the left edge of every page while the sites are
// still prototypes. It reads bottom to top, ignores the pointer and never covers content you can click.
// The red is a status colour, not a brand colour, so it is the same on all three sites.
// Remove <PrototypeLabel /> from each app's app/layout.tsx when the sites go live.
export function PrototypeLabel() {
  return (
    <p
      aria-label="Prototype website, not official"
      className="pointer-events-none fixed left-1.5 top-1/2 z-[60] m-0 -translate-y-1/2 rotate-180 select-none rounded-[2px] bg-white/85 px-[3px] py-2 font-sans text-[10px] leading-none font-semibold uppercase tracking-[0.18em] text-[#e10600] underline decoration-[#e10600] decoration-1 underline-offset-[3px] [writing-mode:vertical-rl] print:hidden md:left-2.5 md:text-[11px]"
    >
      Prototype website <strong className="ms-[0.6em] font-extrabold">Not official</strong>
    </p>
  );
}
