import { afterEach, describe, expect, it, vi } from "vitest";
import entries from "../client/src/data/claimed-updates.json";
import { BANNED_JOB_WORDS, formatJobMonth, getClaimedUpdate, reviewSiteFor, type ClaimedUpdate } from "../client/src/data/claimedUpdates";
import { listingOptions } from "../client/src/pages/ClaimListing";
import { submitSiteMessage } from "./siteMessages";

afterEach(() => vi.unstubAllGlobals());

const env = { RESEND_API_KEY: "re_test", OWNER_EMAIL: "owner@example.test" };
const today = new Date().toISOString().slice(0, 10);
const update = {
  kind: "business-update",
  profilePath: "/plumbers/example-plumbing/",
  name: "Sam Example",
  role: "Owner",
  email: "sam@exampleplumbing.test",
  reviewLinks: ["https://uk.trustpilot.com/review/exampleplumbing.co.uk", "https://maps.app.goo.gl/AbCdEf123"],
  jobs: [{ month: "2026-11", area: "Shirley, SO15", work: "Replaced a combi boiler and two radiators" }],
  consent: true,
};

describe("claimed business updates: published data", () => {
  const paths = new Set(listingOptions().map((option) => option.path));
  for (const [path, entry] of Object.entries(entries as Record<string, ClaimedUpdate>)) {
    it(`${path} follows the rules`, () => {
      expect(paths.has(path)).toBe(true);
      expect(entry.confirmedOn).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(entry.confirmedOn <= today).toBe(true);
      for (const link of entry.reviewLinks ?? []) {
        expect(reviewSiteFor(link.href), link.href).toBeDefined();
        expect(link.addedOn <= today).toBe(true);
      }
      for (const job of entry.jobs ?? []) {
        expect(job.month).toMatch(/^20\d\d-(0[1-9]|1[0-2])$/);
        expect(job.month <= today.slice(0, 7)).toBe(true);
        expect(job.area.length).toBeLessThanOrEqual(60);
        expect(job.work.length).toBeLessThanOrEqual(200);
        expect(job.work).not.toMatch(BANNED_JOB_WORDS);
        if (job.link) expect(job.link.startsWith("https://")).toBe(true);
      }
      expect((entry.reviewLinks?.length ?? 0) + (entry.jobs?.length ?? 0)).toBeGreaterThan(0);
    });
  }

  it("returns nothing for a profile that has not been claimed", () => {
    expect(getClaimedUpdate("/builder/not-a-real-profile/")).toBeUndefined();
  });
});

describe("review sites a business can link to", () => {
  it("accepts review pages on known sites over https only", () => {
    expect(reviewSiteFor("https://www.google.com/maps/place/Example+Ltd")?.label).toBe("Google");
    expect(reviewSiteFor("https://maps.app.goo.gl/AbCdEf123")?.label).toBe("Google");
    expect(reviewSiteFor("https://uk.trustpilot.com/review/example.co.uk")?.label).toBe("Trustpilot");
    expect(reviewSiteFor("https://www.checkatrade.com/trades/example")?.label).toBe("Checkatrade");
    expect(reviewSiteFor("http://www.checkatrade.com/trades/example")).toBeUndefined();
    expect(reviewSiteFor("https://www.google.com/?q=example")).toBeUndefined();
    expect(reviewSiteFor("https://checkatrade.com.evil.test/")).toBeUndefined();
    expect(reviewSiteFor("https://example-builders.co.uk/reviews")).toBeUndefined();
  });

  it("formats job months for display", () => {
    expect(formatJobMonth("2026-11")).toBe("November 2026");
  });
});

describe("business update form", () => {
  it("emails the owner the links and jobs with checking instructions", async () => {
    const send = vi.fn().mockResolvedValue(new Response("{}", { status: 200 }));
    vi.stubGlobal("fetch", send);
    await expect(submitSiteMessage(update, "198.51.100.60", env)).resolves.toEqual({ success: true });
    const body = JSON.parse(send.mock.calls[0][1].body);
    expect(body.subject).toBe("Business update: /plumbers/example-plumbing/");
    expect(body.reply_to).toBe("sam@exampleplumbing.test");
    expect(body.text).toContain("Trustpilot: https://uk.trustpilot.com/review/exampleplumbing.co.uk");
    expect(body.text).toContain("Google: https://maps.app.goo.gl/AbCdEf123");
    expect(body.text).toContain("2026-11, Shirley, SO15: Replaced a combi boiler");
    expect(body.text).toContain("never star scores");
  });

  it("rejects links that are not review sites, rating talk in jobs, empty updates and missing consent", async () => {
    await expect(submitSiteMessage({ ...update, reviewLinks: ["https://example-plumbing.test/reviews"] }, "198.51.100.61", env)).rejects.toMatchObject({ code: "BAD_REQUEST" });
    await expect(submitSiteMessage({ ...update, jobs: [{ month: "2026-11", area: "SO15", work: "Boiler swap, customer gave us 5 stars" }] }, "198.51.100.61", env)).rejects.toMatchObject({ code: "BAD_REQUEST" });
    await expect(submitSiteMessage({ ...update, reviewLinks: [], jobs: [] }, "198.51.100.61", env)).rejects.toMatchObject({ code: "BAD_REQUEST" });
    await expect(submitSiteMessage({ ...update, consent: false }, "198.51.100.61", env)).rejects.toMatchObject({ code: "BAD_REQUEST" });
    await expect(submitSiteMessage({ ...update, profilePath: "https://evil.test/" }, "198.51.100.61", env)).rejects.toMatchObject({ code: "BAD_REQUEST" });
  });
});
