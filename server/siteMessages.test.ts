import { afterEach, describe, expect, it, vi } from "vitest";
import { submitSiteMessage } from "./siteMessages";
import { googleReviewsUrl, reviewLinks } from "../client/src/components/ReviewsElsewhere";

afterEach(() => vi.unstubAllGlobals());

const env = { RESEND_API_KEY: "re_test", OWNER_EMAIL: "owner@example.test" };

describe("contact messages and profile reports", () => {
  it("emails a contact message to the owner with the sender as reply-to", async () => {
    const send = vi.fn().mockResolvedValue(new Response("{}", { status: 200 }));
    vi.stubGlobal("fetch", send);
    await expect(submitSiteMessage({ kind: "contact", name: "Sam Example", email: "sam@example.test", subject: "A question", message: "Do you list roofers in Totton?" }, "198.51.100.40", env)).resolves.toEqual({ success: true });
    expect(send).toHaveBeenCalledOnce();
    const body = JSON.parse(send.mock.calls[0][1].body);
    expect(body.to).toEqual(["owner@example.test"]);
    expect(body.reply_to ?? body.replyTo).toBe("sam@example.test");
    expect(body.subject).toContain("A question");
  });

  it("emails a profile report naming the profile and reason", async () => {
    const send = vi.fn().mockResolvedValue(new Response("{}", { status: 200 }));
    vi.stubGlobal("fetch", send);
    await submitSiteMessage({ kind: "profile-report", profilePath: "/plumber/example-plumbing/", reason: "Business has closed", details: "Shut in November." }, "198.51.100.41", env);
    const body = JSON.parse(send.mock.calls[0][1].body);
    expect(body.text).toContain("https://southamptontraders.co.uk/plumber/example-plumbing/");
    expect(body.text).toContain("Business has closed");
  });

  it("rejects bad input and profile paths that are not on this site", async () => {
    await expect(submitSiteMessage({ kind: "contact", name: "S", email: "nope", subject: "", message: "" }, "198.51.100.42", env)).rejects.toMatchObject({ code: "BAD_REQUEST" });
    await expect(submitSiteMessage({ kind: "profile-report", profilePath: "https://evil.test/", reason: "Other" }, "198.51.100.42", env)).rejects.toMatchObject({ code: "BAD_REQUEST" });
  });

  it("drops honeypot submissions without sending", async () => {
    const send = vi.fn();
    vi.stubGlobal("fetch", send);
    await expect(submitSiteMessage({ kind: "contact", name: "Bot", email: "bot@example.test", subject: "Hi", message: "Buy links now please", honeypot: "x" }, "198.51.100.43", env)).resolves.toEqual({ success: true });
    expect(send).not.toHaveBeenCalled();
  });

  it("rate limits repeated messages from one connection", async () => {
    vi.stubGlobal("fetch", vi.fn().mockImplementation(async () => new Response("{}", { status: 200 })));
    const message = { kind: "contact", name: "Sam Example", email: "sam@example.test", subject: "Again", message: "Another message to test limits." };
    for (let i = 0; i < 5; i += 1) await submitSiteMessage(message, "198.51.100.44", env);
    await expect(submitSiteMessage(message, "198.51.100.44", env)).rejects.toMatchObject({ code: "TOO_MANY_REQUESTS" });
  });

  it("reports a delivery failure instead of claiming success", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response("no", { status: 500 })));
    await expect(submitSiteMessage({ kind: "contact", name: "Sam Example", email: "sam@example.test", subject: "Hello", message: "Is anyone there?" }, "198.51.100.45", env)).rejects.toMatchObject({ code: "INTERNAL_SERVER_ERROR" });
  });
});

describe("review links on profiles", () => {
  it("links review-site sources and always adds a Google Maps search, without copying scores", () => {
    const links = reviewLinks("Example Plumbing Ltd", "SO15 1AA", [
      { href: "https://find-a-company.service.gov.uk/company/123" },
      { href: "https://trustedtraders.which.co.uk/businesses/example" },
      { href: "https://www.checkatrade.com/trades/example" },
    ]);
    expect(links.map((link) => link.label)).toEqual(["Its Which? Trusted Traders page", "Its Checkatrade page", "Google reviews (search on Google Maps)"]);
    expect(links.at(-1)?.href).toBe(googleReviewsUrl("Example Plumbing Ltd", "SO15 1AA"));
    expect(googleReviewsUrl("A & B Builders", "Romsey")).toBe("https://www.google.com/maps/search/?api=1&query=A%20%26%20B%20Builders%20Romsey");
  });
});
