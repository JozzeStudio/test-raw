import Link from "next/link";

export default function NotFound() {
  return (
    <section className="flex min-h-[calc(100svh-97px)] flex-col justify-between bg-red px-4 pb-10 pt-[10svh] text-coal md:px-6">
      <h1 className="giant text-[22vw] leading-[0.84] md:text-[clamp(110px,14vw,220px)]">
        <span className="block">Page not</span>
        <span className="block text-cream">printed.</span>
      </h1>
      <div className="mt-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <p className="max-w-[30ch] text-[22px] font-bold leading-snug">We looked on every shelf. This one doesn&apos;t exist yet.</p>
        <Link
          href="/shop"
          className="wordmark grid h-14 place-items-center bg-coal px-8 text-xl text-cream transition-colors hover:bg-cream hover:text-coal"
        >
          Back to the catalog
        </Link>
      </div>
    </section>
  );
}
