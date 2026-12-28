import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
// @ts-expect-error plain ESM build script without type declarations
import { contentSourcesForPath, TOOL_PAGES } from "../scripts/sitemap-lastmod.mjs";
import { freeTools } from "../client/src/data/freeTools";
import { addMonths, buildAcknowledgement, buildFollowUp, buildNotices, emptyFollowUp, emptyNoticeInput, followUpProblems, noticeMonths, noticeProblems, noticeTimeline, parseDateInput } from "../client/src/lib/partyWall";
import { buildReply, emptyReplyInput, replyDates, replyProblems, type ReplyInput } from "../client/src/lib/partyWallReply";
import { checkPlanning, defaultPlanningInput, type PlanningInput } from "../client/src/lib/planningCheck";
import { lineTotal, nextNumber, quoteAsText, quoteTotals } from "../client/src/lib/quoteMaker";
import { buildMessages, normaliseReviewLink, whatsappLink } from "../client/src/lib/reviewRequest";
import { metaForPath } from "../client/src/lib/seo";
import { checkSnippet, displayUrl, snippetScore, suggestTitle, truncateForPreview } from "../client/src/lib/snippetCheck";

const root = path.resolve(import.meta.dirname, "..");
const toolPaths = ["/free-tools/", ...freeTools.map((tool) => tool.path)];

describe("free tool pages", () => {
  it("are routed, prerendered and have their own short title and description", () => {
    const app = fs.readFileSync(path.join(root, "client/src/App.tsx"), "utf8");
    const prerender = fs.readFileSync(path.join(root, "scripts/prerender.mjs"), "utf8");
    const titles = new Set<string>();
    for (const toolPath of toolPaths) {
      expect(app, toolPath).toContain(`path="${toolPath}"`);
      expect(prerender, toolPath).toContain(`"${toolPath}"`);
      const meta = metaForPath(toolPath);
      expect(meta.path).toBe(toolPath);
      expect(meta.title.length, toolPath).toBeLessThanOrEqual(60);
      expect(meta.description.length, toolPath).toBeLessThanOrEqual(160);
      titles.add(meta.title);
    }
    expect(titles.size).toBe(toolPaths.length);
  });

  it("are indexable, apart from the project brief, and have sitemap lastmod sources that exist", () => {
    for (const toolPath of toolPaths) {
      const meta = metaForPath(toolPath);
      if (toolPath === "/project-brief/") { expect(meta.noindex).toBe(true); continue; }
      expect(meta.noindex, toolPath).toBeFalsy();
      const sources: string[] = contentSourcesForPath(toolPath);
      expect(sources.length, toolPath).toBeGreaterThan(0);
      for (const source of sources) expect(fs.existsSync(path.join(root, source)), source).toBe(true);
    }
    expect(Object.keys(TOOL_PAGES).length).toBe(toolPaths.length - 2);
  });

  it("list a source file that exists for every tool on the hub", () => {
    for (const tool of freeTools) expect(fs.existsSync(path.join(root, tool.source)), tool.source).toBe(true);
  });
});

