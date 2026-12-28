import { describe, expect, it, vi } from "vitest";
import { allServices, builders, getBuilder, getBuildersForLocation, getBuildersForService, getBuildersForServiceInLocation, getServiceAreaPages, getSponsoredServiceForSearch, hasServiceAreaPage, isBuilderSponsoredForSearch, locations, MIN_SERVICE_AREA_PROFILES, phoneHref, services, sortSponsoredBuilders } from "../client/src/data/catalog";
import { buildBreadcrumbJsonLd, builderProfileBreadcrumbItems, buildBuilderProfileJsonLd, buildCollectionPageJsonLd, buildSiteJsonLd, buildSouthamptonLandingJsonLd, serviceAreaBreadcrumbItems } from "../client/src/data/jsonld";
import { metaForPath, isHiddenFromSearch } from "../client/src/lib/seo";
import { getProfileDetails } from "../client/src/data/profileDetails";
import { trackContactClick } from "../client/src/lib/analytics";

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
  "Electrical services",
  "Carpentry & joinery",
  "Plumbing",
];

const expectedAreas = ["Southampton", "Eastleigh", "Fareham", "New Forest", "Winchester", "Totton", "Hedge End", "Romsey"];

describe("researched builder catalog", () => {
  it("contains the exact twelve service categories and eight launch areas", () => {
    expect(allServices.map((service) => service.name)).toEqual(expectedServices);
    // Electrical, carpentry and plumbing are merged into the Electricians, Carpenters and Plumbers trade pages.
    expect(services.map((service) => service.name)).toEqual(expectedServices.filter((name) => !["Electrical services", "Carpentry & joinery", "Plumbing", "Plastering"].includes(name)));
    expect(locations.map((location) => location.name)).toEqual(expectedAreas);
  });

  it("imports all 259 unique profiles with the recorded area counts", () => {
    expect(builders).toHaveLength(259);
    expect(new Set(builders.map((builder) => builder.slug)).size).toBe(259);
    expect(Object.fromEntries(locations.map((location) => [
      location.name,
      builders.filter((builder) => builder.Primary_Location === location.name).length,
    ]))).toEqual({
      Southampton: 83,
      Eastleigh: 28,
      Fareham: 36,
      "New Forest": 19,
      Winchester: 32,
      Totton: 17,
      "Hedge End": 19,
      Romsey: 25,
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

  it("includes only available builder business facts in HomeAndConstructionBusiness schema", () => {
    // A builder without website-sourced areas, so areaServed falls back to its listed area.
    const builder = builders.find((item) => item.Phone_Number.trim() && item.Website_URL.trim() && !getProfileDetails(item.slug));
    expect(builder).toBeDefined();
    const schema = buildBuilderProfileJsonLd(builder!, `https://southamptontraders.co.uk/builder/${builder!.slug}/`);
    const business = schema["@graph"].find((node) => node["@type"] === "HomeAndConstructionBusiness");
    expect(business).toMatchObject({
      name: builder!.Business_Name,
      telephone: builder!.Phone_Number,
      url: builder!.Website_URL,
      areaServed: { "@type": "Place", name: builder!.Primary_Location },
    });
    expect(business).not.toHaveProperty("aggregateRating");
    expect(business).not.toHaveProperty("review");
  });

  it("uses one service → area → profile breadcrumb source for visible links and schema", () => {
    const builder = builders[0];
    const profileUrl = `https://southamptontraders.co.uk/builder/${builder.slug}/`;
    const items = builderProfileBreadcrumbItems(builder, profileUrl, "https://southamptontraders.co.uk");
    expect(items.map((item) => item.name)).toEqual([
      "Home",
      services.find((service) => service.slug === builder.primaryServiceSlug)?.name,
      `Builders in ${locations.find((location) => location.slug === builder.locationSlugs[0])?.name}`,
      builder.Business_Name,
    ]);
    expect(items.map((item) => item.url)).toEqual([
      "https://southamptontraders.co.uk/",
      `https://southamptontraders.co.uk/services/${builder.primaryServiceSlug}/`,
      `https://southamptontraders.co.uk/locations/${builder.locationSlugs[0]}/`,
      profileUrl,
    ]);
    expect(items[3]).not.toHaveProperty("href");
    const breadcrumb = buildBreadcrumbJsonLd(items.map(({ name, url }) => ({ name, url })));
    expect(breadcrumb.itemListElement.map((item) => item.name)).toEqual(items.map((item) => item.name));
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

    expect(home.title).toContain("Builders & Local Trades in Southampton");
    expect(home.description).toMatch(/^Find \d+ local builders, plumbers, electricians/);
    expect(home.description.length).toBeLessThanOrEqual(160);
    expect(southampton.title).toMatch(/^Builders in Southampton \(SO14–SO19\) – compare \d+ firms$/);
    expect(southampton.title.length).toBeLessThanOrEqual(60);
    expect(southampton.description).toContain("Compare 86 builders in Southampton");
    expect(southampton.description.length).toBeLessThanOrEqual(160);
    expect(southampton.noindex).toBe(false);
    expect(filteredResults.noindex).toBe(true);
    const newForest = metaForPath("/locations/new-forest/");
    expect(newForest.title).toMatch(/^Builders in New Forest – compare \d+ firms$/);
    expect(newForest.description).toContain("New Forest");
    expect(newForest.noindex).toBe(false);
  });

  it("puts Solent Pro Builders first for its sponsored services and broad town results", () => {
    for (const service of ["renovations", "kitchens-and-bathrooms", "loft-conversions"]) {
      expect(getBuildersForService(service)[0]?.slug).toBe("solent-pro-builders");
    }
    for (const location of locations) {
      expect(sortSponsoredBuilders(getBuildersForLocation(location.slug))[0]?.slug).toBe("solent-pro-builders");
    }
  });

  it("marks Solent as sponsored only for relevant services, not Brickwork or Roofing", () => {
    const solent = getBuilder("solent-pro-builders");
    expect(solent?.sponsoredServiceSlugs).toEqual(["renovations", "kitchens-and-bathrooms", "loft-conversions", "plastering"]);
    expect(isBuilderSponsoredForSearch(solent!, "brickwork")).toBe(false);
    expect(isBuilderSponsoredForSearch(solent!, "roofing")).toBe(false);
    expect(isBuilderSponsoredForSearch(solent!)).toBe(true);
    expect(getBuildersForService("brickwork")[0]?.slug).not.toBe("solent-pro-builders");
    expect(getBuildersForService("roofing")[0]?.slug).not.toBe("solent-pro-builders");
    expect(isBuilderSponsoredForSearch(getBuilder("bigwood-roofing")!)).toBe(false);
  });
  it("detects service terms, including the categories excluded from promotion, in free-text searches", () => {
    expect(getSponsoredServiceForSearch("kitchen fitter")).toBe("kitchens-and-bathrooms");
    expect(getSponsoredServiceForSearch("bathroom renovation")).toBe("kitchens-and-bathrooms");
    expect(getSponsoredServiceForSearch("loft conversion")).toBe("loft-conversions");
    expect(getSponsoredServiceForSearch("bricklayers")).toBe("brickwork");
    expect(getSponsoredServiceForSearch("roof repair")).toBe("roofing");
    expect(getSponsoredServiceForSearch("plasterer")).toBe("plastering");
    // Electrical, carpentry and plumbing builder categories were merged into the trade pages.
    expect(getSponsoredServiceForSearch("electrician Southampton")).toBe("");
    expect(getSponsoredServiceForSearch("carpenter and joiner")).toBe("");
    expect(getSponsoredServiceForSearch("plumber")).toBe("");
    expect(getSponsoredServiceForSearch("home renovation")).toBe("renovations");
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
      expect(meta.noindex ?? false, path).toBe(isHiddenFromSearch(path));
      expect(meta.title.length, path).toBeLessThanOrEqual(60);
      expect(meta.description.length, path).toBeLessThanOrEqual(160);
      expect(meta.description.length, path).toBeGreaterThanOrEqual(50);
    }

    for (const service of services) {
      const meta = metaForPath(`/services/${service.slug}/`);
      expect(meta.title).toContain("Southampton");
      expect(meta.description).toMatch(/firms listing|builder profiles|Compare \d+ /);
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
    expect(hasServiceAreaPage("groundworks", "new-forest")).toBe(false);
    expect(metaForPath("/services/groundworks/new-forest/").noindex).toBe(true);
    expect(metaForPath("/services/roofing/nowhere/").noindex).toBe(true);
  });

  it("exposes matching service-area breadcrumbs and an ItemList for the listed profiles", () => {
    const page = getServiceAreaPages()[0];
    const profiles = getBuildersForServiceInLocation(page.service.slug, page.location.slug);
    const pageUrl = `https://southamptontraders.co.uk${page.path}`;
    const crumbs = serviceAreaBreadcrumbItems(page.service, page.location, pageUrl, "https://southamptontraders.co.uk");
    const breadcrumb = buildBreadcrumbJsonLd(crumbs.map(({ name, url }) => ({ name, url })));
    expect(crumbs.map(({ name }) => name)).toEqual(["Home", page.service.name, page.location.name]);
    expect(breadcrumb.itemListElement.map((item) => item.name)).toEqual(crumbs.map((item) => item.name));

    const collection = buildCollectionPageJsonLd("https://southamptontraders.co.uk", pageUrl, { name: "Test service area", description: "Test" }, profiles);
    expect(collection.mainEntity.numberOfItems).toBe(profiles.length);
    expect(collection.mainEntity.itemListElement.map((item) => item.item.url)).toEqual(profiles.map((builder) => `https://southamptontraders.co.uk/builder/${builder.slug}/`));
  });

  it("builds a crawlable ItemList for the profiles initially shown on service-category pages", () => {
    const service = services.find((item) => item.slug === "extensions")!;
    const visibleProfiles = getBuildersForService(service.slug).slice(0, 12);
    const pageUrl = `https://southamptontraders.co.uk/services/${service.slug}/`;
    const collection = buildCollectionPageJsonLd("https://southamptontraders.co.uk", pageUrl, { name: "Extensions", description: "Directory list" }, visibleProfiles);
    expect(collection.url).toBe(pageUrl);
    expect(collection.mainEntity.numberOfItems).toBe(visibleProfiles.length);
    expect(collection.mainEntity.itemListElement.map((item) => item.item.url)).toEqual(visibleProfiles.map((builder) => `https://southamptontraders.co.uk/builder/${builder.slug}/`));
  });
});

describe("homeowner guidance and FAQ markup", async () => {
  const { costFactors, faqsForLocation, faqsForService, faqsForServiceArea, localCouncils, localPlanningContext } = await import("../client/src/data/serviceGuidance");
  const { buildFaqPageJsonLd } = await import("../client/src/data/jsonld");

  it("has cost factors for every service and a council for every area", () => {
    for (const service of services) expect(costFactors[service.slug]?.length).toBeGreaterThan(0);
    for (const location of locations) expect(localCouncils[location.slug]).toBeDefined();
  });

  it("exposes distinct, area-specific planning context for every service-area page", () => {
    const contexts = locations.map((location) => localPlanningContext(location.slug));
    expect(contexts.every(Boolean)).toBe(true);
    expect(new Set(contexts.map((context) => context?.note)).size).toBe(locations.length);
    for (const context of contexts) {
      expect(context?.council.length).toBeGreaterThan(0);
      expect(context?.note.length).toBeGreaterThan(40);
    }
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
  it("keeps existing tools linked and validates any service-specific material tools", async () => {
    const { materialCalculators } = await import("../client/src/data/serviceGuidance");
    for (const slug of ["extensions", "renovations", "loft-conversions", "new-builds", "brickwork", "roofing", "plastering", "groundworks", "kitchens-and-bathrooms", "carpentry-and-joinery"]) {
      expect(materialCalculators[slug]?.length, slug).toBeGreaterThan(0);
    }
    for (const service of services) {
      for (const link of materialCalculators[service.slug] ?? []) expect(link.href.startsWith("https://bricksums.co.uk/")).toBe(true);
    }
  });
  it("gives every launch area its own local guide text", async () => {
    const { locations } = await import("../client/src/data/catalog");
    const guides = locations.map((location) => location.areaGuide ?? "");
    for (const [index, guide] of guides.entries()) expect(guide.length, locations[index].slug).toBeGreaterThan(150);
    expect(new Set(guides).size).toBe(guides.length);
  });
});

describe("contact click analytics", () => {
  it("sends only the phone or company-website click type to Plausible", () => {
    const plausible = vi.fn();
    vi.stubGlobal("window", { plausible });
    try {
      trackContactClick("phone");
      trackContactClick("company_website");
      expect(plausible).toHaveBeenCalledTimes(2);
      expect(plausible).toHaveBeenCalledWith("Contact Click", { props: { contact_type: "phone" } });
      expect(plausible).toHaveBeenCalledWith("Contact Click", { props: { contact_type: "company_website" } });
    } finally {
      vi.unstubAllGlobals();
    }
  });
});
