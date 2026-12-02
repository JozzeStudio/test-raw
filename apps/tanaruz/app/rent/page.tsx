import type { Metadata } from "next";
import { CityList } from "@/components/CityList";
import { InquiryDialog } from "@/components/InquiryDialog";
import { PageHero } from "@/components/PageHero";
import { cityIds, variantNames } from "@/content/boats";
import { getDictionary } from "@/lib/locale";

export async function generateMetadata(): Promise<Metadata> {
  const { dict } = await getDictionary();
  return { title: dict.pages.rent.metaTitle, description: dict.pages.rent.metaDescription };
}

export default async function RentPage() {
  const { dict } = await getDictionary();
  const t = dict.pages.rent;

  // The booking form opens from a button, so opening and sending can be tracked.
  const booking = (
    <InquiryDialog
      kind="rent"
      buttonLabel={t.open}
      title={t.bookTitle}
      intro={t.bookIntro}
      labels={dict.form}
      submitLabel={t.submit}
      successMessage={t.success}
      fields={[
        { name: "location", label: t.city, type: "select", options: cityIds.map((id) => dict.locations[id].name) },
        { name: "experience", label: t.experience, type: "select", options: t.experiences },
        { name: "variant", label: t.boat, type: "select", options: [t.noPreference, ...variantNames] },
        { name: "date", label: t.date, type: "date" },
        { name: "duration", label: t.duration, type: "select", options: t.durations },
        { name: "guests", label: t.guests, type: "number" },
      ]}
    />
  );

  return (
    <>
      <PageHero eyebrow={t.eyebrow} title={t.title} intro={t.intro} media="media/images/rent-hero.jpg">
        {booking}
      </PageHero>
      <section className="tone-light">
        <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 md:py-32">
          <p className="text-xs font-medium uppercase tracking-[0.3em] text-accent">{t.whereEyebrow}</p>
          <h2 className="mt-4 max-w-3xl font-display text-4xl leading-[1.1] md:text-6xl">{t.whereTitle}</h2>
          <div className="mt-12">
            <CityList dict={dict} />
          </div>
          <div className="mt-12">{booking}</div>
        </div>
      </section>
    </>
  );
}
