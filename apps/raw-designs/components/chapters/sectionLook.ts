import type { CreditId } from "@/content/credits";

export type Slug = "interior" | "decoration" | "office";

// Each section owns one colour and one symbol everywhere (see marks in components/Marks.tsx).
export const look: Record<
  Slug,
  {
    field: string;
    colour: string;
    tone: string;
    shape: string;
    button: string;
    photo: string;
    credit: CreditId;
    // Small text can't reach 4.5:1 on the brand red, so the red section shows its plate inverted.
    plate: { field: string; plate: string; object: string; tone: string };
    art: string;
  }
> = {
  interior: {
    field: "bg-red text-coal",
    colour: "var(--raw-red)",
    tone: "bg-[#a93522] text-cream hover:bg-cream hover:text-coal",
    shape: "polygon(25% 0, 75% 0, 100% 50%, 75% 100%, 25% 100%, 0 50%)",
    button: "polygon(10% 0, 90% 0, 100% 50%, 90% 100%, 10% 100%, 0 50%)",
    photo: "/media/chapters/windsor-chair.jpg",
    credit: "windsorChair",
    plate: { field: "bg-cream text-coal", plate: "bg-red", object: "#f1e8d4", tone: "bg-[#e3d8c0] text-coal hover:bg-coal hover:text-cream" },
    art: "#f1e8d4",
  },
  decoration: {
    field: "bg-green text-cream",
    colour: "#2f7a4a",
    tone: "bg-[#1b4a2c] text-cream hover:bg-cream hover:text-coal",
    shape: "ellipse(50% 38% at 50% 50%)",
    button: "ellipse(50% 50% at 50% 50%)",
    photo: "/media/chapters/ceramic-vase.jpg",
    credit: "ceramicVase",
    plate: { field: "bg-green text-cream", plate: "bg-cream", object: "#2f7a4a", tone: "bg-[#1b4a2c] text-cream hover:bg-cream hover:text-coal" },
    art: "#f1e8d4",
  },
  office: {
    field: "bg-blue text-cream",
    colour: "var(--raw-blue)",
    tone: "bg-[#213f88] text-cream hover:bg-cream hover:text-coal",
    shape: "polygon(50% 12%, 100% 50%, 50% 88%, 0 50%)",
    button: "polygon(0 50%, 14% 0, 86% 0, 100% 50%, 86% 100%, 14% 100%)",
    photo: "/media/chapters/writing-desk.jpg",
    credit: "writingDesk",
    plate: { field: "bg-blue text-cream", plate: "bg-cream", object: "var(--raw-blue)", tone: "bg-[#213f88] text-cream hover:bg-cream hover:text-coal" },
    art: "#f1e8d4",
  },
};
