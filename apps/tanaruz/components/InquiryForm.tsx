"use client";

import { useActionState, useEffect } from "react";
import type { Dictionary } from "@/content/i18n";
import { submitInquiry, type InquiryState } from "@/lib/actions";

export type ExtraField = {
  name: string;
  label: string;
  type?: "text" | "date" | "number" | "textarea" | "select";
  options?: string[];
};

export type InquiryFormProps = {
  kind: "rent" | "buy" | "shipyard";
  submitLabel: string;
  successMessage: string;
  fields?: ExtraField[];
  labels: Dictionary["form"];
  // Called once when the server accepts the form (used for conversion tracking).
  onSent?: () => void;
};

const initialState: InquiryState = { status: "idle" };
const inputClass =
  "mt-2 w-full rounded-xl border border-line bg-surface px-4 py-3 outline-none focus:border-accent";

export function InquiryForm({ kind, submitLabel, successMessage, fields = [], labels, onSent }: InquiryFormProps) {
  const [state, formAction, pending] = useActionState(submitInquiry, initialState);
  const sent = state.status === "success";

  useEffect(() => {
    if (sent) onSent?.();
    // eslint-disable-next-line react-hooks/exhaustive-deps -- fire once per successful send
  }, [sent]);

  if (state.status === "success") {
    return (
      <div className="rounded-2xl bg-surface p-8">
        <p className="font-display text-3xl">{labels.done}</p>
        <p className="mt-2 text-muted">{successMessage}</p>
      </div>
    );
  }

  return (
    <form action={formAction} noValidate className="grid gap-5 md:grid-cols-2">
      <input type="hidden" name="kind" value={kind} />
      <label className="block text-sm">
        {labels.name}
        <input name="name" autoComplete="name" className={inputClass} />
        {state.errors?.name && <p className="mt-1 text-sm text-accent">{state.errors.name}</p>}
      </label>
      <label className="block text-sm">
        {labels.email}
        <input name="email" type="email" autoComplete="email" className={inputClass} />
        {state.errors?.email && <p className="mt-1 text-sm text-accent">{state.errors.email}</p>}
      </label>
      {fields.map((field) => (
        <label
          key={field.name}
          className={`block text-sm ${field.type === "textarea" ? "md:col-span-2" : ""}`}
        >
          {field.label}
          {field.type === "textarea" ? (
            <textarea name={field.name} rows={5} className={inputClass} />
          ) : field.type === "select" ? (
            <select name={field.name} className={inputClass}>
              {field.options?.map((option) => (
                <option key={option}>{option}</option>
              ))}
            </select>
          ) : (
            <input name={field.name} type={field.type ?? "text"} className={inputClass} />
          )}
        </label>
      ))}
      <div className="md:col-span-2">
        <button
          type="submit"
          disabled={pending}
          className="rounded-full bg-accent px-8 py-4 text-sm font-semibold text-accent-fg disabled:opacity-60"
        >
          {pending ? labels.sending : submitLabel}
        </button>
      </div>
    </form>
  );
}
