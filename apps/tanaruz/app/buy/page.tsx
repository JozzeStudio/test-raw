import type { Metadata } from "next";
import { InquiryDialog } from "@/components/InquiryDialog";
import { PageHero } from "@/components/PageHero";
import { VariantVisual } from "@/components/VariantVisual";
import { variantNames } from "@/content/boats";
import { getDictionary } from "@/lib/locale";

export async function generateMetadata(): Promise<Metadata> {
  const { dict } = await getDictionary();
  return { title: dict.pages.buy.metaTitle, description: dict.pages.buy.metaDescription };
}

export default async function BuyPage() {
  const { dict } = await getDictionary();
  const t = dict.pages.buy;

  const enquire = (
    <InquiryDialog
      kind="buy"
      buttonLabel={t.open}
      title={t.formTitle}
      labels={dict.form}
      submitLabel={t.submit}
      successMessage={t.success}
      fields={[
        { name: "model", label: t.model, type: "select", options: variantNames },
        { name: "country", label: t.country },
        { name: "message", label: t.message, type: "textarea" },
      ]}
    />
  );

  return (
    <>
      <PageHero eyebrow={t.eyebrow} title={t.title} intro={t.intro}>
        {enquire}
      </PageHero>
      <section className="tone-light">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 py-24 sm:px-6 md:grid-cols-2 md:py-32">
          <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-1 lg:grid-cols-2">
            <VariantVisual finish="navy" label="Classic" className="aspect-[4/3] rounded-3xl" />
            <VariantVisual finish="white" label="Sport" className="aspect-[4/3] rounded-3xl" />
          </div>
          <div>
            <ol className="divide-y divide-line border-y border-line">
              {t.points.map((point, i) => (
                <li key={point.title} className="grid grid-cols-[3rem_1fr] py-6">
                  <p className="font-display text-accent">0{i + 1}</p>
                  <div>
                    <h2 className="font-display text-2xl">{point.title}</h2>
                    <p className="mt-1 text-muted">{point.body}</p>
                  </div>
                </li>
              ))}
            </ol>
            <div className="mt-10">{enquire}</div>
          </div>
        </div>
      </section>
    </>
  );
}
