declare global {
  interface Window {
    __qscEvents: object[];
    gtag?: (...a: unknown[]) => void;
    dataLayer: unknown[];
  }
}
export function event(name: string, data = {}) {
  (window.__qscEvents ??= []).push({ event: name, ...data });
  if (name === "tool_start") return;
  try {
    window.gtag?.("event", name, data);
  } catch {
    // A blocked analytics hook must never interrupt chart edits or downloads.
  }
}