describe("party wall notice generator", () => {
  it("uses 2 months when any work is to a shared wall, otherwise 1 month", () => {
    expect(noticeMonths(["line-of-junction"])).toBe(1);
    expect(noticeMonths(["adjacent-excavation", "party-structure"])).toBe(2);
    expect(noticeMonths([])).toBe(0);
  });

  it("adds calendar months and keeps to the end of shorter months", () => {
    const end = addMonths(new Date(2027, 0, 31), 1);
    expect([end.getFullYear(), end.getMonth(), end.getDate()]).toEqual([2027, 1, 28]);
  });

  it("works out the reply, start and lapse dates", () => {
    const timeline = noticeTimeline(new Date(2026, 11, 10), ["party-structure"])!;
    expect(timeline.replyBy.getDate()).toBe(23); // 14 days, counting the day of service as day one
    expect([timeline.earliestStart.getMonth(), timeline.earliestStart.getDate()]).toEqual([1, 10]);
    expect(timeline.lapses.getFullYear()).toBe(2027);
  });

  it("rejects invalid dates", () => {
    expect(parseDateInput("2026-02-30")).toBeUndefined();
    expect(parseDateInput("not a date")).toBeUndefined();
  });

  it("flags a start date inside the notice period and missing details", () => {
    const problems = noticeProblems({ ...emptyNoticeInput, types: ["party-structure"], serveDate: "2026-12-10", startDate: "2027-01-10" });
    expect(problems.some((problem) => problem.includes("too early"))).toBe(true);
    expect(problems.some((problem) => problem.includes("neighbour's name"))).toBe(true);
  });

  it("writes one notice per type, quoting the right section, plus a reply slip", () => {
    const input = { ...emptyNoticeInput, types: ["party-structure", "adjacent-excavation"] as const, ownerNames: "A Owner", ownerAddress: "1 Road", neighbourNames: "B Neighbour", neighbourAddress: "3 Road", workDescription: "a loft conversion", serveDate: "2026-12-10", startDate: "2027-02-15", excavationDepth: "1 metre" };
    const notices = buildNotices({ ...input, types: [...input.types] });
    expect(notices.map((notice) => notice.id)).toEqual(["party-structure", "adjacent-excavation"]);
    expect(notices[0].text).toContain("section 3");
    expect(notices[0].text).toContain("two months");
    expect(notices[1].text).toContain("section 6");
    expect(notices[1].text).toContain("1 metre");
    expect(noticeProblems({ ...input, types: [...input.types] })).toEqual([]);
    expect(buildAcknowledgement({ ...input, types: [...input.types] })).toContain("B Neighbour");
  });
});

describe("party wall silence and follow-up", () => {
  const base = { ...emptyNoticeInput, ownerNames: "A Owner", ownerAddress: "1 Road", neighbourNames: "B Neighbour", neighbourAddress: "3 Road", serveDate: "2026-12-10" };

  it("does not treat silence as a dispute for a wall wholly on the owner's land", () => {
    const [wall] = buildNotices({ ...base, types: ["line-of-junction"] });
    expect(wall.text).toContain("do not need your consent");
    expect(wall.text).not.toContain("a dispute is treated as having arisen");
    expect(buildNotices({ ...base, types: ["party-structure"] })[0].text).toContain("a dispute is treated as having arisen");
    const slip = buildAcknowledgement({ ...base, types: ["line-of-junction"] });
    expect(slip).toContain("no objection");
    expect(slip).not.toContain("I/we do not consent");
  });

  it("requires plans with an excavation notice", () => {
    const wants = (types: typeof base.types, drawingsEnclosed: boolean) => noticeProblems({ ...base, types, drawingsEnclosed }).some((problem) => problem.includes("plans and sections"));
    expect(wants(["adjacent-excavation"], false)).toBe(true);
    expect(wants(["adjacent-excavation"], true)).toBe(false);
    expect(wants(["party-structure"], false)).toBe(false);
  });

  it("asks for a surveyor within 10 days, only once the 14 days have passed", () => {
    const input = { ...base, types: ["party-structure" as const, "line-of-junction" as const] };
    const followUp = { ...emptyFollowUp, surveyor: "C Surveyor", date: "2026-12-24" };
    expect(followUpProblems(input, followUp)).toEqual([]);
    expect(followUpProblems(input, { ...followUp, date: "2026-12-23" })[0]).toContain("24 December 2026");
    const text = buildFollowUp(input, followUp);
    expect(text).toContain("2 January 2027");
    expect(text).toContain("section 3");
    expect(text).not.toContain("section 1)");
    expect(buildFollowUp({ ...base, types: ["line-of-junction"] }, followUp)).toBe("");
  });
});

