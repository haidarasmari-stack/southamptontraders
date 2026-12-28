import { describe, expect, it } from "vitest";
import { areaDetails } from "../client/src/data/pageContent";
import { faqsForLocation } from "../client/src/data/serviceGuidance";
import { estimateCost, formatPounds } from "../client/src/lib/extensionCost";
import { metaForPath } from "../client/src/lib/seo";
import { getLocation } from "../client/src/data/catalog";

const priorityAreas = ["totton", "romsey", "hedge-end", "southampton", "winchester", "eastleigh", "fareham", "new-forest"];

describe("area pages", () => {
  it.each(priorityAreas)("%s has a local guide, places, cost examples and extra FAQs", (slug) => {
    const detail = areaDetails[slug];
    expect(getLocation(slug)).toBeDefined();
    expect(detail?.points.length).toBeGreaterThanOrEqual(4);
    expect(detail?.places?.length).toBeGreaterThanOrEqual(5);
    expect(detail?.costExamples?.length).toBeGreaterThanOrEqual(3);
    expect(detail?.faqs?.length).toBeGreaterThanOrEqual(3);
  });

  it.each(priorityAreas)("%s shows its own FAQs with no duplicate questions", (slug) => {
    const questions = faqsForLocation(slug).map((faq) => faq.question);
    for (const faq of areaDetails[slug].faqs ?? []) expect(questions).toContain(faq.question);
    expect(new Set(questions).size).toBe(questions.length);
  });

  it.each(priorityAreas)("%s has sized, indexable metadata that mentions local costs", (slug) => {
    const meta = metaForPath(`/locations/${slug}/`);
    expect(meta.noindex).toBeFalsy();
    expect(meta.title.length).toBeLessThanOrEqual(60);
    expect(meta.description.length).toBeLessThanOrEqual(160);
    expect(meta.description).toContain("Typical local costs");
  });

  it("cost figures quoted in FAQ answers match the cost calculator", () => {
    const quoted: Array<[string, "single-storey", number]> = [["totton", "single-storey", 15], ["romsey", "single-storey", 20], ["hedge-end", "single-storey", 15], ["southampton", "single-storey", 15], ["winchester", "single-storey", 20], ["eastleigh", "single-storey", 15], ["fareham", "single-storey", 15], ["new-forest", "single-storey", 20]];
    for (const [slug, projectType, area] of quoted) {
      const total = estimateCost({ projectType, finish: "standard", area, locationSlug: slug, kitchen: false, bathroom: false, fees: true, includeVat: false }).total;
      const costFaq = areaDetails[slug].faqs?.find((faq) => faq.question.includes("cost"));
      expect(costFaq?.answer).toContain(`${formatPounds(total.low)} to ${formatPounds(total.high)}`);
    }
  });
});
