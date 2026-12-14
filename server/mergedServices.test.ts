import { describe, expect, it } from "vitest";
import { builders, getServiceAreaPages, services } from "../client/src/data/catalog";
import { getCatalogSecondaryProfiles, getCatalogTradeProfiles, mergedServiceRedirect } from "../client/src/data/trades";

describe("builder categories merged into trade pages", () => {
  it("301s the old builder category URLs to the trade pages", () => {
    expect(mergedServiceRedirect("/services/plumbing/")).toBe("/plumbers/");
    expect(mergedServiceRedirect("/services/plumbing")).toBe("/plumbers/");
    expect(mergedServiceRedirect("/services/electrical-services/")).toBe("/electricians/");
    expect(mergedServiceRedirect("/services/carpentry-and-joinery/")).toBe("/carpenters/");
    expect(mergedServiceRedirect("/services/plumbing/southampton/")).toBe("/plumbers/southampton/");
    expect(mergedServiceRedirect("/services/electrical-services/winchester/")).toBe("/electricians/winchester/");
    expect(mergedServiceRedirect("/services/plumbing/page/2/")).toBe("/plumbers/");
    expect(mergedServiceRedirect("/services/plumbing/southampton/page/2/")).toBe("/plumbers/southampton/");
    expect(mergedServiceRedirect("/services/plastering/")).toBe("/plasterers/");
    expect(mergedServiceRedirect("/services/plastering/page/3/")).toBe("/plasterers/");
  });

  it("sends an area with no trade town page to the trade hub", () => {
    expect(mergedServiceRedirect("/services/carpentry-and-joinery/totton/")).toBe("/carpenters/");
  });

  it("sends old plastering town pages to the plasterers town page, or the hub where there is none", () => {
    for (const area of ["southampton", "winchester", "eastleigh", "totton", "new-forest"]) {
      const target = mergedServiceRedirect(`/services/plastering/${area}/`);
      expect(target === `/plasterers/${area}/` || target === "/plasterers/", area).toBe(true);
    }
  });

  it("keeps a sponsored builder first among builders that also list plastering", () => {
    expect(getCatalogSecondaryProfiles("plasterers")[0]?.slug).toBe("solent-pro-builders");
  });

  it("leaves other paths alone", () => {
    expect(mergedServiceRedirect("/services/extensions/")).toBeNull();
    expect(mergedServiceRedirect("/services/loft-conversions/southampton/")).toBeNull();
    expect(mergedServiceRedirect("/plumbers/")).toBeNull();
  });

  it("no longer publishes builder pages for the merged categories", () => {
    const merged = ["plumbing", "electrical-services", "carpentry-and-joinery", "plastering"];
    expect(services.some((service) => merged.includes(service.slug))).toBe(false);
    expect(getServiceAreaPages().some((page) => merged.includes(page.service.slug))).toBe(false);
  });

  it("shows every builder that lists the work on the trade hub, main trade or not", () => {
    for (const [trade, slug] of [["plumbers", "plumbing"], ["electricians", "electrical-services"], ["carpenters", "carpentry-and-joinery"], ["plasterers", "plastering"]] as const) {
      const shown = new Set([...getCatalogTradeProfiles(trade), ...getCatalogSecondaryProfiles(trade)].map((builder) => builder.slug));
      for (const builder of builders.filter((item) => item.serviceSlugs.includes(slug))) expect(shown.has(builder.slug), builder.slug).toBe(true);
    }
  });
});