describe("party wall notice reply", () => {
  const reply = (patch: Partial<ReplyInput>): ReplyInput => ({ ...emptyReplyInput, yourNames: "B Neighbour", yourAddress: "3 Road", ownerNames: "A Owner", ownerAddress: "1 Road", noticeDate: "2026-12-09", receivedDate: "2026-12-10", ...patch });

  it("works out the reply and counter-notice deadlines", () => {
    const dates = replyDates(reply({ types: ["party-structure"] }))!;
    expect([dates.replyBy.getMonth(), dates.replyBy.getDate()]).toEqual([11, 23]);
    expect([dates.counterNoticeBy!.getMonth(), dates.counterNoticeBy!.getDate()]).toEqual([0, 9]);
    expect(replyDates(reply({ types: ["adjacent-excavation"] }))!.counterNoticeBy).toBeUndefined();
  });

  it("writes consent, requests and refusals", () => {
    const consent = buildReply(reply({ types: ["party-structure"], answer: "consent" }));
    expect(consent).toContain("I/we consent to the work");
    const requests = buildReply(reply({ types: ["party-structure"], answer: "consent-requests", requests: ["condition"], otherRequests: "No work on Sundays" }));
    expect(requests).toContain("record of the condition");
    expect(requests).toContain("No work on Sundays");
    const refuse = buildReply(reply({ types: ["adjacent-excavation"], answer: "own-surveyor", surveyor: "D Surveyor" }));
    expect(refuse).toContain("do not consent");
    expect(refuse).toContain("D Surveyor");
  });

  it("never claims consent is needed for a wall wholly on the builder's land", () => {
    expect(buildReply(reply({ types: ["wall-own-land"], answer: "consent" }))).toContain("no objection");
    expect(buildReply(reply({ types: ["wall-own-land"], answer: "own-surveyor" }))).toContain("object to the wall");
    expect(buildReply(reply({ types: ["wall-astride"], answer: "agreed-surveyor" }))).toContain("wholly on your own land");
  });

  it("asks for a surveyor only when refusing a notice that leads to one", () => {
    const asks = (patch: Partial<ReplyInput>) => replyProblems(reply(patch)).some((problem) => problem.includes("surveyor"));
    expect(asks({ types: ["party-structure"], answer: "own-surveyor" })).toBe(true);
    expect(asks({ types: ["party-structure"], answer: "consent" })).toBe(false);
    expect(asks({ types: ["wall-astride"], answer: "own-surveyor" })).toBe(false);
  });
});

describe("planning permission checker", () => {
  const check = (patch: Partial<PlanningInput>) => checkPlanning({ ...defaultPlanningInput, ...patch }).verdict;

  it("applies the rear extension depth limits", () => {
    expect(check({ propertyType: "semi", depth: 3 })).toBe("likely-pd");
    expect(check({ propertyType: "semi", depth: 5 })).toBe("prior-approval");
    expect(check({ propertyType: "detached", depth: 4 })).toBe("likely-pd");
    expect(check({ propertyType: "semi", depth: 7 })).toBe("needs-permission");
    expect(check({ propertyType: "semi", depth: 5, designations: ["conservation"] })).toBe("needs-permission");
  });

  it("says flats need permission and unknowns need checking", () => {
    expect(check({ propertyType: "flat" })).toBe("needs-permission");
    expect(check({ designations: ["unsure"] })).toBe("check-council");
  });

  it("applies the loft volume, front dormer and protected area rules", () => {
    expect(check({ project: "loft", propertyType: "terraced", loftVolume: 40 })).toBe("likely-pd");
    expect(check({ project: "loft", propertyType: "terraced", loftVolume: 45 })).toBe("needs-permission");
    expect(check({ project: "loft", propertyType: "semi", loftVolume: 45 })).toBe("likely-pd");
    expect(check({ project: "loft", dormerFacesRoad: "yes" })).toBe("needs-permission");
    expect(check({ project: "loft", designations: ["national-park"] })).toBe("needs-permission");
  });

  it("applies the side, two-storey and porch rules", () => {
    expect(check({ project: "side", sideStoreys: 1, height: 3.5, overHalfWidth: "no" })).toBe("likely-pd");
    expect(check({ project: "side", sideStoreys: 2 })).toBe("needs-permission");
    expect(check({ project: "rear-double", depth: 3, boundaryClear: "yes" })).toBe("likely-pd");
    expect(check({ project: "rear-double", depth: 3, boundaryClear: "no" })).toBe("needs-permission");
    expect(check({ project: "porch", porchArea: 3, height: 3, boundaryClear: "yes" })).toBe("likely-pd");
    expect(check({ project: "porch", porchArea: 4, height: 3, boundaryClear: "yes" })).toBe("needs-permission");
  });
});

