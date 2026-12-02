import Image from "next/image";
import Link from "next/link";
import { getSite } from "@raw/ui";
import { formatPrice, getProduct } from "@/content/catalog";
import { contact } from "@/content/site";
import { ProductPhoto } from "./ProductPhoto";

const bench = getProduct("ribbon-bench")!;

// Contact, after the Tidyfolk reference: the name large with one line beside it, link columns, the
// copyright set big, then the Ribbon Bench photo in the bottom corner beside "Get in touch", socials and a sign-up.
// Social links and the sign-up are placeholders until the accounts and a mailing tool exist.
const columns = [
  { title: "Discover", links: [["Shop", "/v8/shop"], ["Misprints", "/v8/misprints"], ["Interior", "/v8/shop?section=interior#all"], ["Decoration", "/v8/shop?section=decoration#all"], ["Office", "/v8/shop?section=office#all"]] },
  { title: "Company", links: [["About us", "/v8/about"], ["Mission", "/v8/mission"], ["Process", "/v8/process"], ["RAW Idea", getSite("raw-idea").url]] },
  { title: "Support", links: [["Contact", "/contact"], ["FAQ", "/contact#faq"], ["Your bag", "/cart"]] },
];

export function ContactFooter() {
  return (
    <section id="contact" className="scroll-mt-[68px] overflow-hidden bg-[#f7f7f5] px-4 pt-20 md:px-8 md:pt-28">
      <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
        <Image src="/media/v8/raw-designs-logo.webp" alt="RAW Designs" width={1977} height={637} className="h-auto w-[min(70vw,420px)]" />
        <p className="max-w-[24ch] text-[20px] leading-tight md:text-right md:text-[24px]">Designed by people. Printed by machines. Never boxed.</p>
      </div>

      <div className="mt-20 grid gap-12 md:grid-cols-12">
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-6">
          {columns.map((col, i) => (
            <div key={col.title} style={{ marginTop: `${i * 28}px` }} className="max-md:!mt-0">
              <h3 className="text-[20px] tracking-wide">{col.title}</h3>
              <ul className="mt-3 space-y-1.5 text-[16px] italic text-[#3a3a3a]">
                {col.links.map(([label, href]) => (
                  <li key={label}>
                    <Link href={href} className="hover:text-black hover:underline">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="text-[clamp(36px,4.2vw,68px)] font-medium leading-[0.98] tracking-[-0.03em] md:col-span-6 md:text-right">
          ©2026 RAW Designs.
          <br />
          All rights reserved.
        </p>
      </div>

      <div className="mt-20 grid items-end gap-10 md:grid-cols-12">
        {/* The Ribbon Bench, running to the bottom and left edges of the page. Its border is feathered: each edge
            fades out over its last 10%, so the photo softens into the page instead of ending on a hard line. */}
        <Link
          href={`/v8/shop/${bench.slug}`}
          aria-label={`${bench.name}, ${formatPrice(bench.price)}`}
          className="group relative -mx-4 block aspect-[16/9] self-end overflow-hidden md:col-span-4 md:-ml-8 md:mr-0"
          style={{
            maskImage: "linear-gradient(90deg, transparent, #000 10%, #000 90%, transparent), linear-gradient(180deg, transparent, #000 10%, #000 90%, transparent)",
            WebkitMaskImage: "linear-gradient(90deg, transparent, #000 10%, #000 90%, transparent), linear-gradient(180deg, transparent, #000 10%, #000 90%, transparent)",
            maskComposite: "intersect",
            WebkitMaskComposite: "source-in",
          }}
        >
          <ProductPhoto file={bench.images[0]} alt="" sizes="(min-width: 768px) 34vw, 100vw" className="transition-transform duration-700 group-hover:scale-[1.04]" />
        </Link>
        <h2 className="text-[clamp(56px,7vw,120px)] font-medium leading-[0.95] tracking-[-0.035em] md:col-span-4">
          Get in
          <br />
          touch.
        </h2>
        <div className="pb-14 md:col-span-4 md:pb-20">
          <ul className="flex flex-wrap gap-x-8 gap-y-2 text-[16px] italic md:justify-end">
            {["Instagram", "TikTok", "Pinterest"].map((s) => (
              <li key={s}>
                <a href="#" className="hover:underline">
                  {s}
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-[18px] leading-snug md:text-right">
            Questions, custom orders, a colour we haven&apos;t printed yet:{" "}
            <a href={`mailto:${contact.email}`} className="font-semibold underline underline-offset-4">
              {contact.email}
            </a>
          </p>
          <form action={`mailto:${contact.email}`} method="post" encType="text/plain" className="mt-6 flex h-12 overflow-hidden rounded-[6px] border border-[#cfcfcb] bg-white md:ml-auto md:max-w-[420px]">
            <label htmlFor="v8-news" className="sr-only">
              Your email for new prints
            </label>
            <input id="v8-news" name="newsletter" type="email" placeholder="Your email for new prints" className="min-w-0 flex-1 bg-transparent px-4 text-[15px] outline-none" />
            <button type="submit" className="bg-[#111] px-5 text-[15px] font-semibold text-white transition-colors hover:bg-[#39ff14] hover:text-black">
              Sign up
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
