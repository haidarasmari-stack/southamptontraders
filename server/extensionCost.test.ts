import { describe, expect, it } from "vitest";
import { locations } from "../client/src/data/catalog";
import { briefScopeFor, clampArea, estimateCost, type EstimateInput, finishes, projectTypes } from "../client/src/lib/extensionCost";
import { metaForPath } from "../client/src/lib/seo";

const base: EstimateInput = { projectType: "single-storey", finish: "standard", area: 25, locationSlug: "southampton", kitchen: false, bathroom: false, fees: false, includeVat: false };

describe("extension cost calculator", () => {
  it("is an indexable page with its own title", () => {
    const meta = metaForPath("/extension-cost-calculator/");
    expect(meta.path).toBe("/extension-cost-calculator/");
    expect(meta.noindex).toBeFalsy();
    expect(meta.title.length).toBeLessThanOrEqual(60);
    expect(meta.description.length).toBeLessThanOrEqual(160);
  });

  it("multiplies area by the per m² rate", () => {
    expect(estimateCost(base).total).toEqual({ low: 55000, high: 70000 });
  });

  it("adds extras, fees and VAT in order", () => {
    const estimate = estimateCost({ ...base, kitchen: true, fees: true, includeVat: true });
    // build 55,000–70,000 + kitchen 12,000–20,000 = 67,000–90,000; fees 10–15%; VAT 20%.
    expect(estimate.fees).toEqual({ low: 6500, high: 13500 });
    expect(estimate.total).toEqual({ low: 88500, high: 124000 });
    expect(estimate.contingency).toEqual({ low: 9000, high: 12500 });
  });

  it("applies the Winchester and New Forest allowance only there", () => {
    expect(estimateCost({ ...base, locationSlug: "winchester" }).build).toEqual({ low: 58000, high: 73500 });
    expect(estimateCost({ ...base, locationSlug: "eastleigh" }).uplift).toBe(0);
  });

  it("keeps every range sensible", () => {
    for (const type of projectTypes) {
      expect(locations.length).toBeGreaterThan(0);
      let previousHigh = 0;
      for (const finish of finishes) {
        const rate = type.rates[finish.id];
        expect(rate.low).toBeLessThan(rate.high);
        expect(rate.high).toBeGreaterThan(previousHigh);
        previousHigh = rate.high;
      }
    }
  });

  it("clamps the area to the slider range", () => {
    expect(clampArea(3)).toBe(10);
    expect(clampArea(500)).toBe(60);
    expect(clampArea(Number.NaN)).toBe(25);
  });

  it("writes a short scope for the project brief", () => {
    const input = { ...base, bathroom: true };
    const scope = briefScopeFor(input, estimateCost(input));
    expect(scope).toContain("Single-storey rear extension, about 25 m², standard finish.");
    expect(scope).toContain("Include a new bathroom or WC.");
    expect(scope).toContain("plus VAT");
    expect(scope.length).toBeLessThanOrEqual(700);
  });
});