describe("quote and invoice maker", () => {
  it("adds VAT and a deposit without rounding drift", () => {
    const items = [{ id: 1, description: "Labour", quantity: 3, unitPrice: 33.33 }, { id: 2, description: "Materials", quantity: 1, unitPrice: 0.1 }];
    expect(lineTotal(items[0])).toBe(99.99);
    const totals = quoteTotals({ items, vatRate: 20, depositPercent: 25 });
    expect(totals).toEqual({ subtotal: 100.09, vat: 20.02, total: 120.11, deposit: 30.03, balance: 90.08 });
  });

  it("ignores bad numbers and clamps the deposit", () => {
    expect(quoteTotals({ items: [{ id: 1, description: "", quantity: Number.NaN, unitPrice: 10 }], vatRate: 0, depositPercent: 150 }).total).toBe(0);
    expect(quoteTotals({ items: [{ id: 1, description: "", quantity: 1, unitPrice: 10 }], vatRate: 0, depositPercent: 150 }).deposit).toBe(10);
  });

  it("increments document numbers", () => {
    expect(nextNumber("INV-009")).toBe("INV-010");
    expect(nextNumber("Q-99")).toBe("Q-100");
    expect(nextNumber("ABC")).toBe("ABC-2");
  });

  it("writes a text version", () => {
    const text = quoteAsText({ kind: "invoice", number: "INV-001", date: "", untilDate: "", businessName: "Smith Roofing", businessDetails: "", vatNumber: "", customerName: "Sam", customerAddress: "", jobAddress: "", items: [{ id: 1, description: "Retile roof", quantity: 1, unitPrice: 4000 }], vatRate: 20, depositPercent: 0, notes: "", paymentDetails: "Sort code 00-00-00" });
    expect(text).toContain("INVOICE INV-001");
    expect(text).toContain("£4,800.00");
    expect(text).toContain("Sort code 00-00-00");
  });
});

describe("Google search preview tool", () => {
  const input = { title: "Roofer in Eastleigh | Free Quotes | Smith Roofing", description: "Smith Roofing is a local roofer in Eastleigh. Call 023 8000 0000 for a free, no-obligation quote on repairs and new roofs.", url: "www.smithroofing.co.uk/roofing/", businessName: "Smith Roofing Ltd", town: "Eastleigh", trade: "roofer" };

  it("scores a good listing highly and a generic one low", () => {
    expect(snippetScore(checkSnippet(input))).toBe(100);
    expect(snippetScore(checkSnippet({ ...input, title: "HOME", description: "" }))).toBeLessThan(40);
  });

  it("previews URLs and long text the way Google shows them", () => {
    expect(displayUrl(input.url)).toBe("smithroofing.co.uk › roofing");
    const cut = truncateForPreview("word ".repeat(30), 60);
    expect(cut.length).toBeLessThanOrEqual(62);
    expect(cut.endsWith("…")).toBe(true);
  });

  it("suggests a title within 60 characters", () => {
    expect(suggestTitle({ businessName: "A Very Long Business Name Building Contractors Limited", town: "Southampton", trade: "builder" }).length).toBeLessThanOrEqual(60);
  });
});

describe("review request message maker", () => {
  it("accepts review links with or without https", () => {
    expect(normaliseReviewLink("g.page/r/abc")).toBe("https://g.page/r/abc");
    expect(normaliseReviewLink("javascript:alert(1)")).toBeUndefined();
    expect(normaliseReviewLink("hello")).toBeUndefined();
  });

  it("asks every customer for an honest review, without conditions or rewards", () => {
    for (const tone of ["friendly", "formal"] as const) {
      const messages = buildMessages({ businessName: "Smith Roofing", senderName: "Dan", customerName: "Sam", job: "new roof", reviewLink: "g.page/r/abc", tone });
      const all = `${messages.sms} ${messages.emailBody} ${messages.reminder}`;
      expect(all).toContain("https://g.page/r/abc");
      expect(all).not.toMatch(/if you (were|are) happy|discount|voucher|prize/i);
    }
  });

  it("encodes messages for WhatsApp", () => {
    expect(whatsappLink("Hi & thanks")).toBe("https://wa.me/?text=Hi%20%26%20thanks");
  });
});
