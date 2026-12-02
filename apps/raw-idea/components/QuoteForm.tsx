"use client";

import { startTransition, useActionState, useRef, useState } from "react";
import { submitQuote, type QuoteState } from "@/app/quote/actions";
import { ALLOWED_EXTENSIONS, ALLOWED_LABEL, MAX_FILE_MB, materialOptions, quoteCopy } from "@/content/quote";
import { Logo } from "./Logo";

/*
  The quotation form, built from the owner's design (public/media/images/printing form.png).
  Submits through onSubmit + a transition rather than the form action prop, so nothing the
  visitor typed or attached is cleared when a field needs fixing.
*/

const initialState: QuoteState = { status: "idle" };

const field =
  "mt-2 w-full rounded-full bg-bg px-5 py-3 text-body outline-none ring-2 ring-transparent transition-shadow placeholder:text-muted/70 focus:ring-fg";

function Required() {
  return (
    <span className="text-[#c0392b]" aria-hidden="true">
      {" "}
      *
    </span>
  );
}

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-2 text-small font-semibold text-[#a3260b]">
      {message}
    </p>
  );
}

export function QuoteForm({ headingLevel = "h2" }: { headingLevel?: "h1" | "h2" }) {
  const [state, formAction, pending] = useActionState(submitQuote, initialState);
  const [orderType, setOrderType] = useState<"one-time" | "series">("one-time");
  const [quantity, setQuantity] = useState(1);
  const [colour, setColour] = useState<"none" | "preferred">("none");
  const [files, setFiles] = useState<File[]>([]);
  const [dragging, setDragging] = useState(false);
  const fileInput = useRef<HTMLInputElement>(null);
  const Heading = headingLevel;
  const errors = state.errors ?? {};

  const takeFiles = (list: FileList | null) => {
    if (!list) return;
    setFiles(Array.from(list));
  };

  if (state.status === "success") {
    return (
      <div role="status" className="py-6 text-center">
        <Logo size={44} className="justify-center" />
        <Heading className="mt-6 text-title">{quoteCopy.thanksTitle}</Heading>
        <p className="mx-auto mt-4 max-w-[52ch]">{quoteCopy.thanksBody}</p>
      </div>
    );
  }

  return (
    <form
      noValidate
      onSubmit={(event) => {
        event.preventDefault();
        const data = new FormData(event.currentTarget);
        startTransition(() => formAction(data));
      }}
      className="mx-auto max-w-[880px]"
    >
      <header className="text-center">
        <Logo size={44} className="justify-center" />
        <Heading className="mt-6 text-sub uppercase md:text-[clamp(1.75rem,3vw,2.5rem)]">{quoteCopy.title}</Heading>
        <p className="mt-3">{quoteCopy.intro}</p>
      </header>

      {/* Your details */}
      <fieldset className="mt-10">
        <legend className="text-body font-bold">Your details</legend>
        <div className="mt-4 grid gap-5 md:grid-cols-2">
          <label className="block">
            First name
            <Required />
            <input
              name="firstName"
              autoComplete="given-name"
              placeholder="First name"
              aria-invalid={!!errors.firstName}
              aria-describedby="err-firstName"
              className={field}
            />
            <FieldError id="err-firstName" message={errors.firstName} />
          </label>
          <label className="block">
            Surname
            <Required />
            <input
              name="surname"
              autoComplete="family-name"
              placeholder="Surname"
              aria-invalid={!!errors.surname}
              aria-describedby="err-surname"
              className={field}
            />
            <FieldError id="err-surname" message={errors.surname} />
          </label>
          <label className="block">
            Business email address
            <Required />
            <input
              name="email"
              type="email"
              autoComplete="email"
              placeholder="name@company.nl"
              aria-invalid={!!errors.email}
              aria-describedby="err-email"
              className={field}
            />
            <FieldError id="err-email" message={errors.email} />
          </label>
          <label className="block">
            Phone number
            <Required />
            <input
              name="phone"
              type="tel"
              autoComplete="tel"
              placeholder="+31"
              aria-invalid={!!errors.phone}
              aria-describedby="err-phone"
              className={field}
            />
            <FieldError id="err-phone" message={errors.phone} />
          </label>
        </div>
      </fieldset>

      {/* Your project */}
      <fieldset className="mt-10">
        <legend className="text-body font-bold">Your project</legend>

        <label className="mt-4 block">
          Project description
          <Required />
          <textarea
            name="description"
            rows={4}
            placeholder="Describe your component, what it is used for, important details, deadlines, or other things we need to know."
            aria-invalid={!!errors.description}
            aria-describedby="err-description"
            className={field.replace("rounded-full", "rounded-2xl")}
          />
          <FieldError id="err-description" message={errors.description} />
        </label>

        {/* Order type and quantity */}
        <div className="mt-6">
          <p id="order-type-label">
            Order type
            <Required />
          </p>
          <div
            role="radiogroup"
            aria-labelledby="order-type-label"
            className="mt-2 inline-flex rounded-full bg-fg p-1"
          >
            {(
              [
                ["one-time", "One-time"],
                ["series", "Series"],
              ] as const
            ).map(([value, label]) => (
              <label
                key={value}
                className="cursor-pointer rounded-full px-7 py-2.5 text-surface transition-colors has-checked:bg-accent has-checked:text-fg has-focus-visible:ring-2 has-focus-visible:ring-accent"
              >
                <input
                  type="radio"
                  name="orderType"
                  value={value}
                  checked={orderType === value}
                  onChange={() => setOrderType(value)}
                  className="sr-only"
                />
                {label}
              </label>
            ))}
          </div>
          <FieldError id="err-orderType" message={errors.orderType} />

          <div className="mt-4 inline-flex overflow-hidden rounded-xl border-2 border-fg">
            <button
              type="button"
              onClick={() => setQuantity((value) => Math.max(1, value - 1))}
              className="w-16 bg-[#6b6b6b] py-3 text-sub text-surface transition-colors hover:bg-fg"
              aria-label="One less"
            >
              −
            </button>
            <label className="sr-only" htmlFor="quantity">
              Quantity
            </label>
            <input
              id="quantity"
              name="quantity"
              type="number"
              min={1}
              value={quantity}
              onChange={(event) => setQuantity(Math.max(1, Math.round(Number(event.target.value) || 1)))}
              className="tabular w-24 bg-surface text-center outline-none"
            />
            <button
              type="button"
              onClick={() => setQuantity((value) => value + 1)}
              className="w-16 bg-accent py-3 text-sub text-fg transition-colors hover:bg-[#e4f78a]"
              aria-label="One more"
            >
              +
            </button>
          </div>
          <FieldError id="err-quantity" message={errors.quantity} />
        </div>

        {/* Files */}
        <div className="mt-8">
          <p id="files-label">
            Upload your file
            <Required />
          </p>
          <p className="mt-2 rounded-xl bg-accent px-4 py-3 text-small">
            <strong>Allowed file formats:</strong> {ALLOWED_LABEL}. Up to {MAX_FILE_MB} MB in total.
          </p>
          <label
            onDragOver={(event) => {
              event.preventDefault();
              setDragging(true);
            }}
            onDragLeave={() => setDragging(false)}
            onDrop={(event) => {
              event.preventDefault();
              setDragging(false);
              if (fileInput.current && event.dataTransfer.files.length) {
                fileInput.current.files = event.dataTransfer.files;
                takeFiles(event.dataTransfer.files);
              }
            }}
            className={`mt-3 flex cursor-pointer items-center justify-between gap-4 rounded-2xl border-2 border-dashed px-6 py-7 transition-colors has-focus-visible:ring-2 has-focus-visible:ring-fg ${
              dragging ? "border-fg bg-accent/40" : "border-line bg-surface/40"
            }`}
          >
            <span>
              {files.length === 0 ? (
                <>
                  Drag your file here or <span className="underline underline-offset-4">browse</span>
                </>
              ) : (
                <span className="block space-y-1">
                  {files.map((file) => (
                    <span key={file.name} className="block font-semibold">
                      {file.name}{" "}
                      <span className="font-normal text-muted">({(file.size / 1024 / 1024).toFixed(1)} MB)</span>
                    </span>
                  ))}
                </span>
              )}
            </span>
            <span aria-hidden="true" className="text-sub">
              ⤒
            </span>
            <input
              ref={fileInput}
              name="files"
              type="file"
              multiple
              accept={ALLOWED_EXTENSIONS.map((ext) => `.${ext}`).join(",")}
              aria-labelledby="files-label"
              aria-describedby="err-files"
              onChange={(event) => takeFiles(event.target.files)}
              className="sr-only"
            />
          </label>
          <FieldError id="err-files" message={errors.files} />
        </div>

        {/* Material */}
        <label className="mt-8 block">
          Material
          <span className="relative block">
            <select name="material" defaultValue="" className={`${field} appearance-none pr-12`}>
              {materialOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
            <span aria-hidden="true" className="pointer-events-none absolute top-1/2 right-5 mt-1 -translate-y-1/2">
              ⌄
            </span>
          </span>
        </label>

        {/* Colour */}
        <fieldset className="mt-8">
          <legend>Colour</legend>
          <div className="mt-3 space-y-2">
            {(
              [
                ["none", "No preference"],
                ["preferred", "Preferred color"],
              ] as const
            ).map(([value, label]) => (
              <label key={value} className="flex cursor-pointer items-center gap-3">
                <input
                  type="radio"
                  name="colour"
                  value={value}
                  checked={colour === value}
                  onChange={() => setColour(value)}
                  className="size-5 accent-[var(--raw-fg)]"
                />
                {label}
              </label>
            ))}
          </div>
          {colour === "preferred" && (
            <label className="mt-3 block max-w-md">
              <span className="sr-only">Your colour</span>
              <input
                name="colourValue"
                placeholder="For example RAL 9005, or matte black"
                aria-describedby="err-colour"
                className={field}
              />
            </label>
          )}
          <FieldError id="err-colour" message={errors.colour} />
        </fieldset>

        {/* Post-processing */}
        <fieldset className="mt-8">
          <legend>Is post-processing required?</legend>
          <div className="mt-3 space-y-2">
            {(
              [
                ["not-necessary", "Not necessary"],
                ["yes", "Yes"],
              ] as const
            ).map(([value, label]) => (
              <label key={value} className="flex cursor-pointer items-center gap-3">
                <input
                  type="radio"
                  name="postProcessing"
                  value={value}
                  defaultChecked={value === "not-necessary"}
                  className="size-5 accent-[var(--raw-fg)]"
                />
                {label}
              </label>
            ))}
          </div>
        </fieldset>
      </fieldset>

      {/* Terms and send */}
      <label className="mt-10 flex cursor-pointer items-start gap-3">
        <input
          type="checkbox"
          name="terms"
          aria-describedby="err-terms"
          className="mt-1 size-5 shrink-0 accent-[var(--raw-fg)]"
        />
        <span>
          I accept the{" "}
          <a href="/terms" className="underline underline-offset-4">
            terms and conditions
          </a>{" "}
          of RAW Idea.
          <Required />
        </span>
      </label>
      <FieldError id="err-terms" message={errors.terms} />

      <div className="mt-10 text-center">
        <button type="submit" disabled={pending} className="btn btn-ink min-h-14 px-10 disabled:opacity-60">
          {pending ? "Sending…" : "Request your quote"}
        </button>
        {state.status === "error" && (
          <p role="alert" className="mt-4 text-small font-semibold text-[#a3260b]">
            Some fields need a look. They are marked above.
          </p>
        )}
      </div>
    </form>
  );
}
