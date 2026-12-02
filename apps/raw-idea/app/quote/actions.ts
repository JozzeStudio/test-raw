"use server";

import { ALLOWED_EXTENSIONS, MAX_FILE_MB } from "@/content/quote";

type Field =
  | "firstName"
  | "surname"
  | "email"
  | "phone"
  | "description"
  | "orderType"
  | "quantity"
  | "files"
  | "colour"
  | "terms";

export type QuoteState = {
  status: "idle" | "error" | "success";
  errors?: Partial<Record<Field, string>>;
};

// Stub: validates and logs only. Wire to email/CRM and file storage when the ticket flow is decided.
export async function submitQuote(_prev: QuoteState, formData: FormData): Promise<QuoteState> {
  const text = (name: string) => String(formData.get(name) ?? "").trim();

  const firstName = text("firstName");
  const surname = text("surname");
  const email = text("email");
  const phone = text("phone");
  const description = text("description");
  const orderType = text("orderType");
  const quantity = Number(text("quantity"));
  const material = text("material");
  const colourChoice = text("colour");
  const colour = text("colourValue");
  const postProcessing = text("postProcessing");
  const files = formData.getAll("files").filter((item): item is File => item instanceof File && item.size > 0);

  const errors: QuoteState["errors"] = {};
  if (!firstName) errors.firstName = "Enter your first name.";
  if (!surname) errors.surname = "Enter your surname.";
  if (!/^\S+@\S+\.\S+$/.test(email)) errors.email = "Enter a valid business email address.";
  if (phone.replace(/[^\d]/g, "").length < 8) errors.phone = "Enter a phone number we can call.";
  if (description.length < 20) errors.description = "Describe the component in at least 20 characters.";
  if (orderType !== "one-time" && orderType !== "series") errors.orderType = "Choose one-time or series.";
  if (!Number.isInteger(quantity) || quantity < 1) errors.quantity = "Enter a quantity of 1 or more.";
  if (files.length === 0) {
    errors.files = "Upload at least one file.";
  } else {
    const wrong = files.find((file) => !ALLOWED_EXTENSIONS.includes(file.name.split(".").pop()?.toLowerCase() ?? ""));
    const tooBig = files.reduce((total, file) => total + file.size, 0) > MAX_FILE_MB * 1024 * 1024;
    if (wrong) errors.files = `${wrong.name} is not an allowed file type.`;
    else if (tooBig) errors.files = `Files can be up to ${MAX_FILE_MB} MB in total.`;
  }
  if (colourChoice === "preferred" && !colour) errors.colour = "Tell us the colour you want.";
  if (formData.get("terms") !== "on") errors.terms = "Accept the terms and conditions to continue.";

  if (Object.keys(errors).length > 0) return { status: "error", errors };

  console.log("[quote stub]", {
    firstName,
    surname,
    email,
    phone,
    description,
    orderType,
    quantity,
    material: material || "no-preference",
    colour: colourChoice === "preferred" ? colour : "no-preference",
    postProcessing: postProcessing || "not-necessary",
    files: files.map((file) => ({ name: file.name, size: file.size })),
  });
  return { status: "success" };
}
