"use client";

import { useActionState } from "react";
import { submitContact, type ContactState } from "@/lib/actions";

const initialState: ContactState = { status: "idle" };

// The GitHub Pages preview has no server to send the form to (see lib/actions.preview.ts).
const preview = process.env.NEXT_PUBLIC_STATIC_PREVIEW === "1";

// "Three-cell bar": the contact form as one bar of filled cells (email, message, send).
// Uses the contact server action in lib/actions.ts, which still only validates and logs.
const cell =
  "h-full w-full bg-[#3359b3] px-5 text-center text-[18px] text-cream placeholder:text-cream/90 outline-none transition-colors focus:bg-cream focus:text-coal focus:placeholder:text-coal/70";

export function ContactBar() {
  const [state, formAction, pending] = useActionState(submitContact, initialState);

  if (state.status === "success") {
    return <p className="wordmark text-[32px] md:text-[44px]">Message sent. We&apos;ll be in touch.</p>;
  }

  return (
    <form action={formAction} noValidate>
      <div className="grid gap-2 md:grid-cols-3">
        <label className="block h-[60px] md:h-24">
          <span className="sr-only">Your email</span>
          <input name="email" type="email" autoComplete="email" placeholder="Your email" className={cell} />
        </label>
        <label className="block h-24">
          <span className="sr-only">Your message</span>
          <textarea name="message" rows={2} placeholder="What's it about?" className={`${cell} resize-none py-[34px] leading-[28px]`} />
        </label>
        <button
          type="submit"
          disabled={pending || preview}
          className="wordmark h-[60px] bg-cream text-2xl text-coal transition-colors hover:bg-mustard disabled:opacity-60 md:h-24"
        >
          {pending ? "Sending…" : "Send"}
        </button>
      </div>
      {preview && <p className="mt-3 text-[16px] font-semibold text-mustard">Forms are off in this preview.</p>}
      {state.error && !preview && <p className="mt-3 text-[16px] font-semibold text-mustard">{state.error}</p>}
      <div className="mt-3 grid gap-1 text-[14px] md:grid-cols-3 md:gap-2">
        <p>We only use your email to reply.</p>
        <p className="hidden md:block" />
        <p>Custom orders and odd questions welcome.</p>
      </div>
    </form>
  );
}
