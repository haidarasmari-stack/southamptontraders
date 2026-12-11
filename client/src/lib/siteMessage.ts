/** Sends a contact message or profile report to the site owner (see server/siteMessages.ts). */
export async function sendSiteMessage(body: Record<string, unknown>): Promise<void> {
  const response = await fetch("/api/site-message", {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify(body),
  });
  if (!response.ok) {
    const error = await response.json().catch(() => null) as { message?: string } | null;
    throw new Error(error?.message || "Your message could not be sent. Please try again later.");
  }
}
