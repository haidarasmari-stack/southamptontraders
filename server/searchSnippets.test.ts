import { describe, expect, it } from "vitest";
import { builders } from "../client/src/data/catalog";
import { buildBuilderProfileJsonLd } from "../client/src/data/jsonld";
import { districtInCoverage, metaForPath, profileLocality } from "../client/src/lib/seo";
import { faqsForService, southamptonBudget } from "../client/src/data/serviceGuidance";

describe("builder profile search snippets", () => {
  it("names C J Hoare's own village and gives its phone number", () => {
    const meta = metaForPath("/builder/c-j-hoare-limited/");
    expect(meta.title).toBe("C. J. Hoare Limited, Builder in Wickham | Phone & Services");
    expect(meta.description).toContain("Call 01329 836947");
    expect(meta.description).toContain("Wickham, Fareham (PO17)");
  });

  it("keeps every profile title and description within search result limits, with no duplicates", () => {
    const metas = builders.map((builder) => metaForPath(`/builder/${builder.slug}/`));
    for (const meta of metas) {
      expect(meta.title.length, meta.title).toBeLessThanOrEqual(60);
      expect(meta.description.length, meta.description).toBeLessThanOrEqual(160);
      expect(meta.title).not.toMatch(/review/i);
    }
    expect(new Set(metas.map((meta) => meta.title)).size).toBe(metas.length);
  });

  it("puts the phone number in the description whenever a profile has one", () => {
    for (const builder of builders.filter((item) => item.Phone_Number.trim())) {
      expect(metaForPath(`/builder/${builder.slug}/`).description).toContain(builder.Phone_Number);
    }
  });

  it("reads the locality from an address only when it is a place, not a street", () => {
    expect(profileLocality({ Primary_Location: "Fareham", Full_Address_Or_Postcode: "12a School Road, Wickham, Fareham, Hampshire, PO17 5AA" })).toBe("Wickham");
    expect(profileLocality({ Primary_Location: "Southampton", Full_Address_Or_Postcode: "Wimpson Lane, Southampton, Hampshire SO16 4QF" })).toBe("Southampton");
    expect(profileLocality({ Primary_Location: "Fareham", Full_Address_Or_Postcode: "Anchor House, Wicor Path, Fareham, Hampshire PO16 9QT" })).toBe("Fareham");
    expect(profileLocality({ Primary_Location: "Totton", Full_Address_Or_Postcode: "" })).toBe("Totton");
  });

  it("matches postcode districts to area coverage", () => {
    expect(districtInCoverage("SO16", "SO14–SO19")).toBe(true);
    expect(districtInCoverage("SO51", "SO14–SO19")).toBe(false);
    expect(districtInCoverage("SO53", "SO50, SO53")).toBe(true);
    expect(districtInCoverage("PO17", "PO14–PO17")).toBe(true);
  });

  it("uses the same title in structured data and gives a postal address", () => {
    const builder = builders.find((item) => item.slug === "c-j-hoare-limited")!;
    const graph = buildBuilderProfileJsonLd(builder, "https://southamptontraders.co.uk/builder/c-j-hoare-limited/")["@graph"];
    const page = graph.find((node) => node["@type"] === "WebPage") as Record<string, unknown>;
    const business = graph.find((node) => node["@type"] === "HomeAndConstructionBusiness") as Record<string, unknown>;
    expect(page.name).toBe(metaForPath("/builder/c-j-hoare-limited/").title);
    expect(business.address).toMatchObject({ "@type": "PostalAddress", addressLocality: "Wickham", postalCode: "PO17 5AA", addressCountry: "GB" });
  });
});

describe("head service pages", () => {
  it.each([
    ["extensions", "House Extension Builders in Southampton"],
    ["loft-conversions", "Loft Conversions in Southampton"],
    ["new-builds", "New Build Builders in Southampton"],
  ])("%s has a search-led title within 60 characters", (slug, start) => {
    const meta = metaForPath(`/services/${slug}/`);
    expect(meta.title.startsWith(start)).toBe(true);
    expect(meta.title.length).toBeLessThanOrEqual(60);
    expect(meta.description.length).toBeLessThanOrEqual(160);
  });

  it("quotes calculator prices in extension and loft descriptions and FAQs", () => {
    expect(metaForPath("/services/extensions/").description).toContain(southamptonBudget("single-storey", 15));
    expect(metaForPath("/services/loft-conversions/").description).toContain(southamptonBudget("loft-dormer", 25));
    expect(faqsForService("extensions")[0].question).toContain("cost");
    expect(faqsForService("loft-conversions")[0].answer).toContain(southamptonBudget("loft-dormer", 25));
  });
});

describe("party wall guide", () => {
  it("targets the 'party wall agreement' search", () => {
    const meta = metaForPath("/guides/party-wall-agreements/");
    expect(meta.title).toMatch(/^Party Wall Agreement/);
    expect(meta.title.length).toBeLessThanOrEqual(60);
    expect(meta.description.length).toBeLessThanOrEqual(160);
  });
});
