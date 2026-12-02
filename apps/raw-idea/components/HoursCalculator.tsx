"use client";

import { useState } from "react";
import { deductionLine, engineeringRate, euros, sessionFee } from "@/content/process";

// The live thing: set the engineering hours and see what you pay before the print (session plus hours)
// and that the same amount comes off the print.
// Without script the visitor still reads the rule and the example below.
export function HoursCalculator() {
  const [hours, setHours] = useState(3);
  const paid = sessionFee + hours * engineeringRate;

  const step = (delta: number) => setHours((current) => Math.min(40, Math.max(1, current + delta)));

  return (
    <div className="rounded-card bg-fg p-6 text-surface md:p-10">
      <h3 className="text-sub">Your engineering hours</h3>
      <p className="mt-3 max-w-[44ch] text-surface/80">
        Set the engineering hours we estimate in your session. Everything you pay before the print comes off it.
      </p>

      <div className="mt-8 flex items-center gap-3">
        <button
          type="button"
          onClick={() => step(-1)}
          className="btn btn-paper size-14 p-0 text-sub"
          aria-label="One hour less"
        >
          −
        </button>
        <label className="sr-only" htmlFor="hours">
          Engineering hours
        </label>
        <input
          id="hours"
          type="number"
          min={1}
          max={40}
          value={hours}
          onChange={(event) => {
            const value = Number(event.target.value);
            if (Number.isFinite(value)) setHours(Math.min(40, Math.max(1, Math.round(value))));
          }}
          className="tabular h-14 w-24 rounded-full bg-surface text-center font-display text-sub text-fg outline-none focus:bg-white"
        />
        <button
          type="button"
          onClick={() => step(1)}
          className="btn btn-paper size-14 p-0 text-sub"
          aria-label="One hour more"
        >
          +
        </button>
        <span className="label ml-1">{hours === 1 ? "hour" : "hours"}</span>
      </div>

      <dl className="mt-8 grid gap-3 sm:grid-cols-2" aria-live="polite">
        <div className="flex flex-col-reverse rounded-2xl bg-surface/10 p-5">
          <dd className="tabular mt-1 font-display text-title">{euros(paid)}</dd>
          <dt className="label text-surface/80">You pay before the print</dt>
        </div>
        <div className="flex flex-col-reverse rounded-2xl bg-accent p-5 text-fg">
          <dd className="tabular mt-1 font-display text-title">−{euros(paid)}</dd>
          <dt className="label">Off your print total</dt>
        </div>
      </dl>
      <p className="mt-5 text-small text-surface/80">
        {euros(sessionFee)} for the session plus {euros(engineeringRate)} an hour. {deductionLine}
      </p>
    </div>
  );
}
