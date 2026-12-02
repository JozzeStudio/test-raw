// Investment content, from the owner's pages (public/media/images/invest 1.png and invest 2.png).
// Copy is kept as supplied. Figures and terms must be confirmed by RAW Idea before launch.

export type Offering = {
  kind: string;
  amount: string;
  headline: string;
  points: string[];
  featured?: boolean;
};

export const offerings: Offering[] = [
  {
    kind: "Certificates",
    amount: "EUR 1,000",
    headline: "6% to 9% annual cumulative preferred dividend.",
    points: [
      "Denomination of EUR 0.01. Minimum participation of EUR 1,000.00.",
      "The investment is fixed for the first year, and thereafter tradable per calendar quarter.",
      "The return is paid out in 4 equal installments at the end of each calendar quarter.",
      "Interim tradable, costs amount to up to 3% of the nominal value upon active mediation.",
      "Safely follow your participation in our online environment.",
      "Subscription costs up to 2% of the nominal value.",
    ],
  },
  {
    kind: "Bonds",
    amount: "EUR 100,000",
    headline: "Return remuneration of 8% for a term of 3 years and 9.25% for a term of 5 years.",
    points: [
      "Denomination of EUR 0.01. Minimum participation of EUR 100,000.",
      "The minimum term is 3 or 5 years, after which it can be cancelled every 2 calendar quarters.",
      "The return is paid out in 4 equal installments at the end of each calendar quarter.",
      "Interim tradable, costs amount to up to 3% of the nominal value upon active mediation.",
      "Safely follow your participation in our online environment.",
      "No registration fees.",
    ],
  },
  {
    kind: "Invest immediately",
    amount: "EUR 500,000",
    headline: "Fixed return of up to 7% per year.",
    points: [
      "Minimum participation of EUR 500,000.",
      "Pledge on the printer.",
      "The minimum duration will be determined after consultation.",
      "Safely follow your participation in our online environment.",
      "No registration fees.",
    ],
    featured: true,
  },
];

export const investmentNotes = [
  "Your investment is deployed across five main areas: developing and operating 3D printing and/or milling machines and improving these technologies with advanced software; developing other innovative technologies and software capabilities; developing new digital platforms and business models within our group; financing daily operations and start-up costs; and fulfilling other obligations arising from the investment. As we grow, you share in our success and receive an attractive fixed return.",
  "Investing always involves risks. Your investment may be lost entirely, and past performance offers no guarantee of future results. These investment opportunities are intended for investors with knowledge of investing in SMEs. The RAW Idea certificates are certificates of cumulative preferred shares. Key risks include competition from other new companies in the same sector, resource allocation, and dependence on key employees. You can find the information document (with attachments) in your personal account environment. You can consult and download it there at any time.",
];

export type Reason = { title: string; paragraphs: string[]; featured?: boolean };

export const reasons: Reason[] = [
  {
    title: "Objectives",
    paragraphs: [
      "Join our mission to revolutionize manufacturing with additive manufacturing. At RAW Idea, we push the boundaries of industrial 3D printing and create sustainable, custom solutions that reshape industries.",
      "Your investment helps us scale up digital manufacturing, optimize 3D printing technology, and enter new markets. As we grow, you benefit from our success and receive dividends as soon as we generate a profit.",
    ],
  },
  {
    title: "Circular & scalable",
    paragraphs: [
      "The production chain runs on recycled polymers (including PETG, HDPE, and PPGF) and an integrated workflow of robotic 3D printing, scanning, and milling. This reduces waste and CO₂ emissions and enables reuse at the end of the life cycle; at the same time, the digital factory can be scaled up across multiple hubs (Rotterdam, Arnhem) with real-time monitoring and automated processes. This creates efficient, repeatable production that grows with demand.",
    ],
  },
  {
    title: "Broad application = broader market",
    paragraphs: [
      "From maritime products (luxury sloops/Tanaruz) to architecture (facade components), interior design (custom furniture), and lifestyle/music: the same technology serves multiple markets. This spreads commercial opportunities and accelerates lead times from design to finished product, using strong, durable materials suitable for intensive use both indoors and outdoors.",
    ],
    featured: true,
  },
];

export const investorTypes = [
  { value: "certificates", label: "Certificates (from EUR 1,000)" },
  { value: "bonds", label: "Bonds (from EUR 100,000)" },
  { value: "direct", label: "Invest immediately (from EUR 500,000)" },
  { value: "unsure", label: "Not sure yet" },
];
