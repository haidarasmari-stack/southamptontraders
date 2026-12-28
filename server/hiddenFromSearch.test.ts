import { describe, expect, it } from "vitest";
import hidden from "../client/src/data/profiles-hidden-from-search.json";
import { builders } from "../client/src/data/catalog";
import { traders, traderPath } from "../client/src/data/trades";
import { metaForPath } from "../client/src/lib/seo";

const profilePaths = new Set([...builders.map((b) => `/builder/${b.slug}/`), ...traders.map((t) => traderPath(t))]);

describe("profiles hidden from search", () => {
  it("lists only real profiles, once each, so a renamed firm can't leave a stale line", () => {
    expect(new Set(hidden).size).toBe(hidden.length);
    for (const line of hidden) expect(profilePaths.has(`/${line}/`), line).toBe(true);
  });

  it("asks search engines to skip them without breaking the page", () => {
    const meta = metaForPath(`/${hidden[0]}/`);
    expect(meta.noindex).toBe(true);
    expect(meta.path).toBe(`/${hidden[0]}/`);
    expect(meta.title).not.toMatch(/not found/i);
  });

  it("leaves the pages people find alone", () => {
    for (const path of ["/", "/plumbers/", "/locations/totton/", "/services/extensions/", "/party-wall-notice-generator/", "/guides/bathroom-cost-southampton/", "/builder/leap-build-ltd/", "/builder/aline-construction/", "/builder/solent-pro-builders/"])
      expect(metaForPath(path).noindex ?? false, path).toBe(false);
  });
});
