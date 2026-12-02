import type { Metadata } from "next";
import Link from "next/link";
import { VariantVisual } from "@/components/VariantVisual";
import { boats } from "@/content/boats";
import { fill } from "@/content/i18n";
import { getDictionary } from "@/lib/locale";

export async function generateMetadata(): Promise<Metadata> {
  const { dict } = await getDictionary();
  return { title: dict.pages.classes.metaTitle, description: dict.pages.classes.metaDescription };
}

// Every class, newest last, and the one on the drawing board.
export default async function ClassesPage() {
  const { dict } = await getDictionary();
  const t = dict.pages.classes;

  return (
    <section className="bg-bg">
      <div className="mx-auto max-w-7xl px-4 pt-16 pb-24 sm:px-6 md:pt-24 md:pb-32">
        <p className="text-xs font-medium uppercase tracking-[0.3em] text-accent">{t.eyebrow}</p>
        <h1 className="mt-4 max-w-4xl font-display text-5xl leading-[1.02] md:text-7xl">{t.title}</h1>
        <p className="mt-6 max-w-2xl text-lg text-muted">{t.intro}</p>

        <div className="mt-16 grid gap-6 lg:grid-cols-3">
          {boats.map((boat) => (
            <Link key={boat.slug} href={`/classes/${boat.slug}`} className="group block lg:col-span-2">
              <VariantVisual
                finish={boat.variants[0].finish}
                sizes="(min-width: 1024px) 66vw, 100vw"
                className="aspect-[16/9] rounded-3xl transition-opacity group-hover:opacity-90"
              />
              <div className="mt-6 flex flex-wrap items-end justify-between gap-4">
                <div>
                  <p className="text-xs uppercase tracking-[0.3em] text-muted">{fill(t.generation, { n: boat.generation })}</p>
                  <h2 className="mt-1 font-display text-5xl">{boat.name}</h2>
                  <p className="mt-2 text-muted">{boat.variants.map((v) => v.name).join(" · ")}</p>
                </div>
                <span className="rounded-full bg-accent px-7 py-3 text-sm font-semibold text-accent-fg">
                  {fill(t.meet, { name: boat.name })}
                </span>
              </div>
            </Link>
          ))}

          {/* The next class, still on the drawing board */}
          <div id="next" className="scroll-mt-28">
            <div className="relative aspect-[16/9] overflow-hidden rounded-3xl border border-dashed border-line bg-surface lg:aspect-auto lg:h-[calc(100%-9rem)]">
              <svg viewBox="0 0 400 220" className="absolute inset-0 size-full p-8 text-muted" aria-hidden>
                <g fill="none" stroke="currentColor" strokeWidth="1.2" strokeDasharray="5 6">
                  <path d="M30 120 C 80 150, 300 150, 370 112 L 360 90 L 40 90 Z" />
                  <path d="M40 90 C 120 70, 280 70, 360 90" />
                </g>
                <g stroke="currentColor" strokeOpacity="0.25">
                  {Array.from({ length: 11 }, (_, i) => (
                    <line key={i} x1={i * 40} x2={i * 40} y1="0" y2="220" />
                  ))}
                </g>
              </svg>
            </div>
            <p className="mt-6 text-xs uppercase tracking-[0.3em] text-accent">{t.nextEyebrow}</p>
            <h2 className="mt-1 font-display text-3xl">{t.nextTitle}</h2>
            <p className="mt-2 text-muted">{t.nextBody}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
