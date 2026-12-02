"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { Logo } from "./Logo";

/*
  On the home page the logo opens large: it reaches across toward the menu and down toward the headline.
  As the visitor scrolls, it shrinks back into the corner at its normal size.
  It publishes --logo-drop on <html> (how far the large logo reaches below the header),
  so the hero can start below it.
*/
export function HeaderLogo() {
  const pathname = usePathname();
  const ref = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const link = ref.current;
    const root = document.documentElement;
    if (!link) return;
    if (pathname !== "/") {
      link.style.transform = "";
      root.style.removeProperty("--logo-drop");
      return;
    }

    let big = 1;
    let frame = 0;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const apply = () => {
      frame = 0;
      const progress = Math.min(1, window.scrollY / 280);
      const eased = 1 - Math.pow(1 - progress, 3);
      const scale = big + (1 - big) * eased;
      link.style.transform = `scale(${scale.toFixed(4)})`;
    };

    const measure = () => {
      const header = link.closest("header");
      if (!header) return;
      link.style.transform = "none";
      const box = link.getBoundingClientRect();
      const nav = header.querySelector("nav");
      const menu = header.querySelector("details");
      const navShown = nav && nav.getBoundingClientRect().width > 0;
      const limit = navShown
        ? nav.getBoundingClientRect().left - 40
        : (menu?.getBoundingClientRect().left ?? window.innerWidth) - 20;
      big = Math.max(1, Math.min(4.2, (limit - box.left) / box.width));
      const headerBox = header.getBoundingClientRect();
      const drop = box.top - headerBox.top + box.height * big - headerBox.height;
      root.style.setProperty("--logo-drop", `${Math.max(0, Math.round(drop))}px`);
      apply();
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(apply);
    };

    measure();
    if (reduce) {
      // Still large at the top, but it switches size instead of animating.
      link.style.transition = "transform 0s";
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", measure);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", measure);
      link.style.transform = "";
      root.style.removeProperty("--logo-drop");
    };
  }, [pathname]);

  return (
    <Link ref={ref} href="/" aria-label="RAW Idea home" className="shrink-0 origin-top-left">
      <Logo size={36} />
    </Link>
  );
}
