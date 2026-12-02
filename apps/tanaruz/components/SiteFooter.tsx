import Link from "next/link";
import { Footer } from "@raw/ui";
import type { Dictionary } from "@/content/i18n";
import { contact, nav } from "@/content/site";

// Contact lives here, at the foot of every page: the address to write to, no form in between.
export function SiteFooter({ dict }: { dict: Dictionary }) {
  const links = nav.flatMap((item) => item.children ?? [item]);

  return (
    <Footer current="tanaruz">
      <div>
        <p className="text-xs uppercase tracking-widest opacity-60">{dict.footer.explore}</p>
        <ul className="mt-4 space-y-2 text-sm">
          {links.map((item) => (
            <li key={item.href}>
              <Link href={item.href} className="hover:underline">
                {dict.nav[item.key]}
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <div id="contact" className="scroll-mt-24 sm:col-span-2">
        <p className="font-display text-4xl">{dict.footer.sayAhoy}</p>
        <a href={`mailto:${contact.email}`} className="mt-4 block text-lg font-semibold hover:underline">
          {contact.email}
        </a>
        <p className="mt-1 text-sm opacity-70">{dict.contactLocation}</p>
        <p className="mt-4 text-sm opacity-70">{dict.footer.writeUs}</p>
        <p className="mt-8 font-display text-lg">{dict.line}</p>
      </div>
    </Footer>
  );
}
