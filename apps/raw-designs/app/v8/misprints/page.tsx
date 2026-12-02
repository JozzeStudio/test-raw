import type { Metadata } from "next";
import { Arrow, Band, PageOpener, SectionHead, ShiftedPhoto } from "@/components/v8/parts";
import { formatPrice, getCollection, getProduct } from "@/content/catalog";
import { misprints } from "@/content/misprints";
import { contact } from "@/content/site";

// v8 Misprints: pieces where a layer slipped. The opener shows a vase photo with a layer shift; the grid follows
// the "Other collections" reference (inspiration 2/miss prints.png): plain tiles, name and price under them,
// and the tile you point at turns dark with its section, an arrow and a neon dot. Sample data, see content/misprints.ts.
// There is no checkout for one-off pieces yet, so each tile asks for it by email.

export const metadata: Metadata = { title: "Misprints" };

const rules = [
  { n: "01", title: "One of each", text: "Every misprint is a single piece. When it's gone, it's gone." },
  { n: "02", title: "Same strength", text: "The slip is in the looks, not the structure. Each piece is checked before it's listed." },
  { n: "03", title: "Lower price", text: "You pay less for a piece with a story. We waste less plastic." },
];

export default function V8Misprints() {
  return (
    <>
      <PageOpener
        caption={["One of a kind", "by accident"]}
        title="Misprints"
        lead="Sometimes a layer slips. The piece is just as strong, it just looks a little off, so it costs less."
        actions={[
          { href: "#pieces", label: "See the pieces" },
          { href: "/v8/shop", label: "Shop the catalog" },
        ]}
        corner={["Same strength", "lower price"]}
        full
        dark
        visual={<ShiftedPhoto file={getProduct("spiral-vase")!.images[0]} alt="The Spiral Vase with a layer shift halfway up" shift="3%" at={56} sizes="100vw" priority className="[&_img]:object-[50%_40%]" />}
      />

      <section id="pieces" className="scroll-mt-[68px] px-4 py-20 md:px-8 md:py-28">
        <SectionHead
          title={`Misprints (${misprints.length})`}
          note="Layer shifts, odd seams, a colour that changed its mind. Same pieces, printed a little wrong."
          link={{ href: "/v8/shop", label: "View all products" }}
        />
        <ul className="grid grid-cols-2 gap-x-2 gap-y-6 md:grid-cols-4 md:gap-x-3 md:gap-y-8 xl:grid-cols-5">
          {misprints.map((m) => {
            const p = getProduct(m.slug)!;
            const subject = encodeURIComponent(`Misprint ${m.id}: ${p.name}`);
            return (
              <li key={m.id}>
                <a
                  href={`mailto:${contact.email}?subject=${subject}`}
                  className="group flex h-full flex-col p-2 transition-colors hover:bg-[#2b2b2b] hover:text-[#f4f4f2] focus-visible:bg-[#2b2b2b] focus-visible:text-[#f4f4f2]"
                >
                  <span className="relative block aspect-[4/3] overflow-hidden bg-[#1a1a1a]">
                    <ShiftedPhoto file={p.images[0]} alt={`${p.name}, misprint`} at={m.shiftAt} sizes="(min-width: 1280px) 20vw, (min-width: 768px) 25vw, 50vw" />
                    <span className="absolute inset-x-3 top-3 z-10 flex items-center justify-between text-[14px] text-[#f4f4f2] opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                      {getCollection(p.collection)?.name}
                      <Arrow className="h-5 w-5" />
                    </span>
                    <span aria-hidden className="absolute left-1/2 top-1/2 z-10 h-8 w-8 -translate-x-1/2 -translate-y-1/2 scale-0 rounded-full bg-[#39ff14] transition-transform group-hover:scale-100 group-focus-visible:scale-100" />
                  </span>
                  <span className="v8-ui mt-4 px-1 text-[15px] font-bold md:text-[17px]">{p.name}</span>
                  <span className="mt-1 px-1 text-[14px] text-[#5f5f5c] group-hover:text-[#bdbdba] group-focus-visible:text-[#bdbdba]">{m.flaw}</span>
                  <span className="mt-2 px-1 text-[16px] tabular-nums">
                    <span className="font-semibold">{formatPrice(m.price)}</span>{" "}
                    <s className="text-[#8a8a87]">
                      <span className="sr-only">was </span>
                      {formatPrice(p.price)}
                    </s>
                  </span>
                  <span className="mt-auto px-1 pb-1 pt-3 text-[13px] font-semibold uppercase tracking-[0.06em] underline underline-offset-4">Ask for this one</span>
                </a>
              </li>
            );
          })}
        </ul>
      </section>

      <Band>
        <ul className="grid divide-y divide-[#2a2a2a] md:grid-cols-3 md:divide-x md:divide-y-0">
          {rules.map((r) => (
            <li key={r.n} className="px-4 py-10 md:px-8 md:py-14">
              <span className="text-[14px] font-semibold tracking-[0.2em] text-[#39ff14]">{r.n}</span>
              <h2 className="v8-display mt-6 text-[clamp(24px,2.2vw,36px)]">{r.title}</h2>
              <p className="mt-4 max-w-[36ch] text-[17px] leading-relaxed text-[#d9d9d6]">{r.text}</p>
            </li>
          ))}
        </ul>
      </Band>
    </>
  );
}
