"use client";

import { useRef } from "react";
import { track } from "@/lib/track";
import { InquiryForm, type InquiryFormProps } from "./InquiryForm";

type InquiryDialogProps = Omit<InquiryFormProps, "onSent"> & {
  // The button that opens the form, and the heading inside it.
  buttonLabel: string;
  title: string;
  intro?: string;
  variant?: "primary" | "secondary";
};

/*
  No forms in the middle of a page: a button opens the form in a dialog. Opening and sending are
  tracked separately (lib/track.ts), so we can see who started and who sent.
*/
export function InquiryDialog({ buttonLabel, title, intro, variant = "primary", ...form }: InquiryDialogProps) {
  const ref = useRef<HTMLDialogElement>(null);

  function open() {
    ref.current?.showModal();
    track("form_open", form.kind);
  }

  const styles =
    variant === "primary"
      ? "bg-accent text-accent-fg hover:brightness-110"
      : "border border-current/40 hover:border-current";

  return (
    <>
      <button type="button" onClick={open} className={`inline-block rounded-full px-7 py-3 text-sm font-semibold ${styles}`}>
        {buttonLabel}
      </button>
      <dialog
        ref={ref}
        aria-label={title}
        onClick={(e) => e.target === ref.current && ref.current?.close()}
        className="m-auto w-[min(40rem,calc(100vw-2rem))] rounded-3xl bg-bg p-0 text-fg backdrop:bg-black/60 backdrop:backdrop-blur-sm"
      >
        <div className="p-6 sm:p-10">
          <div className="flex items-start justify-between gap-6">
            <h2 className="font-display text-3xl leading-tight md:text-4xl">{title}</h2>
            <button
              type="button"
              onClick={() => ref.current?.close()}
              aria-label={form.labels.close}
              className="grid size-10 shrink-0 place-items-center rounded-full border border-line hover:border-fg"
            >
              <svg viewBox="0 0 12 12" className="size-3" aria-hidden>
                <path d="M2 2l8 8M10 2l-8 8" stroke="currentColor" strokeWidth="1.6" />
              </svg>
            </button>
          </div>
          {intro && <p className="mt-3 text-muted">{intro}</p>}
          <div className="mt-8">
            <InquiryForm {...form} onSent={() => track("form_submit", form.kind)} />
          </div>
        </div>
      </dialog>
    </>
  );
}
