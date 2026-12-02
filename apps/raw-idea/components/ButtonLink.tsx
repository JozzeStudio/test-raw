import Link from "next/link";
import type { ReactNode } from "react";

type ButtonLinkProps = {
  href: string;
  variant?: "primary" | "ink" | "paper";
  className?: string;
  children: ReactNode;
};

export function ButtonLink({ href, variant = "primary", className = "", children }: ButtonLinkProps) {
  return (
    <Link href={href} className={`btn btn-${variant} ${className}`}>
      <span className="btn-dot" aria-hidden="true">
        →
      </span>
      {children}
    </Link>
  );
}
