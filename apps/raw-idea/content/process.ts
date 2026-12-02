// The quotation journey. Change the rates or the copy here and every page follows.
export const engineeringRate = 200;
// The engineering session: a 1 to 1.5 hour meeting, booked through the link in the first response.
export const sessionFee = 99;
export const currency = "EUR";

export function euros(amount: number) {
  return new Intl.NumberFormat("en-NL", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(amount);
}

// How the discount works, in one sentence. Used wherever the deduction is explained.
export const deductionLine = `Everything you pay before the print, the ${euros(sessionFee)} session and the engineering hours, comes off the price of the print.`;

export type Have = "part" | "idea";

export type Stage = {
  what: string;
  detail?: string;
  value: string;
};

export type Leg = {
  heading: string;
  stages: Stage[];
};

// Printed as one slip: what happens, and what it takes.
export const journey: Leg[] = [
  {
    heading: "Day one",
    stages: [
      {
        what: "Fill in the project form",
        detail: "Describe the work. Add a drawing, an image or a CAD file if you have one.",
        value: "Takes 10 min",
      },
    ],
  },
  {
    heading: "You have a CAD file already",
    stages: [
      {
        what: "CAD file check",
        detail: "We make the changes it needs. Any engineering time is agreed by email, with the print quotation.",
        value: "Fast track",
      },
    ],
  },
  {
    heading: "You have an idea",
    stages: [
      {
        what: "First response",
        detail: "By email: our questions, what to expect, and a link to book the engineering session.",
        value: "Free",
      },
      {
        what: "Engineering session",
        detail: "A 1 to 1.5 hour meeting. We plan the part and estimate the engineering hours to develop and test it.",
        value: euros(sessionFee),
      },
      {
        what: "Engineering hours",
        detail: "We develop and test the part. Any test prints are covered by these hours.",
        value: `${euros(engineeringRate)}/hr`,
      },
      {
        what: "Final quotation meeting",
        detail: "We go through the part, the changes that make it printable, and the price of a part or a batch.",
        value: "Included",
      },
    ],
  },
  {
    heading: "Production",
    stages: [
      { what: "We print, check and ship", value: "Per quote" },
      { what: "What you paid so far", detail: "The session and the engineering hours come off the print.", value: "Deducted" },
    ],
  },
];

export const journeyResult = { what: "A finished part, engineered and warranted", value: "At your door" };

export type PriceGroup = {
  name: string;
  items: { name: string; note: string; price: string }[];
};

export const prices: PriceGroup[] = [
  {
    name: "Talk",
    items: [
      { name: "First response", note: "By email: our questions, and what to expect if we go ahead.", price: "Free" },
      { name: "CAD file check", note: "When you have a CAD file already. Changes agreed by email.", price: "Free" },
    ],
  },
  {
    name: "Engineer",
    items: [
      { name: "Engineering session", note: "A 1 to 1.5 hour meeting to plan the part and estimate the hours.", price: euros(sessionFee) },
      {
        name: "Engineering hours",
        note: "Developing and testing the part. Test prints are covered.",
        price: `${euros(engineeringRate)}/hr`,
      },
      { name: "Final quotation meeting", note: "The finished design, its changes and the print price.", price: "Included" },
    ],
  },
  {
    name: "Build",
    items: [
      { name: "One part or a batch", note: "Material, print time and finishing.", price: "Quoted" },
      { name: "Shipping", note: "To your door, packed for the part.", price: "Quoted" },
      { name: "What you paid so far", note: "The session and the engineering hours come off the print.", price: "Deducted" },
    ],
  },
];

export type StageName = "Discovery" | "Drafting" | "Producing";

// The stage line above the process. Discovery sits over step 01, Drafting over the middle steps, Producing over the last.
export const stageLine: StageName[] = ["Discovery", "Drafting", "Producing"];

export type Step = {
  stage: StageName;
  path: "Everyone" | "CAD file" | "Idea";
  // Each path counts its own steps: both have a step 02, so the number is set per card.
  number: string;
  tag: string;
  title: string;
  body: string;
  value: string;
};

// The process of work, one card per step. Everyone starts with the project form and ends with execution.
// Between them, an idea takes steps 02 to 04 (first response, engineering session, final quotation);
// a CAD file takes one step 02 and goes straight on to production.
export const steps: Step[] = [
  {
    path: "Everyone",
    stage: "Discovery",
    number: "Step 01",
    tag: "Gathering info",
    title: "Tell us your project",
    body: "Fill in the project form. Describe the work. Add a drawing, an image or a CAD file if you have one.",
    value: "Takes 10 min",
  },
  {
    path: "CAD file",
    stage: "Drafting",
    number: "Step 02",
    tag: "A developed idea",
    title: "You have a CAD file already",
    body: "Your part is already drawn, so it sits close to the last stage. We check the file and make the changes it needs. Any engineering time is agreed by email first, together with the print quotation.",
    value: "Fast track",
  },
  {
    path: "Idea",
    stage: "Drafting",
    number: "Step 02",
    tag: "An idea",
    title: "First response",
    body: "We review your project form and answer by email: any questions we still have, what to expect if we go ahead, and a link to book the engineering session.",
    value: "Free",
  },
  {
    path: "Idea",
    stage: "Drafting",
    number: "Step 03",
    tag: "The strategy",
    title: "Engineering session",
    body: "We meet for 1 to 1.5 hours to go through everything the part needs, and estimate the engineering hours to develop and test it. Any test prints are covered by those hours.",
    value: `${euros(sessionFee)} + ${euros(engineeringRate)}/hr`,
  },
  {
    path: "Idea",
    stage: "Drafting",
    number: "Step 04",
    tag: "Authorization",
    title: "Final quotation",
    body: "We meet again to go through the part we developed and the changes that make it printable, and quote the print: one part or a batch.",
    value: "Included",
  },
  {
    path: "Everyone",
    stage: "Producing",
    number: "Last step",
    tag: "Execution",
    title: "Print and ship",
    body: "Agree and pay, and we print, check and ship. What you paid so far, the session and the engineering hours, comes off the print price.",
    value: "All deducted",
  },
];
