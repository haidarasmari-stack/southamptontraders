import { describe, expect, it } from "vitest";
import { builders } from "../client/src/data/catalog";
import { traders } from "../client/src/data/trades";

const normalise = (text: string, name: string) => text.replaceAll(name, "").toLowerCase().replace(/[^a-z0-9 ]/g, "").replace(/\s+/g, " ").trim();

describe("profile wording", () => {
  it("does not reuse a full sentence of eight or more words across several firm descriptions", () => {
    const seen = new Map<string, Set<string>>();
    const profiles = [
      ...builders.map((item) => ({ id: `builder/${item.slug}`, name: item.Business_Name, text: item.Unique_Profile_Summary })),
      ...traders.map((item) => ({ id: `${item.trade}/${item.slug}`, name: item.name, text: item.summary })),
    ];
    for (const { id, name, text } of profiles) {
      for (const sentence of text.split(/(?<=[.!?])\s+/)) {
        const key = normalise(sentence, name);
        if (key.split(" ").length < 8) continue;
        seen.set(key, (seen.get(key) ?? new Set()).add(id));
      }
    }
    const repeated = [...seen].filter(([, ids]) => ids.size > 2).map(([key, ids]) => `${ids.size}x ${key}`);
    expect(repeated).toEqual([]);
  });
});
