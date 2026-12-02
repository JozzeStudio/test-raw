"use client";

import Link from "next/link";
import { useCart } from "@/context/CartContext";

// Shopping bag drawn from the same flat shapes as the section symbols:
// a red body cut like the hexagon, a chunky cream handle, and the count on a mustard oval.
function BagMark({ count }: { count: number }) {
  return (
    <svg viewBox="0 0 52 44" className="h-[26px] w-[31px] overflow-visible" aria-hidden>
      {/* Handle */}
      <path d="M17 17 V12 a7 7 0 0 1 14 0 V17" fill="none" stroke="var(--raw-cream)" strokeWidth="3.2" strokeLinecap="round" />
      {/* Body: slightly flared with clipped bottom corners, cut like the hexagon symbol */}
      <polygon points="9,16 39,16 42,36 36,42 12,42 6,36" fill="var(--raw-red)" />
      {/* Count on a mustard oval at the top corner */}
      <ellipse cx="42" cy="15" rx="8.5" ry="6.5" fill="var(--raw-mustard)" className="origin-[42px_15px] transition-transform duration-300 group-hover:scale-110" />
      <text x="42" y="18.2" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="var(--raw-coal)" fontFamily="var(--font-mono)">
        {count}
      </text>
    </svg>
  );
}

export function CartLink() {
  const { count } = useCart();
  return (
    <Link
      href="/cart"
      aria-label={`Bag, ${count} ${count === 1 ? "item" : "items"}`}
      className="group block transition-transform duration-300 hover:-rotate-6"
    >
      <BagMark count={count} />
    </Link>
  );
}
