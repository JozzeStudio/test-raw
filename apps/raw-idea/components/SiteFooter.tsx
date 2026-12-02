import Link from "next/link";
import { Footer } from "@raw/ui";
import { credits } from "@/content/media";
import { contact, nav } from "@/content/site";

// The end of every page: the contact information, on lime (set through --raw-footer-bg in globals.css),
// inside the shared park footer so the links to Tanaruz and RAW Designs stay.
export function SiteFooter() {
  return (
    <Footer current="raw-idea">
      <div id="contact" className="scroll-mt-24">
        <h2 className="font-sans text-body font-bold">Talk to an engineer</h2>
        <a
          href={`mailto:${contact.email}`}
          className="mt-3 block font-display text-sub leading-tight break-all decoration-2 underline-offset-4 hover:underline"
        >
          {contact.email}
        </a>
        <p className="mt-2 text-small">{contact.hours}</p>
      </div>
      <div>
        <h2 className="font-sans text-body font-bold">The workshop</h2>
        <p className="mt-3 font-display text-sub leading-tight">{contact.location}</p>
      </div>
      <div>
        <h2 className="font-sans text-body font-bold">Pages</h2>
        <ul className="mt-3 space-y-1.5 text-small">
          {[{ href: "/", label: "Home" }, ...nav].map((item) => (
            <li key={item.href}>
              <Link href={item.href} className="underline-offset-4 hover:underline">
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
        <details className="mt-5 text-small">
          <summary className="cursor-pointer font-bold">Picture credits</summary>
          <p className="mt-2">
            Photographs of large-format printing elsewhere, shown to explain the process. Not RAW Idea projects.
          </p>
          <ul className="mt-2 space-y-1">
            {credits.map((item) => (
              <li key={item.page}>
                <a href={item.page} className="underline underline-offset-2" rel="noreferrer">
                  {item.credit}
                </a>
              </li>
            ))}
          </ul>
        </details>
      </div>
    </Footer>
  );
}
