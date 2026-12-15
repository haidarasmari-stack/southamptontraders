import { describe, expect, it } from "vitest";
import { getBuilder } from "../client/src/data/catalog";
import { buildBuilderProfileJsonLd } from "../client/src/data/jsonld";
import { getProfileDetails, profileDetailSlugs, TRADE_BODIES } from "../client/src/data/profileDetails";

describe("profile details from company websites", () => {
  it("only covers listed builders and records a source and check date", () => {
    expect(profileDetailSlugs().length).toBeGreaterThan(0);
    for (const slug of profileDetailSlugs()) {
      const builder = getBuilder(slug);
      expect(builder, slug).toBeDefined();
      const details = getProfileDetails(slug)!;
      expect(details.areas.length, slug).toBeGreaterThan(0);
      expect(details.source.startsWith("https://"), slug).toBe(true);
      expect(details.checked).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      for (const body of details.bodies) expect(TRADE_BODIES[body.key], `${slug} ${body.key}`).toBeDefined();
    }
  });

  it("links covered places to our area pages where we have one", () => {
    const areas = getProfileDetails("a-class-construction-southern-ltd")!.areas;
    expect(areas.find((area) => area.name === "Eastleigh")?.locationSlug).toBe("eastleigh");
    expect(areas.find((area) => area.name === "North Baddesley")?.locationSlug).toBeUndefined();
  });

  it("adds areaServed and memberOf to the business structured data", () => {
    const data = buildBuilderProfileJsonLd(getBuilder("m-g-webber-building-and-construction-limited")!, "https://southamptontraders.co.uk/builder/m-g-webber-building-and-construction-limited/");
    const json = JSON.stringify(data);
    expect(json).toContain("Romsey");
    expect(json).toContain("Federation of Master Builders");
    expect(json).toContain("TrustMark");
  });
});

describe("builder listed dates", () => {
  it("are ISO dates for builders that exist", async () => {
    const { builders } = await import("../client/src/data/catalog");
    const { builderListedDate } = await import("../client/src/data/profileDetails");
    const dated = builders.filter((builder) => builderListedDate(builder.slug));
    expect(dated.length).toBeGreaterThan(0);
    for (const builder of dated) expect(builderListedDate(builder.slug)).toMatch(/^\d{4}-\d{2}-\d{2}$/);
  });
});
