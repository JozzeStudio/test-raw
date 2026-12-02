import Link from "next/link";
import type { ReactNode } from "react";

type ButtonLinkProps = {
  href: string;
  variant?: "primary" | "secondary";
  children: ReactNode;
};

export function ButtonLink({ href, variant = "primary", children }: ButtonLinkProps) {
  const styles =
    variant === "primary"
      ? "bg-accent text-accent-fg hover:brightness-110"
      : "border border-fg/40 text-fg hover:border-fg";
  return (
    <Link href={href} className={`inline-block rounded-full px-7 py-3 text-sm font-semibold ${styles}`}>
      {children}
    </Link>
  );
}
