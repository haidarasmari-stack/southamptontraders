type ContactClickType = "phone" | "company_website";

declare global {
  interface Window {
    plausible?: (eventName: string, options?: { props?: Record<string, string> }) => void;
  }
}

/** Count a contact hand-off without sending the builder identity or contact details. */
export function trackContactClick(type: ContactClickType) {
  if (typeof window === "undefined" || typeof window.plausible !== "function") return;
  window.plausible("Contact Click", { props: { contact_type: type } });
}
