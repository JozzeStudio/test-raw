import { ButtonLink, TextLink } from "@/components/v8/parts";

export default function NotFound() {
  return (
    <section className="flex min-h-[calc(100svh-101px)] flex-col justify-between bg-[#f4f4f2] px-4 pb-12 pt-[12svh] text-[#111] md:px-12">
      <h1 className="v8-display text-[clamp(48px,14vw,72px)] md:text-[clamp(72px,9vw,160px)]">
        Page not
        <span className="block text-[#39ff14] [-webkit-text-stroke:1px_#111]">printed.</span>
      </h1>
      <div className="mt-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <p className="max-w-[32ch] text-[18px] font-semibold leading-snug md:text-[20px]">
          We looked on every shelf. This one doesn&apos;t exist yet.
        </p>
        <div className="flex flex-wrap items-center gap-x-8 gap-y-3">
          <ButtonLink href="/shop">Back to the catalog</ButtonLink>
          <TextLink href="/">Home</TextLink>
        </div>
      </div>
    </section>
  );
}
