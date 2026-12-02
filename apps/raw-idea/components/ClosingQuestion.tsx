import { QuoteButton } from "./QuoteButton";

// The closing choice on a dark field: the question, the two ways in, the question's second half.
// Held close together around the centre, then the lime contact footer follows.
export function ClosingQuestion() {
  return (
    <section className="bg-fg py-[clamp(88px,11vw,160px)] text-surface" aria-labelledby="closing-question">
      <div className="frame flex flex-col items-center gap-10 text-center md:gap-12">
        <h2 id="closing-question" data-reveal className="text-[clamp(52px,8vw,128px)] leading-none">
          A developed part<span className="sr-only"> or a new idea?</span>
        </h2>
        <div data-reveal style={{ "--i": 1 } as React.CSSProperties}>
          <QuoteButton variant="paper">Get started</QuoteButton>
          <p className="mx-auto mt-6 max-w-[48ch] text-surface/80">
            A developed part takes the fast track. A new idea starts with a free first response from an engineer.
          </p>
        </div>
        <div
          aria-hidden="true"
          data-reveal
          style={{ "--i": 2 } as React.CSSProperties}
          className="font-display text-[clamp(52px,8vw,128px)] leading-none"
        >
          or a new <span className="mark">idea?</span>
        </div>
      </div>
    </section>
  );
}
