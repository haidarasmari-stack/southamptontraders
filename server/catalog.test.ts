import { describe, expect, it } from "vitest";
import { builders, getBuilder, getBuildersForLocation, getBuildersForService, getBuildersForServiceInLocation, getServiceAreaPages, getSponsoredServiceForSearch, hasServiceAreaPage, locations, MIN_SERVICE_AREA_PROFILES, phoneHref, services } from "../client/src/data/catalog";
import { buildBreadcrumbJsonLd, buildBuilderProfileJsonLd, buildSiteJsonLd, buildSouthamptonLandingJsonLd } from "../client/src/data/jsonld";
import { metaForPath } from "../client/src/lib/seo";

const expectedServices = [
  "Extensions",
  "Renovations",
  "Loft conversions",
  "New builds",
  "Brickwork",
  "Roofing",
  "Plastering",
  "Groundworks",
  "Kitchens & bathrooms",
];

const expectedAreas = ["Southampton", "Eastleigh", "Fareham", "New Forest", "Winchester", "Totton", "Hedge End", "Romsey"];

describe("researched builder catalog", () => {
  it("contains the exact nine service categories and eight launch areas", () => {
    expect(services.map((service) => service.name)).toEqual(expectedServices);
    expect(locations.map((location) => location.name)).toEqual(expectedAreas);
  });

  it("imports all 227 unique profiles with the recorded area counts", () => {
    expect(builders).toHaveLength(227);
    expect(new Set(builders.map((builder) => builder.slug)).size).toBe(227);
    expect(Object.fromEntries(locations.map((location) => [
      location.name,
      builders.filter((builder) => builder.Primary_Location === location.name).length,
    ]))).toEqual({
      Southampton: 75,
      Eastleigh: 27,
      Fareham: 32,
      "New Forest": 16,
      Winchester: 24,
      Totton: 15,
      "Hedge End": 15,
      Romsey: 23,
    });
  });

  it("creates a direct UK telephone URI and leaves an absent number empty", () => {
    expect(phoneHref("023 9269 3337")).toBe("tel:+442392693337");
    expect(phoneHref("")).toBe("");
  });

  it("omits missing phone and website facts from profile structured data", () => {
    const withoutPhone = builders.find((builder) => !builder.Phone_Number.trim());
    const withoutWebsite = builders.find((builder) => !builder.Website_URL.trim());
    expect(withoutPhone).toBeDefined();
    expect(withoutWebsite).toBeDefined();

    const phoneSchema = buildBuilderProfileJsonLd(withoutPhone!, `https://southamptontraders.co.uk/builder/${withoutPhone!.slug}/`);
    const phoneBusiness = phoneSchema["@graph"].find((node) => node["@type"] === "HomeAndConstructionBusiness");
    expect(phoneBusiness).not.toHaveProperty("telephone");

    const websiteSchema = buildBuilderProfileJsonLd(withoutWebsite!, `https://southamptontraders.co.uk/builder/${withoutWebsite!.slug}/`);
    const websiteBusiness = websiteSchema["@graph"].find((node) => node["@type"] === "HomeAndConstructionBusiness");
    expect(websiteBusiness).not.toHaveProperty("url");
  });

  it("describes the directory organization and its crawlable breadcrumbs without inventing contact details", () => {
    const siteSchema = buildSiteJsonLd("https://southamptontraders.co.uk");
    expect(siteSchema["@graph"]).toHaveLength(2);
    expect(siteSchema["@graph"][0]).toMatchObject({
      "@type": "Organization",
      name: "Southampton Traders",
      url: "https://southamptontraders.co.uk/",
    });
    expect(siteSchema["@graph"][0]).not.toHaveProperty("telephone");

    const breadcrumb = buildBreadcrumbJsonLd([
      { name: "Home", url: "https://southamptontraders.co.uk/" },
      { name: "Builders in Southampton", url: "https://southamptontraders.co.uk/locations/southampton/" },
    ]);
    expect(breadcrumb.itemListElement).toHaveLength(2);
    expect(breadcrumb.itemListElement[1]).toMatchObject({
      "@type": "ListItem",
      position: 2,
      name: "Builders in Southampton",
      item: "https://southamptontraders.co.uk/locations/southampton/",
    });
  });

  it("marks the Southampton directory as an Organization and collection, not as a LocalBusiness", () => {
    const southamptonProfiles = builders.filter((builder) => builder.Primary_Location === "Southampton");
    const schema = buildSouthamptonLandingJsonLd(
      "https://southamptontraders.co.uk",
      "https://southamptontraders.co.uk/locations/southampton/",
      southamptonProfiles,
    );
    expect(schema["@graph"]).toContainEqual(expect.objectContaining({ "@type": "Organization", name: "Southampton Traders" }));
    const page = schema["@graph"].find((node) => node["@type"] === "CollectionPage");
    expect(page).toMatchObject({
      url: "https://southamptontraders.co.uk/locations/southampton/",
      name: "Builders in Southampton | Southampton Traders",
      mainEntity: { "@type": "ItemList", numberOfItems: southamptonProfiles.length },
    });
    const mainEntity = page && "mainEntity" in page ? page.mainEntity : undefined;
    expect(mainEntity?.itemListElement).toHaveLength(southamptonProfiles.length);
    expect(schema["@graph"].some((node) => node["@type"] === "LocalBusiness")).toBe(false);
  });

  it("keeps homepage and Southampton landing metadata concise and leaves filtered results noindexed", () => {
    const home = metaForPath("/");
    const southampton = metaForPath("/locations/southampton/");
    const filteredResults = metaForPath("/builders/southampton/");

    expect(home.title).toContain("builders in Southampton");
    expect(home.description).toContain("75 builder profiles in Southampton");
    expect(home.description.length).toBeLessThanOrEqual(160);
    expect(southampton.title).toMatch(/^Builders in Southampton \(SO14–SO19\) – compare \d+ local firms$/);
    expect(southampton.title.length).toBeLessThanOrEqual(60);
    expect(southampton.description).toContain("SO14–SO19");
    expect(southampton.description.length).toBeLessThanOrEqual(160);
    expect(southampton.noindex).toBe(false);
    expect(filteredResults.noindex).toBe(true);
    const newForest = metaForPath("/locations/new-forest/");
    expect(newForest.title).toMatch(/^Builders in New Forest – compare \d+ local firms$/);
    expect(newForest.description).toContain("New Forest");
    expect(newForest.noindex).toBe(false);
  });

  it("puts Solent Pro Builders first as a sponsored listing on the kitchen/bathroom and loft service pages", () => {
    expect(getBuildersForService("kitchens-and-bathrooms")[0]?.slug).toBe("solent-pro-builders");
    expect(getBuildersForService("loft-conversions")[0]?.slug).toBe("solent-pro-builders");
  });

  it("marks Solent as sponsored for both target services", () => {
    const solent = getBuilder("solent-pro-builders");
    expect(solent?.sponsoredServiceSlugs).toEqual(["kitchens-and-bathrooms", "loft-conversions"]);
  });
  it("detects kitchen, bathroom, and loft terms in free-text searches", () => {
    expect(getSponsoredServiceForSearch("kitchen fitter")).toBe("kitchens-and-bathrooms");
    expect(getSponsoredServiceForSearch("bathroom renovation")).toBe("kitchens-and-bathrooms");
    expect(getSponsoredServiceForSearch("loft conversion")).toBe("loft-conversions");
    expect(getSponsoredServiceForSearch("builders near me")).toBe("");
  });

  it("keeps Solent Pro Builders available in each of the eight launch areas", () => {
    const solent = getBuilder("solent-pro-builders");
    expect(solent).toBeDefined();
    for (const location of locations) {
      expect(getBuildersForLocation(location.slug)).toContain(solent);
    }
  });

  it("keeps indexable location, service, and profile metadata concise", () => {
    const paths = [
      ...locations.map((location) => `/locations/${location.slug}/`),
      ...services.map((service) => `/services/${service.slug}/`),
      ...builders.map((builder) => `/builder/${builder.slug}/`),
      ...getServiceAreaPages().map((page) => page.path),
    ];

    for (const path of paths) {
      const meta = metaForPath(path);
      expect(meta.noindex ?? false, path).toBe(false);
      expect(meta.title.length, path).toBeLessThanOrEqual(60);
      expect(meta.description.length, path).toBeLessThanOrEqual(160);
      expect(meta.description.length, path).toBeGreaterThanOrEqual(50);
    }

    for (const service of services) {
      const meta = metaForPath(`/services/${service.slug}/`);
      expect(meta.title).toContain("Southampton");
      expect(meta.description).toMatch(/firms listing|builder profiles/);
    }
  });

  it("publishes service-in-area pages only where enough listings exist", () => {
    const pages = getServiceAreaPages();
    expect(pages.length).toBeGreaterThan(0);
    for (const page of pages) {
      expect(getBuildersForServiceInLocation(page.service.slug, page.location.slug).length).toBeGreaterThanOrEqual(MIN_SERVICE_AREA_PROFILES);
      expect(metaForPath(page.path).path).toBe(page.path);
    }
    expect(hasServiceAreaPage("roofing", "southampton")).toBe(true);
    expect(metaForPath("/services/roofing/southampton/").title).toMatch(/^Roofers in Southampton – compare \d+ firms$/);
    expect(hasServiceAreaPage("plastering", "new-forest")).toBe(false);
    expect(metaForPath("/services/plastering/new-forest/").noindex).toBe(true);
    expect(metaForPath("/services/roofing/nowhere/").noindex).toBe(true);
  });
});

