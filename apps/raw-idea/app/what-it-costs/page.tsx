import type { Metadata } from "next";
import { HoursCalculator } from "@/components/HoursCalculator";
import { PriceMenu } from "@/components/PriceMenu";
import { deductionLine, engineeringRate, euros, sessionFee } from "@/content/process";

export const metadata: Metadata = {
  title: "What it costs",
  description: `The first response is free. The engineering session is ${euros(sessionFee)}, engineering is ${euros(engineeringRate)} an hour, and everything you pay comes off your print.`,
};

const d = (i: number) => ({ "--i": i }) as React.CSSProperties;

export default function WhatItCostsPage() {
  return (
    <>
      {/* First screen: the hook. The calculator sits in view without scrolling. */}
      <section className="py-8 md:py-12 lg:py-14">
        <div className="frame grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h1 data-reveal className="text-display">
              What it <span className="mark">costs</span>
            </h1>
            <p data-reveal style={d(1)} className="mt-6 max-w-[40ch] text-sub leading-snug">
              You only pay before the print if we have to engineer your part. And whatever you pay then comes off the
              print.
            </p>
            <ul data-reveal style={d(2)} className="label mt-8 space-y-2 border-l-2 border-fg pl-5">
              <li>First response: free</li>
              <li>CAD file check: free</li>
              <li>Engineering session, 1 to 1.5 hours: {euros(sessionFee)}</li>
              <li>Engineering hours: {euros(engineeringRate)}/hr</li>
              <li>Final quotation meeting: included</li>
              <li>The session and the hours: deducted from the print</li>
            </ul>
          </div>
          <div data-reveal style={d(2)} className="lg:col-span-7">
            <HoursCalculator />
          </div>
        </div>
      </section>

      {/* The full list */}
      <section className="bg-ground py-[clamp(88px,11vw,180px)]">
        <div className="frame grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <h2 data-reveal className="text-title">
              Every price
            </h2>
            <p data-reveal style={d(1)} className="mt-6 max-w-[34ch]">
              What is free, what is billed, and what is quoted per part. No surprises after the quote.
            </p>
            <p data-reveal style={d(2)} className="mt-6 max-w-[34ch] font-semibold">
              {deductionLine}
            </p>
          </div>
          <div className="md:col-span-8">
            <PriceMenu />
          </div>
        </div>
      </section>
    </>
  );
}
