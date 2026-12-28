import { describe, expect, it } from "vitest";
import { builders, getBuildersForLocation, getPagedListPaths } from "../client/src/data/catalog";
import { cardSummary } from "../client/src/data/listingFacts";
import { baseOutcode, isRegionalFor, LISTINGS_PER_PAGE, pageCount, pagePath, pageRange, parsePageParam, splitLocalRegional } from "../client/src/data/locality";
import { reportTotals, tradeRows, builderAreaRows } from "../client/src/data/tradesReport";
import { metaForPath } from "../client/src/lib/seo";

describe("local and regional firms", () => {
  it("reads the base from a postcode, an outcode or a named town", () => {
    expect(baseOutcode("52–54 Winchester St, Salisbury, Wiltshire, SP1 1HG")).toBe("SP1");
    expect(baseOutcode("Southampton, SO18")).toBe("SO18");
    expect(baseOutcode("Poole, Dorset (business base; no street address published here)")).toBe("BH15");
    expect(baseOutcode("Southampton")).toBeUndefined();
  });

  it("keeps firms with no published base in the local group", () => {
    expect(isRegionalFor({ Full_Address_Or_Postcode: "" }, "southampton")).toBe(false);
    expect(isRegionalFor({ Full_Address_Or_Postcode: "144 London Road, Portsmouth PO2 9DQ" }, "southampton")).toBe(true);
    expect(isRegionalFor({ Full_Address_Or_Postcode: "144 London Road, Portsmouth PO2 9DQ" }, "fareham")).toBe(false);
  });

  it("puts out-of-area Southampton firms such as Salisbury and Poole in the regional group", () => {
    const { local, regional } = splitLocalRegional(getBuildersForLocation("southampton"), "southampton");
    expect(local.length + regional.length).toBe(getBuildersForLocation("southampton").length);
    expect(regional.map((builder) => builder.slug)).toEqual(expect.arrayContaining(["rightway-roofers", "claymoor-construction"]));
    expect(local.every((builder) => !/Salisbury|Poole|Shaftesbury/.test(builder.Full_Address_Or_Postcode))).toBe(true);
  });
});

describe("crawlable pagination", () => {
  it("uses the base URL for page 1 and rejects pages that do not exist", () => {
    expect(pagePath("/locations/southampton/", 1)).toBe("/locations/southampton/");
    expect(pagePath("/locations/southampton/", 3)).toBe("/locations/southampton/page/3/");
    expect(parsePageParam(undefined, 50)).toBe(1);
    expect(parsePageParam("1", 50)).toBeUndefined();
    expect(parsePageParam("3", 50)).toBe(3);
    expect(parsePageParam("4", 50)).toBeUndefined();
    expect(parsePageParam("02", 50)).toBeUndefined();
  });

  it("lists every extra page for long lists, and none for short ones", () => {
    const paths = getPagedListPaths();
    const southamptonPages = pageCount(getBuildersForLocation("southampton").length);
    expect(southamptonPages).toBeGreaterThan(1);
    expect(paths).toContain(`/locations/southampton/page/${southamptonPages}/`);
    expect(paths).not.toContain(`/locations/southampton/page/${southamptonPages + 1}/`);
    expect(paths.some((path) => path.startsWith("/locations/totton/page/"))).toBe(pageCount(getBuildersForLocation("totton").length) > 1);
    expect(paths).toContain("/services/extensions/southampton/page/2/");
  });

  it("gives each paged URL its own title and canonical but keeps it out of search, and 404s the rest", () => {
    const meta = metaForPath("/locations/southampton/page/2/");
    expect(meta.path).toBe("/locations/southampton/page/2/");
    expect(meta.noindex).toBe(true);
    expect(meta.title).toMatch(/Builders in Southampton – page 2/);
    expect(metaForPath("/locations/southampton/page/1/").noindex).toBe(true);
    expect(metaForPath("/locations/southampton/page/99/").noindex).toBe(true);
    expect(metaForPath("/locations/nowhere/page/2/").noindex).toBe(true);
    expect(metaForPath("/services/extensions/southampton/page/2/").title).toMatch(/Southampton – page 2/);
    for (const path of getPagedListPaths()) expect(metaForPath(path).noindex, path).toBe(true);
  });

  it("shows 20 cards a page", () => {
    expect(LISTINGS_PER_PAGE).toBe(20);
  });

  it("folds a short last page into the page before it, so no list page is near empty", () => {
    expect(pageCount(20)).toBe(1);
    expect(pageCount(21)).toBe(1);
    expect(pageCount(29)).toBe(1);
    expect(pageCount(30)).toBe(2);
    expect(pageCount(81)).toBe(4);
    expect(pageRange(1, 21)).toEqual({ start: 0, end: 21 });
    expect(pageRange(1, 30)).toEqual({ start: 0, end: 20 });
    expect(pageRange(4, 81)).toEqual({ start: 60, end: 81 });
  });
});

describe("card summaries", () => {
  it("is one short sentence taken from the profile", () => {
    for (const builder of builders) {
      const summary = cardSummary(builder);
      expect(summary.length).toBeLessThanOrEqual(191);
      if (summary) expect(builder.Unique_Profile_Summary.startsWith(summary.replace(/…$/, ""))).toBe(true);
    }
  });
});

describe("Southampton trades report", () => {
  it("counts profiles without double counting firms listed as both builder and trade", () => {
    const totals = reportTotals();
    expect(totals.total).toBe(totals.builders + totals.tradeOnly);
    expect(totals.southampton!.local + totals.southampton!.regional).toBe(totals.southampton!.count);
    expect(builderAreaRows().every((row) => row.local + row.regional === row.count)).toBe(true);
  });

  it("only lists MLA-approved locksmiths", () => {
    const locksmiths = tradeRows().find((row) => row.href === "/locksmiths/");
    expect(locksmiths?.schemeShare).toBe(100);
  });
});
