import { ButtonLink } from "@/components/ButtonLink";
import { PageHero } from "@/components/PageHero";
import { getDictionary } from "@/lib/locale";

export default async function NotFound() {
  const { dict } = await getDictionary();
  const t = dict.pages.notFound;

  return (
    <PageHero eyebrow="404" title={t.title}>
      <ButtonLink href="/">{t.button}</ButtonLink>
    </PageHero>
  );
}
