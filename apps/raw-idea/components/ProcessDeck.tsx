import { stageLine, steps } from "@/content/process";

/*
  The process of work as two paths under one stage line.
  - The stage line (Discovery, Drafting, Producing) tells the visitor where a step sits before they read it.
  - Everyone starts with the project form and ends with print and ship. Between them the paths split,
    and each counts its own steps: an idea takes the top lane (steps 02 to 04: first response,
    engineering session, final quote); a developed CAD file takes the bottom lane, its own step 02.
  - The card under the pointer lifts, turns light and shows a lime bar; the others step back a little.
  - On narrow screens the cards stack in step order, each marked with its stage and path.
*/

// Where each step sits on the desktop grid: five columns, a top lane (idea) and a bottom lane (CAD file).
const place: Record<number, string> = {
  0: "lg:col-start-1 lg:row-span-2 lg:row-start-1",
  1: "lg:col-span-3 lg:col-start-2 lg:row-start-2",
  2: "lg:col-start-2 lg:row-start-1",
  3: "lg:col-start-3 lg:row-start-1",
  4: "lg:col-start-4 lg:row-start-1",
  5: "lg:col-start-5 lg:row-span-2 lg:row-start-1",
};

export function ProcessDeck() {
  return (
    <div>
      {/* The stage line */}
      <div aria-hidden="true" className="mb-5 hidden gap-3 lg:grid lg:grid-cols-5">
        {stageLine.map((stage, index) => (
          <div
            key={stage}
            className={`relative border-t-2 border-fg pt-3 ${index === 1 ? "col-span-3" : ""}`}
          >
            <span className="absolute -top-[7px] left-0 size-3 rounded-full bg-fg" />
            <span className="label">{stage}</span>
          </div>
        ))}
      </div>

      <ol
        aria-label="The process of work, step by step"
        className="grid gap-3 lg:grid-cols-5 lg:grid-rows-[minmax(330px,auto)_auto] lg:[&:has(li:hover)>li:not(:hover)_article]:opacity-70"
      >
        {steps.map((item, index) => {
          const part = item.path === "CAD file";
          // The first and last steps are shared by both paths and stand two lanes tall: their content sits in the middle.
          const tall = item.path === "Everyone";
          return (
            <li
              key={item.title}
              data-reveal
              style={{ "--i": index } as React.CSSProperties}
              className={`group relative ${place[index]}`}
            >
              <article
                className={`relative flex h-full flex-col overflow-hidden rounded-card p-6 transition-[translate,background-color,color,opacity] duration-500 ease-[cubic-bezier(0.2,0.7,0.2,1)] group-hover:-translate-y-3 group-hover:bg-surface group-hover:text-fg md:p-7 ${
                  part
                    ? "min-h-[200px] bg-fg text-surface lg:grid lg:min-h-0 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)_auto] lg:items-end lg:gap-8"
                    : `min-h-[260px] bg-fg text-surface ${tall ? "lg:justify-center" : ""}`
                }`}
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-1.5 origin-left scale-x-0 bg-accent transition-transform duration-500 ease-[cubic-bezier(0.2,0.7,0.2,1)] group-hover:scale-x-100"
                />
                <div className="label flex flex-col items-start gap-2 lg:self-start">
                  <span>
                    {item.number}
                    <span className="lg:hidden"> · {item.stage}</span>
                  </span>
                  <span className="rounded-full border-2 border-current px-2.5 py-0.5 whitespace-nowrap">
                    {item.tag}
                  </span>
                </div>
                <div className={part ? "mt-8 lg:mt-0" : tall ? "mt-auto pt-8 lg:mt-0" : "mt-auto pt-8"}>
                  <h3 className="text-sub lg:text-[clamp(1.1rem,1.45vw,1.5rem)]">{item.title}</h3>
                  <p className="mt-3 text-small opacity-85">{item.body}</p>
                </div>
                <p className={part ? "mt-6 lg:mt-0" : "mt-6"}>
                  <span className="mark font-display text-body whitespace-nowrap">{item.value}</span>
                </p>
              </article>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
