"use client";

import { useState } from "react";
import { useCart } from "@/context/CartContext";

// The colours can be overridden where the button sits on a dark field (the v7 preview).
export function AddToCart({ slug, className = "bg-coal text-cream hover:bg-red hover:text-coal" }: { slug: string; className?: string }) {
  const { add } = useCart();
  const [added, setAdded] = useState(false);

  return (
    <button
      type="button"
      onClick={() => {
        add(slug);
        setAdded(true);
      }}
      className={`w-full px-6 py-4 text-lg font-semibold transition-colors ${className}`}
    >
      {added ? "In the bag. Another?" : "Add to bag"}
    </button>
  );
}
