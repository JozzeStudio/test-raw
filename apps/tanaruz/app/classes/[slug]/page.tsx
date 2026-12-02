import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ButtonLink } from "@/components/ButtonLink";
import { CanalMap } from "@/components/CanalMap";
import { CityList } from "@/components/CityList";
import { VariantVisual } from "@/components/VariantVisual";
import { boats, getBoat, specValue } from "@/content/boats";
import { fill } from "@/content/i18n";
import { getDictionary } from "@/lib/locale";

export function generateStaticParams() {
  return boats.map((boat) => ({ slug: boat.slug }));
}

export async function generateMetadata(props: PageProps<"/classes/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const boat = getBoat(slug);
  if (!boat) return {};
  const { dict } = await getDictionary();
  return {
    title: fill(dict.pages.boat.metaTitle, { name: boat.name }),
    description: fill(dict.pages.boat.metaDescription, { name: boat.name }),
  };
}

// One class: the boat from above in a canal with its properties, the technical sheet beside it,
// the variants, then where to rent it.
export default async function ClassPage(props: PageProps<"/classes/[slug]">) {
  const { slug } = await props.params;
  const boat = getBoat(slug);
  if (!boat) notFound();

  const { dict } = await getDictionary();
  const t = dict.pages.boat;

  return (
    <>
      <section className="bg-bg">
        <div className="mx-auto max-w-7xl px-4 pt-16 pb-24 sm:px-6 md:pt-24">
          <p className="text-xs font-medium uppercase tracking-[0.3em] text-accent">{fill(t.generation, { n: boat.generation })}</p>
          <h1 className="mt-4 font-display text-5xl leading-none md:text-8xl">{fill(t.title, { name: boat.name })}</h1>
          <p className="mt-6 max-w-2xl text-lg text-muted">{dict.rivier.summary}</p>

          <div className="mt-14 grid gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-8">
              <CanalMap
                label={fill(t.mapLabel, { name: boat.name })}
                properties={boat.properties.map((p) => ({ ...p, ...t.properties[p.id] }))}
              />
            </div>

            {/* Technical sheet */}
            <aside className="lg:col-span-4">
              <div className="tone-light rounded-3xl p-8 lg:sticky lg:top-28">
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-accent">{boat.name}</p>
                <h2 className="mt-2 font-display text-3xl">{t.sheetTitle}</h2>
                <dl className="mt-6">
                  {boat.sheet.map((spec) => (
                    <div key={spec.key} className="flex items-baseline justify-between gap-6 border-t border-ink/15 py-3">
                      <dt className="text-xs uppercase tracking-[0.2em] text-ink/60">{dict.specs.labels[spec.key]}</dt>
                      <dd className="text-right font-semibold">{specValue(spec, dict)}</dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-4 text-xs text-ink/60">{t.sheetNote}</p>
                <div className="mt-8 flex flex-wrap gap-3">
                  {boat.rentable && <ButtonLink href="/rent">{fill(t.rent, { name: boat.name })}</ButtonLink>}
                  {boat.forSale && (
                    <ButtonLink href="/buy" variant="secondary">
                      {fill(t.buy, { name: boat.name })}
                    </ButtonLink>
                  )}
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* The variants */}
      <section className="tone-light">
        <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 md:py-32">
          <h2 className="font-display text-4xl md:text-6xl">{t.variantsTitle}</h2>
          <div className="mt-12 grid gap-10 md:grid-cols-3 md:gap-6">
            {boat.variants.map((variant) => {
              const text = dict.rivier.variants[variant.slug];
              const covered = variant.finish === "covered";
              return (
                <article key={variant.slug} id={variant.slug} className="scroll-mt-28">
                  <VariantVisual finish={variant.finish} label={covered ? t.unveil : undefined} className="aspect-[4/3] rounded-3xl" />
                  <p className="mt-5 text-xs uppercase tracking-[0.3em] text-muted">{boat.name}</p>
                  <h3 className="mt-1 font-display text-3xl">{variant.name}</h3>
                  <p className="mt-2 font-semibold">{text.tagline}</p>
                  <p className="mt-2 text-muted">{text.summary}</p>
                  {!covered && (
                    <dl className="mt-6">
                      {variant.specs.map((spec) => (
                        <div key={spec.key} className="flex justify-between gap-4 border-t border-line py-2 text-sm">
                          <dt className="text-muted">{dict.specs.labels[spec.key]}</dt>
                          <dd>{specValue(spec, dict)}</dd>
                        </div>
                      ))}
                    </dl>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Then: find it on the water */}
      <section className="bg-bg">
        <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 md:py-32">
          <p className="text-xs font-medium uppercase tracking-[0.3em] text-accent">{t.onWaterEyebrow}</p>
          <h2 className="mt-4 font-display text-5xl leading-[1.05] md:text-7xl">{t.onWaterTitle}</h2>
          <p className="mt-6 max-w-2xl text-lg text-muted">{t.onWaterIntro}</p>
          <div className="mt-14">
            <CityList dict={dict} />
          </div>
          <div className="mt-12 flex flex-wrap gap-3">
            <ButtonLink href="/rent">{dict.nav.rentCta}</ButtonLink>
            {boat.forSale && (
              <ButtonLink href="/buy" variant="secondary">
                {fill(t.buy, { name: boat.name })}
              </ButtonLink>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
