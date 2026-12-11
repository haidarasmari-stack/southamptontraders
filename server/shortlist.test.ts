import { describe, expect, it } from "vitest";
import { builders } from "../client/src/data/catalog";
import { normalizeShortlist, toggleShortlistSlug } from "../client/src/contexts/ShortlistContext";
import { metaForPath } from "../client/src/lib/seo";
import { getTraderByShortlistKey, traders, traderShortlistKey } from "../client/src/data/trades";

describe("browser-local builder shortlist", () => {
  const knownSlug = builders[0]!.slug;

  it("keeps personalized shortlist pages out of search indexes", () => {
    expect(metaForPath("/shortlist/")).toMatchObject({ path: "/shortlist/", noindex: true });
  });

  it("keeps only known unique builder slugs from stored values", () => {
    expect(normalizeShortlist([knownSlug, "not-a-builder", knownSlug, 12, null])).toEqual([knownSlug]);
    expect(normalizeShortlist("not-an-array")).toEqual([]);
  });

  it("adds and removes a known builder without allowing unknown records", () => {
    expect(toggleShortlistSlug([], knownSlug)).toEqual([knownSlug]);
    expect(toggleShortlistSlug([knownSlug], knownSlug)).toEqual([]);
    expect(toggleShortlistSlug([], "not-a-builder")).toEqual([]);
  });

  it("saves trade profiles by their profile path and finds them again", () => {
    const trader = traders[0]!;
    const key = traderShortlistKey(trader);
    expect(key).toMatch(/^[a-z-]+\/[a-z0-9-]+$/);
    expect(toggleShortlistSlug([], key)).toEqual([key]);
    expect(normalizeShortlist([key, "plumber/not-a-firm"])).toEqual([key]);
    expect(getTraderByShortlistKey(key)).toBe(trader);
  });
});
