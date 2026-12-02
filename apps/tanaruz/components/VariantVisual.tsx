import Image from "next/image";
import { rivierRender } from "@/content/boats";
import type { Variant } from "@/content/boats";

// How a variant is shown until its own photographs exist (media/images/<boat>-<variant>.jpg):
// the RIVIER render in the variant's finish. Classic is navy, Sport white, Club stays under a tarp.
export function VariantVisual({
  finish,
  label,
  className = "",
  sizes = "(min-width: 768px) 33vw, 80vw",
}: {
  finish: Variant["finish"];
  label?: string;
  className?: string;
  sizes?: string;
}) {
  return (
    <div className={`relative overflow-hidden ${className}`}>
      <Image
        src={rivierRender}
        alt=""
        fill
        sizes={sizes}
        className={`object-cover ${
          finish === "white"
            ? "[filter:invert(1)_hue-rotate(180deg)_saturate(0.5)_brightness(1.05)]"
            : finish === "covered"
              ? "[filter:saturate(0.6)_brightness(0.92)]"
              : ""
        }`}
      />
      {finish === "covered" && <Tarp />}
      {label && (
        <span className="absolute top-4 left-4 rounded-full bg-ink/80 px-3 py-1 text-[11px] uppercase tracking-[0.25em] text-mist">
          {label}
        </span>
      )}
    </div>
  );
}

// A cover pulled over the hull and tied down, drawn in the render's own coordinates so it sits on the boat.
function Tarp() {
  return (
    <svg viewBox="0 0 1376 768" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 size-full" aria-hidden>
      <defs>
        <linearGradient id="tarp" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#5a5f57" />
          <stop offset="1" stopColor="#2c302b" />
        </linearGradient>
      </defs>
      {/* reflection of the cover */}
      <path d="M392 520 C 520 560, 860 560, 990 520 L 975 600 C 840 640, 520 640, 410 600 Z" fill="#2c302b" opacity="0.35" />
      <path
        d="M380 524 C 384 420, 430 318, 560 292 C 700 266, 860 280, 948 326 C 992 356, 1004 450, 998 528 C 900 548, 500 552, 380 524 Z"
        fill="url(#tarp)"
      />
      {/* folds */}
      <g fill="none" stroke="#1f221e" strokeOpacity="0.55" strokeWidth="4" strokeLinecap="round">
        <path d="M520 300 C 500 380, 470 450, 455 530" />
        <path d="M660 280 C 650 370, 640 450, 630 540" />
        <path d="M800 284 C 812 370, 820 450, 812 542" />
        <path d="M920 318 C 940 390, 950 460, 945 532" />
      </g>
      <g fill="none" stroke="#ffffff" strokeOpacity="0.12" strokeWidth="6" strokeLinecap="round">
        <path d="M585 296 C 570 380, 560 450, 548 534" />
        <path d="M735 278 C 735 370, 730 450, 724 542" />
      </g>
      {/* tie-downs */}
      <g stroke="#d9a65a" strokeWidth="3">
        <path d="M470 330 L 448 536" />
        <path d="M900 304 L 930 536" />
      </g>
    </svg>
  );
}
