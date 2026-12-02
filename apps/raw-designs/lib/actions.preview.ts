// Stand-in for lib/actions.ts in the GitHub Pages preview build (aliased in next.config.ts).
// Pages serves static files only, so there is no server to receive the form.
import type { ContactState } from "./actions";

export type { ContactState };

export async function submitContact(): Promise<ContactState> {
  return { status: "error", error: "Forms are off in this preview." };
}
