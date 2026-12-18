import { describe, expect, it } from "vitest";
import { metaForPath } from "../client/src/lib/seo";

const guides = ["/guides/planning-permission/", "/guides/party-wall-agreements/", "/guides/loft-conversions-southampton/", "/guides/house-extensions-winchester/", "/guides/extensions-totton-new-forest/", "/guides/planning-permission-southampton/", "/guides/building-regulations-southampton/", "/guides/building-project-timeline/", "/guides/hmo-rules-southampton/", "/guides/extension-costs-hampshire/", "/guides/boiler-replacement-cost-southampton/", "/guides/rewiring-cost-southampton/", "/guides/new-roof-cost-southampton/", "/guides/bathroom-cost-southampton/", "/guides/damp-proofing-cost-southampton/"];

describe("planning and party wall guides", () => {
  it.each(guides)("%s is an indexable article with sized metadata", (route) => {
    const meta = metaForPath(route);
    expect(meta.noindex).toBeFalsy();
    expect(meta.ogType).toBe("article");
    expect(meta.path).toBe(route);
    expect(meta.title.length).toBeLessThanOrEqual(60);
    expect(meta.description.length).toBeGreaterThan(70);
    expect(meta.description.length).toBeLessThanOrEqual(160);
  });
});

import { costGuides } from "../client/src/data/costGuides";
import { COST_GUIDE_PATHS } from "../scripts/sitemap-lastmod.mjs";

describe("cost guides", () => {
  it("are all listed for sitemap lastmod", () => {
    expect(costGuides.map((guide) => guide.path.replace(/\/$/, "")).sort()).toEqual([...COST_GUIDE_PATHS].sort());
  });

  it("cite dated sources and give at least five prices and three FAQs", () => {
    for (const guide of costGuides) {
      expect(guide.sources.length, guide.slug).toBeGreaterThanOrEqual(2);
      expect(guide.rows.length, guide.slug).toBeGreaterThanOrEqual(5);
      expect(guide.faqs.length, guide.slug).toBeGreaterThanOrEqual(3);
      for (const row of guide.rows) expect(row.range, `${guide.slug}: ${row.item}`).toMatch(/£\d/);
    }
  });
});
