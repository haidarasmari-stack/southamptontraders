import { describe, expect, it } from "vitest";
import { badgeSnippet, listingOptions } from "../client/src/pages/ClaimListing";
import { builders } from "../client/src/data/catalog";
import { traders } from "../client/src/data/trades";
import { metaForPath } from "../client/src/lib/seo";

describe("claim your listing and badge", () => {
  it("offers every builder and trade profile once", () => {
    const options = listingOptions();
    expect(options.length).toBe(builders.length + traders.length);
    expect(new Set(options.map((option) => option.path)).size).toBe(options.length);
  });

  it("builds a badge link to the profile on the live domain", () => {
    const html = badgeSnippet("/builder/example/");
    expect(html).toContain('href="https://southamptontraders.co.uk/builder/example/"');
    expect(html).toContain('src="https://southamptontraders.co.uk/badge/listed-on-southampton-traders.svg"');
    expect(html).not.toContain("nofollow");
  });

  it("is an indexable page with a short title", () => {
    const meta = metaForPath("/claim-your-listing/");
    expect(meta.noindex ?? false).toBe(false);
    expect(meta.title.length).toBeLessThanOrEqual(60);
    expect(meta.description.length).toBeLessThanOrEqual(160);
  });

  it("keeps the generic blog fallback out of the index", () => {
    expect(metaForPath("/blog/some-post/").noindex).toBe(true);
  });
});
