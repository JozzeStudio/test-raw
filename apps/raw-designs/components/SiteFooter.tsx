import Link from "next/link";
import { Footer } from "@raw/ui";
import { collections } from "@/content/catalog";
import { contact } from "@/content/site";

export function SiteFooter() {
  return (
    <Footer current="raw-designs">
      <div>
        <h2 className="text-[15px] font-semibold">Shop</h2>
        <ul className="mt-4 space-y-2 text-sm">
          {collections.map((collection) => (
            <li key={collection.slug}>
              <Link href={`/collections/${collection.slug}`} className="hover:underline">
                {collection.name}
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <div>
        <h2 className="text-[15px] font-semibold">RAW Designs</h2>
        <ul className="mt-4 space-y-2 text-sm">
          <li>
            <Link href="/about" className="hover:underline">About</Link>
          </li>
          <li>
            <Link href="/contact" className="hover:underline">Contact</Link>
          </li>
        </ul>
      </div>
      <div>
        <h2 className="text-[15px] font-semibold">Say hi</h2>
        <a href={`mailto:${contact.email}`} className="mt-4 block text-sm [overflow-wrap:anywhere] hover:underline">{contact.email}</a>
      </div>
    </Footer>
  );
}
