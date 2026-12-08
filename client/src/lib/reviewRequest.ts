/**
 * Review request message maker for tradespeople. Builds a short text, WhatsApp message and email asking a
 * customer for a review. The wording asks every customer for an honest review, never only happy ones, in line
 * with Google's review policy, with share links. Nothing is sent by the site: links open the trader's own
 * apps. Pure functions only.
 */

export type Tone = "friendly" | "formal";

export type ReviewInput = { businessName: string; senderName: string; customerName: string; job: string; reviewLink: string; tone: Tone };

export const emptyReviewInput: ReviewInput = { businessName: "", senderName: "", customerName: "", job: "", reviewLink: "", tone: "friendly" };

/** Accepts an https link, adding https:// if it was left off. Returns undefined for anything that is not a web address. */
export function normaliseReviewLink(value: string) {
  const trimmed = value.trim();
  if (!trimmed) return undefined;
  const candidate = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
  try {
    const url = new URL(candidate);
    if (url.protocol !== "https:" && url.protocol !== "http:") return undefined;
    if (!url.hostname.includes(".")) return undefined;
    return url.toString();
  } catch {
    return undefined;
  }
}

const or = (value: string, fallback: string) => value.trim() || fallback;

export function buildMessages(input: ReviewInput) {
  const link = normaliseReviewLink(input.reviewLink) ?? "[your review link]";
  const business = or(input.businessName, "[business name]");
  const sender = or(input.senderName, business);
  const customer = input.customerName.trim();
  const job = input.job.trim();
  const jobPhrase = job ? ` with your ${job}` : "";

  if (input.tone === "formal") {
    const greeting = customer ? `Dear ${customer},` : "Hello,";
    return {
      sms: `${greeting.replace(/,$/, "")}, thank you for choosing ${business}. We would be grateful if you could leave a short review of our work: ${link} Many thanks, ${sender}`,
      emailSubject: `Thank you from ${business}`,
      emailBody: [
        greeting,
        "",
        `Thank you for choosing ${business}${job ? ` for your ${job}` : ""}. We hope you are pleased with the finished work.`,
        "",
        `If you have a moment, we would be very grateful if you could leave a short review. It helps other homeowners find a builder they can trust, and takes about a minute:`,
        link,
        "",
        "If anything is not right, please reply to this email and we will put it right.",
        "",
        "Kind regards,",
        sender,
      ].join("\n"),
      reminder: `${greeting.replace(/,$/, "")}, a gentle reminder from ${business}: if you have a minute, a short review would help us a great deal: ${link} Thank you, ${sender}`,
    };
  }

  const hi = customer ? `Hi ${customer}` : "Hi";
  return {
    sms: `${hi}, thanks again for choosing ${business}! Hope you're enjoying the finished job. Would you mind leaving us a quick review? ${link} Thanks, ${sender}`,
    emailSubject: `Thanks from ${business} – quick favour?`,
    emailBody: [
      `${hi},`,
      "",
      `Thanks again for choosing ${business}. We really enjoyed working${jobPhrase ? ` on your ${job}` : " with you"}, and hope you're happy with how it turned out.`,
      "",
      "Could I ask a quick favour? Reviews make a huge difference to a small local business like ours, so it would mean a lot if you could leave a few honest words here:",
      link,
      "",
      "And if anything isn't quite right, just reply and let me know.",
      "",
      "Thanks,",
      sender,
    ].join("\n"),
    reminder: `${hi}, just a quick nudge from ${business} – if you get a minute, a short review would really help us out: ${link} Thanks!`,
  };
}

export function smsLink(text: string) {
  return `sms:?&body=${encodeURIComponent(text)}`;
}

export function whatsappLink(text: string) {
  return `https://wa.me/?text=${encodeURIComponent(text)}`;
}

export function mailtoLink(subject: string, body: string) {
  return `mailto:?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
