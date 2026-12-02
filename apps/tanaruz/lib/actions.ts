"use server";

import { getDictionary } from "./locale";

export type InquiryState = {
  status: "idle" | "error" | "success";
  errors?: Partial<Record<"name" | "email", string>>;
};

// Stub: validates only. Rentals, sales and shipyard leads get real handling later.
export async function submitInquiry(_prev: InquiryState, formData: FormData): Promise<InquiryState> {
  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();

  const { dict } = await getDictionary();
  const errors: InquiryState["errors"] = {};
  if (!name) errors.name = dict.form.errName;
  if (!/^\S+@\S+\.\S+$/.test(email)) errors.email = dict.form.errEmail;
  if (Object.keys(errors).length > 0) return { status: "error", errors };

  console.log("[inquiry stub]", Object.fromEntries(formData));
  return { status: "success" };
}
