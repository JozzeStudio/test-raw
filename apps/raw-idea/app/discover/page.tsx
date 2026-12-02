import type { Metadata } from "next";
import Link from "next/link";
import { Drawing } from "@/components/Drawing";
import { PageCard } from "@/components/PageCard";
import { Section } from "@/components/Section";
import { workshop } from "@/content/media";
import { projects } from "@/content/projects";

export const metadata: Metadata = {
  title: "Discover",
  description: "The RAW Idea facilities and workshop, and the projects that came out of it.",
};

const d = (i: number) => ({ "--i": i }) as React.CSSProperties;

export default function DiscoverPage() {
  return (
    <>
      <PageCard
        title="Our facilities and workshop"
        intro={
          <p>
            Boats, furniture, brackets and fixtures. Every project here went through the same ticket: form, engineering,
            quote, print.
          </p>
        }
        photos={[workshop.printingAction]}
        bleed
        imageClassName="object-[50%_72%]"
      />

      <Section title="Projects" intro="Each one printed, finished and in use.">
        <ol className="space-y-24 md:space-y-32">
          {projects.map((project, index) => (
            <li key={project.slug} className="grid items-center gap-8 md:grid-cols-12">
              <Link
                href={`/discover/${project.slug}`}
                data-reveal
                className={`group block md:col-span-7 ${index % 2 ? "md:order-2 md:col-start-6" : ""}`}
              >
                <Drawing kind={project.drawing} className="aspect-[3/2] rounded-card transition-transform duration-500 group-hover:scale-[0.985]" />
              </Link>
              <div
                data-reveal
                style={d(1)}
                className={`overflow-hidden rounded-card bg-surface md:col-span-5 ${index % 2 ? "md:order-1 md:col-start-1" : ""}`}
              >
                <div className="p-6 md:p-10">
                  <h3 className="text-sub">{project.title}</h3>
                  <p className="mt-4 max-w-[40ch]">{project.summary}</p>
                </div>
                <div className="perforation" />
                <dl className="grid grid-cols-2 gap-4 p-6 text-small md:px-10">
                  {[
                    ["Client", project.client],
                    ["Sector", project.sector],
                    ["Process", project.process],
                    ["Run", project.quantity],
                  ].map(([term, value]) => (
                    <div key={term}>
                      <dt className="label">{term}</dt>
                      <dd className="mt-1 font-semibold">{value}</dd>
                    </div>
                  ))}
                </dl>
                <div className="px-6 pb-8 md:px-10">
                  <Link href={`/discover/${project.slug}`} className="link-arrow">
                    Read the project
                  </Link>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </Section>

    </>
  );
}
