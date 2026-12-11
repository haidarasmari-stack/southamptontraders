import { TRPCError } from "@trpc/server";
import { z } from "zod";
import { deliverToOwner, type DeliveryEnv } from "./ownerDelivery";

/**
 * Messages from the public site to the owner: the contact form and the
 * "report a profile detail" form on every profile. Both are emailed to the
 * owner (Resend) and nothing is stored by the site.
 */
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;
const recentSubmissions = new Map<string, { count: number; resetAt: number }>();

export const REPORT_REASONS = ["Incorrect business information", "Incorrect contact details", "Business has closed", "This is my business", "Other"] as const;

const optionalEmail = z.preprocess(
  (value) => typeof value === "string" && value.trim() === "" ? undefined : value,
  z.string().trim().email().max(254).optional(),
);

const contactMessage = z.object({
  kind: z.literal("contact"),
  name: z.string().trim().min(2).max(100),
  email: z.string().trim().email().max(254),
  subject: z.string().trim().min(2).max(120),
  message: z.string().trim().min(10).max(2000),
  honeypot: z.string().max(300).optional(),
});

const profileReport = z.object({
  kind: z.literal("profile-report"),
  profilePath: z.string().trim().regex(/^\/[a-z0-9-]+\/[a-z0-9-]+\/$/).max(200),
  reason: z.enum(REPORT_REASONS),
  details: z.string().trim().max(1000).optional(),
  email: optionalEmail,
  honeypot: z.string().max(300).optional(),
});

export const siteMessageInput = z.discriminatedUnion("kind", [contactMessage, profileReport]);

function allowSubmission(ip: string, now = Date.now()): boolean {
  for (const [key, value] of recentSubmissions) {
    if (value.resetAt <= now) recentSubmissions.delete(key);
  }
  const current = recentSubmissions.get(ip);
  if (current && current.resetAt > now) {
    if (current.count >= RATE_LIMIT_MAX_REQUESTS) return false;
    current.count += 1;
  } else {
    recentSubmissions.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
  }
  if (recentSubmissions.size > 5000) {
    const oldestKey = recentSubmissions.keys().next().value;
    if (oldestKey) recentSubmissions.delete(oldestKey);
  }
  return true;
}

export function ownerMessageFor(input: z.infer<typeof siteMessageInput>) {
  if (input.kind === "contact") {
    return {
      title: `Contact form: ${input.subject}`,
      content: [`From: ${input.name} <${input.email}>`, `Subject: ${input.subject}`, "", input.message].join("\n"),
      replyTo: input.email,
    };
  }
  return {
    title: `Profile report: ${input.profilePath}`,
    content: [
      `Profile: https://southamptontraders.co.uk${input.profilePath}`,
      `Reason: ${input.reason}`,
      `Reply email: ${input.email || "Not provided"}`,
      "",
      input.details || "No further details given.",
    ].join("\n"),
    replyTo: input.email,
  };
}

export async function submitSiteMessage(value: unknown, ip: string, env?: DeliveryEnv) {
  const parsed = siteMessageInput.safeParse(value);
  if (!parsed.success) {
    throw new TRPCError({ code: "BAD_REQUEST", message: "Check the required fields and try again." });
  }
  const input = parsed.data;
  // Quietly discard obvious bot submissions without telling the caller.
  if (input.honeypot?.trim()) return { success: true } as const;
  if (!allowSubmission(ip || "unknown")) {
    throw new TRPCError({ code: "TOO_MANY_REQUESTS", message: "Too many messages from this connection. Please wait before trying again." });
  }
  const delivered = await deliverToOwner(ownerMessageFor(input), env);
  if (!delivered) {
    throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Your message could not be sent. Please try again later." });
  }
  return { success: true } as const;
}
