// Conversion events. Pushed to window.dataLayer, which Google Tag Manager (or any analytics tag) reads,
// and dispatched as a "tz:track" DOM event for anything else listening. No tag is installed yet.
export type TrackEvent = "form_open" | "form_submit";

export function track(event: TrackEvent, form: string) {
  if (typeof window === "undefined") return;
  const w = window as unknown as { dataLayer?: Record<string, unknown>[] };
  w.dataLayer = w.dataLayer ?? [];
  w.dataLayer.push({ event: `tz_${event}`, form });
  window.dispatchEvent(new CustomEvent("tz:track", { detail: { event, form } }));
}
