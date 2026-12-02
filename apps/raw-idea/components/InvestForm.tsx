"use client";

import { useActionState } from "react";
import { registerInterest, type InvestState } from "@/app/invest/actions";
import { investorTypes } from "@/content/invest";

const initialState: InvestState = { status: "idle" };

const inputClass =
  "mt-2 w-full rounded-xl border-2 border-line bg-bg px-4 py-3 text-body font-normal outline-none transition-colors focus:border-fg";

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return <p className="mt-2 text-small font-semibold text-[#a3260b]">{message}</p>;
}

export function InvestForm() {
  const [state, formAction, pending] = useActionState(registerInterest, initialState);

  if (state.status === "success") {
    return (
      <div role="status" className="rounded-card bg-fg p-8 text-surface">
        <h3 className="text-sub">Thank you. We&apos;ll be in touch.</h3>
        <p className="mt-4 max-w-[44ch]">We send you the information document and get in touch to set up a call.</p>
      </div>
    );
  }

  return (
    <form action={formAction} noValidate className="grid gap-6">
      <label className="block font-bold">
        Name
        <input name="name" autoComplete="name" className={inputClass} />
        <FieldError message={state.errors?.name} />
      </label>
      <label className="block font-bold">
        Email
        <input name="email" type="email" autoComplete="email" className={inputClass} />
        <FieldError message={state.errors?.email} />
      </label>
      <label className="block font-bold">
        Organisation <span className="font-normal text-muted">(optional)</span>
        <input name="organisation" autoComplete="organization" className={inputClass} />
      </label>
      <label className="block font-bold">
        I am interested in
        <select name="type" className={inputClass} defaultValue="certificates">
          {investorTypes.map((type) => (
            <option key={type.value} value={type.value}>
              {type.label}
            </option>
          ))}
        </select>
      </label>
      <label className="block font-bold">
        Anything we should know? <span className="font-normal text-muted">(optional)</span>
        <textarea name="message" rows={3} className={inputClass} />
      </label>
      <div>
        <button type="submit" disabled={pending} className="btn btn-ink disabled:opacity-60">
          <span className="btn-dot" aria-hidden="true">→</span>
          {pending ? "Sending…" : "Register interest"}
        </button>
      </div>
    </form>
  );
}
