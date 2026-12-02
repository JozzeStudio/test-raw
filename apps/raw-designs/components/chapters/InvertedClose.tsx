import Link from "next/link";

// "The idea again, inverted": the close flips the page's colours and echoes its opening line.
export function InvertedClose({
  fieldClass,
  lines,
  text,
  href,
  label,
  buttonClass = "bg-mustard text-coal hover:bg-cream",
}: {
  fieldClass: string;
  lines: [string, string];
  text: string;
  href: string;
  label: string;
  buttonClass?: string;
}) {
  return (
    <section className={`flex min-h-[60svh] flex-col justify-between px-4 pb-10 pt-16 md:min-h-[72svh] md:px-6 md:pt-24 ${fieldClass}`}>
      <h2 data-reveal className="giant text-[12vw] leading-[0.9] md:text-[10vw]">
        <span className="block">{lines[0]}</span>
        <span className="block">{lines[1]}</span>
      </h2>
      <div className="mt-16 grid gap-6 md:grid-cols-12 md:items-end">
        <p data-reveal className="max-w-[40ch] text-[17px] font-semibold leading-snug md:col-span-5 md:text-[20px]">
          {text}
        </p>
        <Link
          href={href}
          data-reveal
          className={`wordmark grid h-14 place-items-center px-6 text-xl transition-colors duration-200 md:col-span-3 md:col-start-10 ${buttonClass}`}
        >
          {label}
        </Link>
      </div>
    </section>
  );
}
