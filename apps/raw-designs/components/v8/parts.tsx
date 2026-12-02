import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { ProductPhoto } from "./ProductPhoto";

// The pieces every v8 page is built from, taken from the home opener (after the STANQ reference):
// small spaced captions with a short rule, a black button beside an underlined link, condensed black
// headlines, the studio backdrop (dark wall, light floor) and the layer shift of the misprints.

export function Caption({ lines, className = "" }: { lines: string[]; className?: string }) {
  return (
    <p className={`v8-caption ${className}`}>
      {lines.map((l) => (
        <span key={l} className="block">
          {l}
        </span>
      ))}
      <span aria-hidden className="mt-3 block h-px w-9 bg-current" />
    </p>
  );
}

const action = "v8-ui inline-flex h-12 items-center text-[14px] font-bold uppercase tracking-[0.04em]";

export function ButtonLink({ href, children, light = false }: { href: string; children: ReactNode; light?: boolean }) {
  return (
    <Link
      href={href}
      className={`${action} px-6 transition-colors hover:bg-[#39ff14] hover:text-black ${light ? "bg-[#f4f4f2] text-[#111]" : "bg-[#111] text-[#f4f4f2]"}`}
    >
      {children}
    </Link>
  );
}

export function TextLink({ href, children, className = "text-[#111]" }: { href: string; children: ReactNode; className?: string }) {
  return (
    <Link href={href} className={`${action} underline decoration-1 underline-offset-[6px] hover:decoration-2 ${className}`}>
      {children}
    </Link>
  );
}

export function Arrow({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      <path d="M7 17L17 7M9 7h8v8" fill="none" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}

// A product photo with the same layer shift: the picture above the seam slides sideways.
export function ShiftedPhoto({ file, alt, shift = "4%", at = 50, sizes, priority, className = "" }: { file: string; alt: string; shift?: string; at?: number; sizes?: string; priority?: boolean; className?: string }) {
  return (
    <div className={`v8-shift absolute inset-0 overflow-hidden ${className}`} style={{ "--at": `${at}%`, "--shift": shift } as CSSProperties}>
      <ProductPhoto file={file} alt={alt} sizes={sizes} priority={priority} className="v8-shift__base" />
      <ProductPhoto file={file} alt="" sizes={sizes} priority={priority} className="v8-shift__top scale-[1.1]" />
      <span aria-hidden className="absolute inset-x-0 top-[var(--at)] h-[3px] bg-[#39ff14]" />
    </div>
  );
}

type OpenerProps = {
  caption: string[];
  corner?: string[];
  title: ReactNode;
  lead?: string;
  actions: { href: string; label: string }[];
  // The picture: a cut-out or drawing on the studio backdrop, or a full-bleed photo (full).
  visual: ReactNode;
  full?: boolean;
  // The photo is dark at the bottom too: the button, link and corner caption turn light.
  dark?: boolean;
};

// The first screen of every v8 page: the visual on the studio backdrop, caption top-left, the title on the
// wall, a black button and an underlined link on the floor, a caption bottom-right.
export function PageOpener({ caption, corner, title, lead, actions, visual, full = false, dark = false }: OpenerProps) {
  const [primary, secondary] = actions;
  return (
    <section className="v8-studio relative h-[calc(100svh-101px)] min-h-[640px] overflow-hidden text-[#f4f4f2]">
      <div className={full ? "absolute inset-0" : "absolute inset-x-0 bottom-[21%] top-[44%] md:inset-y-0 md:left-[42%] md:right-0"}>{visual}</div>
      {/* Over a full photo, darken the wall behind the title so it stays readable */}
      {full && <div aria-hidden className="absolute inset-0 z-20 bg-[linear-gradient(180deg,rgb(20_20_20/0.55),transparent_70%)] [mask-image:linear-gradient(180deg,#000_55%,transparent_80%)] md:bg-[linear-gradient(90deg,rgb(20_20_20/0.8),rgb(20_20_20/0.35)_45%,transparent_65%)]" />}

      <Caption lines={caption} className="absolute left-4 top-[22px] z-30 md:left-12 md:top-[43px]" />

      <div className="absolute inset-x-4 top-[17%] z-30 md:inset-x-auto md:left-12 md:top-[24%] md:max-w-[min(54vw,820px)]">
        <h1 className="v8-display v8-layered text-[clamp(34px,10vw,48px)] md:text-[clamp(44px,4.9vw,88px)]">{title}</h1>
        {lead && <p className="mt-5 max-w-[42ch] text-[16px] leading-snug text-[#e4e4e1] md:text-[18px]">{lead}</p>}
      </div>

      <div className="absolute inset-x-4 bottom-[22px] z-30 flex flex-col items-start gap-4 md:inset-x-12 md:bottom-[28px] md:flex-row md:items-end md:justify-between">
        <div className="flex flex-wrap items-center gap-x-8 gap-y-3">
          {primary && (
            <ButtonLink href={primary.href} light={dark}>
              {primary.label}
            </ButtonLink>
          )}
          {secondary && (
            <TextLink href={secondary.href} className={dark ? "text-[#f4f4f2]" : "text-[#111]"}>
              {secondary.label}
            </TextLink>
          )}
        </div>
        {corner && <Caption lines={corner} className={`hidden md:block ${dark ? "text-[#f4f4f2]" : "text-[#111]"}`} />}
      </div>
    </section>
  );
}

// A black band of equal cells split by thin lines, like the STANQ category strip.
export function Band({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <section className={`bg-[#0b0b0b] text-[#f4f4f2] ${className}`}>{children}</section>;
}

// A heading row: big condensed title left, a short grey line in the middle, an optional link right.
export function SectionHead({ title, note, link, id }: { title: ReactNode; note?: string; link?: { href: string; label: string }; id?: string }) {
  return (
    <div className="mb-10 grid gap-5 md:mb-14 md:grid-cols-12 md:items-end">
      <h2 id={id} className="v8-display text-[clamp(30px,8.4vw,40px)] md:col-span-6 md:text-[clamp(36px,3.6vw,64px)]">
        {title}
      </h2>
      {note && <p className="max-w-[40ch] text-[16px] leading-relaxed text-[#5f5f5c] md:col-span-4">{note}</p>}
      {link && (
        <Link href={link.href} className="inline-flex items-center gap-3 text-[16px] hover:underline md:col-span-2 md:justify-self-end">
          {link.label}
          <Arrow className="h-5 w-5" />
        </Link>
      )}
    </div>
  );
}
