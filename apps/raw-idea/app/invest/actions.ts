"use server";

export type InvestState = {
  status: "idle" | "error" | "success";
  errors?: Partial<Record<"name" | "email", string>>;
};

// Stub: validates and logs only. Wire to email/CRM before launch.
export async function registerInterest(_prev: InvestState, formData: FormData): Promise<InvestState> {
  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();

  const errors: InvestState["errors"] = {};
  if (!name) errors.name = "Tell us your name.";
  if (!/^\S+@\S+\.\S+$/.test(email)) errors.email = "Enter a valid email address.";
  if (Object.keys(errors).length > 0) return { status: "error", errors };

  console.log("[invest stub]", {
    name,
    email,
    organisation: formData.get("organisation"),
    type: formData.get("type"),
    message: formData.get("message"),
  });
  return { status: "success" };
}
