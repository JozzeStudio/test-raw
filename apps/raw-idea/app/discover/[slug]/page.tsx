import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Drawing } from "@/components/Drawing";
import { QuoteButton } from "@/components/QuoteButton";
import { getProject, projects } from "@/content/projects";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata(props: PageProps<"/discover/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const project = getProject(slug);
  return project ? { title: project.title, description: project.summary } : {};
}

export default async function ProjectPage(props: PageProps<"/discover/[slug]">) {
  const { slug } = await props.params;
  const project = getProject(slug);
  if (!project) notFound();

  const others = projects.filter((item) => item.slug !== project.slug);

  return (
    <>
      <section className="bg-ground">
        <div className="frame grid gap-3 py-3 md:grid-cols-12 md:py-[var(--gutter)]">
          <Drawing kind={project.drawing} className="aspect-[3/2] rounded-card md:col-span-7 md:aspect-auto md:min-h-[70svh]" />
          <article className="flex flex-col overflow-hidden rounded-card bg-surface md:col-span-5">
            <div className="flex-1 p-6 md:p-10">
              <h1 data-reveal className="text-title">{project.title}</h1>
              <p data-reveal style={{ "--i": 1 } as React.CSSProperties} className="mt-6 max-w-[40ch]">
                {project.summary}
              </p>
            </div>
            <div className="perforation" />
            <dl className="grid grid-cols-2 gap-4 p-6 text-small md:p-10">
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
          </article>
        </div>
      </section>

      <section className="py-[clamp(88px,11vw,180px)]">
        <div className="frame grid gap-12 md:grid-cols-12">
          <h2 data-reveal className="text-title md:col-span-4">The job</h2>
          <div data-reveal style={{ "--i": 1 } as React.CSSProperties} className="space-y-6 md:col-span-7 md:col-start-6">
            <p>Placeholder: what the client brought us, and what the part had to do.</p>
            <p>Placeholder: what our engineers changed, and what the analysis showed.</p>
            <p>Placeholder: how it was printed and finished, and how it performs today.</p>
            <div className="pt-6">
              <QuoteButton>Get a quotation for something similar</QuoteButton>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-ground py-[clamp(64px,8vw,120px)]">
        <div className="frame">
          <h2 data-reveal className="text-sub">More from the workshop</h2>
          <ul className="mt-8 grid gap-3 md:grid-cols-2">
            {others.map((item) => (
              <li key={item.slug} data-reveal style={{ "--i": others.indexOf(item) + 1 } as React.CSSProperties}>
                <Link href={`/discover/${item.slug}`} className="group flex items-center gap-6 rounded-card bg-surface p-3">
                  <Drawing kind={item.drawing} className="aspect-square w-28 shrink-0 rounded-2xl p-2" />
                  <span>
                    <span className="block text-small">{item.client}</span>
                    <span className="block font-semibold decoration-accent decoration-4 underline-offset-4 group-hover:underline">{item.title}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
