import type { ReactNode } from "react";
import type { OwnPhoto, Photo } from "@/content/media";
import { Crossfade } from "./Crossfade";
import { Figure } from "./Figure";

type PageCardProps = {
  title: ReactNode;
  intro: ReactNode;
  photos: (Photo | OwnPhoto)[];
  /** Run the photograph out to both edges of the screen instead of inside the page frame. */
  bleed?: boolean;
  /** Where the photograph is cropped, e.g. "object-[50%_70%]". */
  imageClassName?: string;
  children?: ReactNode;
  /** Short spec lines shown in a box on the photograph. */
  specs?: string[];
  /** The lime orb: where it points and what it says to screen readers. */
  orb?: { href: string; label: string };
};

// The first screen of every page: a big headline beside one plain sentence, then the hall in a wide frame.
export function PageCard({ title, intro, photos, children, specs, orb, bleed, imageClassName }: PageCardProps) {
  return (
    <section className="pt-8 md:pt-14">
      <div className="frame">
        <div className="grid items-end gap-8 md:grid-cols-12">
          <h1 data-reveal className="text-display md:col-span-8">
            {title}
          </h1>
          <div data-reveal style={{ "--i": 1 } as React.CSSProperties} className="md:col-span-4 md:pb-2">
            <span aria-hidden="true" className="mb-5 block h-[5px] w-12 bg-fg" />
            <div className="max-w-[40ch] text-body">{intro}</div>
            {children && <div className="mt-8">{children}</div>}
          </div>
        </div>

        <div
          data-reveal
          style={{ "--i": 2 } as React.CSSProperties}
          className={`relative mt-10 md:mt-14 ${bleed ? "mx-[calc(50%-50vw)]" : ""}`}
        >
          {photos.length > 1 ? (
            <Crossfade photos={photos as Photo[]} priority sizes="100vw" className="h-[46svh] rounded-card md:h-[64svh]" />
          ) : (
            <Figure
              photo={photos[0]}
              priority
              sizes="100vw"
              imageClassName={imageClassName}
              className={`h-[46svh] md:h-[64svh] ${bleed ? "" : "rounded-card"}`}
            />
          )}

          <span aria-hidden="true" className="plus absolute top-5 left-5 text-surface" />
          <span aria-hidden="true" className="plus absolute top-5 right-5 text-surface max-md:hidden" />

          {specs && (
            <ul className="label absolute top-14 left-5 hidden max-w-[360px] space-y-1 rounded-2xl bg-surface/90 p-4 md:block">
              {specs.map((spec) => (
                <li key={spec}>{spec}</li>
              ))}
            </ul>
          )}

          {orb && (
            <a
              href={orb.href}
              aria-label={orb.label}
              className="orb absolute -top-10 right-6 size-24 text-[2.5rem] md:-top-16 md:right-12 md:size-40 md:text-[4rem]"
            >
              <span aria-hidden="true">↘</span>
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
