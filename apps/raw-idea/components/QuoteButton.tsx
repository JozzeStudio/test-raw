"use client";

import type { ReactNode } from "react";
import { useQuote } from "@/context/quote";

type QuoteButtonProps = {
  variant?: "primary" | "ink" | "paper" | "orb";
  className?: string;
  dot?: boolean;
  children?: ReactNode;
};

// A real link to /quote that opens the quotation dialog when script is running.
export function QuoteButton({ variant = "primary", className = "", dot = true, children }: QuoteButtonProps) {
  const quote = useQuote();
  const href = "/quote";

  return (
    <a
      href={href}
      className={variant === "orb" ? `orb ${className}` : `btn btn-${variant} ${className}`}
      onClick={(event) => {
        if (!quote || event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return;
        event.preventDefault();
        quote.openQuote();
      }}
    >
      {dot && variant !== "orb" && (
        <span className="btn-dot" aria-hidden="true">
          →
        </span>
      )}
      {children ?? "Get your quotation"}
    </a>
  );
}