describe("homeowner guidance and FAQ markup", async () => {
  const { costFactors, faqsForLocation, faqsForService, faqsForServiceArea, localCouncils } = await import("../client/src/data/serviceGuidance");
  const { buildFaqPageJsonLd } = await import("../client/src/data/jsonld");

  it("has cost factors for every service and a council for every area", () => {
    for (const service of services) expect(costFactors[service.slug]?.length).toBeGreaterThan(0);
    for (const location of locations) expect(localCouncils[location.slug]).toBeDefined();
  });

  it("builds FAQs for every service-in-area page from the listed counts", () => {
    for (const page of getServiceAreaPages()) {
      const faqs = faqsForServiceArea(page.service.slug, page.location.slug);
      expect(faqs.length).toBeGreaterThanOrEqual(4);
      const count = getBuildersForServiceInLocation(page.service.slug, page.location.slug).length;
      expect(faqs[0].answer).toContain(`lists ${count} businesses`);
    }
    for (const service of services) expect(faqsForService(service.slug).length).toBeGreaterThan(0);
    for (const location of locations) expect(faqsForLocation(location.slug).length).toBeGreaterThan(0);
  });

  it("never claims ratings, reviews or vetting in FAQ markup", () => {
    const faqs = faqsForServiceArea("roofing", "eastleigh");
    const schema = buildFaqPageJsonLd("https://southamptontraders.co.uk/services/roofing/eastleigh/", faqs);
    expect(schema["@type"]).toBe("FAQPage");
    expect(schema.mainEntity).toHaveLength(faqs.length);
    expect(JSON.stringify(schema)).not.toMatch(/aggregateRating|ratingValue|"Review"/);
  });

  it("indexes the new checking-a-builder guide", () => {
    const meta = metaForPath("/guides/checking-a-builder/");
    expect(meta.noindex).toBeFalsy();
    expect(meta.title.length).toBeLessThanOrEqual(60);
    expect(meta.description.length).toBeLessThanOrEqual(160);
  });
});

describe("BrickSums material calculator links", () => {
  it("gives every service at least one https link to bricksums.co.uk", async () => {
    const { materialCalculators } = await import("../client/src/data/serviceGuidance");
    for (const service of services) {
      const links = materialCalculators[service.slug];
      expect(links?.length, service.slug).toBeGreaterThan(0);
      for (const link of links) expect(link.href.startsWith("https://bricksums.co.uk/")).toBe(true);
    }
  });
  it("gives every launch area its own local guide text", async () => {
    const { locations } = await import("../client/src/data/catalog");
    const guides = locations.map((location) => location.areaGuide ?? "");
    for (const [index, guide] of guides.entries()) expect(guide.length, locations[index].slug).toBeGreaterThan(150);
    expect(new Set(guides).size).toBe(guides.length);
  });
});
