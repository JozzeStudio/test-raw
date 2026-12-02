import { ButtonLink } from "@/components/ButtonLink";
import { IntroHero } from "@/components/IntroHero";
import { RivierScene } from "@/components/RivierScene";
import { CityList } from "@/components/CityList";
import { boats, cityIds } from "@/content/boats";
import { getDictionary } from "@/lib/locale";

// Home: hero → why we're here → the RIVIER class (scroll scene) → find us on the water.
// Contact is in the footer of every page. Everything else has its own page in the menu (content/site.ts).

export default async function Home() {
  const { dict } = await getDictionary();
  const t = dict.home;
  const rivier = boats[0];

  return (
    <>
      <IntroHero t={dict.hero} line={dict.line} cities={cityIds.map((id) => dict.locations[id].name)} />

      {/* Why we're here: it belongs on this water */}
      <section className="tone-light">
        <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 md:py-36">
          <p className="text-xs font-medium uppercase tracking-[0.3em] text-accent">{t.why.eyebrow}</p>
          <div className="mt-6 grid gap-10 md:grid-cols-12 md:gap-12">
            <h2 className="font-display text-5xl leading-[1.02] md:col-span-6 md:text-7xl">{t.why.title}</h2>
            <div className="space-y-5 text-lg md:col-span-5 md:col-start-8 md:pt-3">
              {t.why.body.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
          <ol className="mt-16 grid gap-px overflow-hidden rounded-3xl bg-line md:mt-24 md:grid-cols-3">
            {t.why.points.map((point, i) => (
              <li key={point.title} className="bg-bg p-8 md:p-10">
                <p className="font-display text-sm text-accent">0{i + 1}</p>
                <h3 className="mt-6 font-display text-2xl md:text-3xl">{point.title}</h3>
                <p className="mt-3 text-muted">{point.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <RivierScene
        name={rivier.name}
        word={t.rivier.word}
        scroll={t.rivier.scroll}
        title={t.rivier.title}
        meet={t.rivier.meet}
        unveil={t.rivier.unveil}
        href={`/classes/${rivier.slug}`}
        cards={rivier.variants.map((v) => ({ slug: v.slug, name: v.name, finish: v.finish, ...dict.rivier.variants[v.slug] }))}
      />

      {/* Find us on the water */}
      <section className="bg-bg">
        <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 md:py-32">
          <p className="text-xs font-medium uppercase tracking-[0.3em] text-accent">{t.rent.eyebrow}</p>
          <h2 className="mt-4 max-w-3xl font-display text-5xl leading-[1.05] md:text-7xl">{t.rent.title}</h2>
          <p className="mt-6 max-w-2xl text-lg text-muted">{t.rent.intro}</p>
          <div className="mt-14">
            <CityList dict={dict} />
          </div>
          <div className="mt-12">
            <ButtonLink href="/rent">{dict.nav.rentCta}</ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
