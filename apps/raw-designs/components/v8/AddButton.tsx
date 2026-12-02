"use client";

import { useState } from "react";
import { useCart } from "@/context/CartContext";

// The small black square with a plus on the STANQ product cards. Turns neon with a tick once added.
export function AddButton({ slug, name }: { slug: string; name: string }) {
  const { add } = useCart();
  const [added, setAdded] = useState(false);
  return (
    <button
      type="button"
      onClick={() => {
        add(slug);
        setAdded(true);
      }}
      aria-label={added ? `${name} is in your bag. Add another` : `Add ${name} to your bag`}
      className={`grid h-11 w-11 shrink-0 place-items-center transition-colors ${added ? "bg-[#39ff14] text-black" : "bg-[#111] text-white hover:bg-[#39ff14] hover:text-black"}`}
    >
      <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden>
        {added ? (
          <path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" strokeWidth="2.4" />
        ) : (
          <path d="M12 5v14M5 12h14" fill="none" stroke="currentColor" strokeWidth="2.4" />
        )}
      </svg>
    </button>
  );
}
