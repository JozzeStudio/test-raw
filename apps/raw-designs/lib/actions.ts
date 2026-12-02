"use server";

export type ContactState = {
  status: "idle" | "error" | "success";
  error?: string;
};

// Stub: validates only. Connect to email or helpdesk later.
export async function submitContact(_prev: ContactState, formData: FormData): Promise<ContactState> {
  const email = String(formData.get("email") ?? "").trim();
  const message = String(formData.get("message") ?? "").trim();
  if (!/^\S+@\S+\.\S+$/.test(email) || !message) {
    return { status: "error", error: "We need an email and a message." };
  }
  console.log("[contact stub]", { email, message });
  return { status: "success" };
}
