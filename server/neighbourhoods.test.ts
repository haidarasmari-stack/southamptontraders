import { describe, expect, it } from "vitest";
import { baseOutcode } from "../client/src/data/locality";
import { neighbourhoodBuilders, neighbourhoodPath, neighbourhoodPlumbers, neighbourhoods } from "../client/src/data/neighbourhoods";
import { metaForPath } from "../client/src/lib/seo";
import { contentSourcesForPath } from "../scripts/sitemap-lastmod.mjs";

describe("Southampton neighbourhood pages", () => {
  it("covers Shirley, Portswood, Bitterne, Woolston and Bassett", () => {
    expect(neighbourhoods.map((item) => item.slug)).toEqual(["shirley", "portswood", "bitterne", "woolston", "bassett"]);
  });

  for (const item of neighbourhoods) {
    it(`${item.name}: lists only firms in or next to ${item.outcode}`, () => {
      const { inDistrict, nearby } = neighbourhoodBuilders(item);
      expect(inDistrict.every((builder) => baseOutcode(builder.Full_Address_Or_Postcode) === item.outcode)).toBe(true);
      expect(nearby.every((builder) => item.nearby.includes(baseOutcode(builder.Full_Address_Or_Postcode)!))).toBe(true);
      expect(inDistrict.length + nearby.length).toBeGreaterThanOrEqual(5);
      const plumbers = neighbourhoodPlumbers(item);
      expect(plumbers.inDistrict.length + plumbers.others.length).toBeGreaterThan(0);
    });

    it(`${item.name}: has an indexable title, its own canonical and sourced planning notes`, () => {
      const meta = metaForPath(neighbourhoodPath(item));
      expect(meta.noindex).toBeFalsy();
      expect(meta.path).toBe(`/locations/southampton/${item.slug}/`);
      expect(meta.title).toContain(item.name);
      expect(meta.title.length).toBeLessThanOrEqual(60);
      expect(meta.description.length).toBeLessThanOrEqual(160);
      for (const source of [...item.housing.sources, ...item.conservation.sources]) expect(source.href).toMatch(/^https:\/\//);
      expect(contentSourcesForPath(neighbourhoodPath(item))).toContain("client/src/data/neighbourhoods.ts");
    });
  }

  it("404s an unknown neighbourhood", () => {
    expect(metaForPath("/locations/southampton/nowhere/").noindex).toBe(true);
  });
});
