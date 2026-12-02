import type { Dictionary } from "./i18n";

type NavKey = keyof Dictionary["nav"];

// Menu order. Labels per language are in i18n.ts under `nav`.
// An item with children opens a small menu; its own href is the page that lists them.
export type NavItem = { href: string; key: NavKey; children?: { href: string; key: NavKey }[] };

export const nav: NavItem[] = [
  {
    href: "/classes",
    key: "classes",
    children: [
      { href: "/classes/rivier", key: "rivier" },
      { href: "/classes#next", key: "nextClass" },
    ],
  },
  { href: "/story", key: "story" },
  {
    href: "/rent",
    key: "aboard",
    children: [
      { href: "/rent", key: "rent" },
      { href: "/buy", key: "buy" },
    ],
  },
  { href: "/collaborate", key: "collaborate" },
];

export const contact = {
  email: "ahoy@tanaruz.example",
};
