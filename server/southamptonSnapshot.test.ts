import { describe, expect, it } from "vitest";
import { getBuildersForLocation } from "../client/src/data/catalog";
import { southamptonBuilderSnapshot, SOUTHAMPTON_DISTRICTS } from "../client/src/data/southamptonSnapshot";

describe("Southampton builders in numbers", () => {
  const data = southamptonBuilderSnapshot();

  it("counts every Southampton profile once", () => {
    expect(data.total).toBe(getBuildersForLocation("southampton").length);
    expect(data.local + data.regional).toBe(data.total);
    expect(data.withPhone).toBeLessThanOrEqual(data.total);
    expect(data.limited).toBeLessThanOrEqual(data.total);
    expect(data.inCity + data.nearbySo + data.noPostcode).toBeLessThanOrEqual(data.total);
  });

  it("lists all six city districts and links the ones with a neighbourhood page", () => {
    expect(data.districts.map((district) => district.outcode)).toEqual(SOUTHAMPTON_DISTRICTS.map((district) => district.outcode));
    for (const district of data.districts.filter((entry) => entry.href)) expect(district.href).toMatch(/^\/locations\/southampton\/[a-z-]+\/$/);
    expect(data.districts.filter((district) => district.href).length).toBeGreaterThanOrEqual(5);
  });

  it("gives an ISO update date", () => {
    expect(data.lastUpdated).toMatch(/^\d{4}-\d{2}-\d{2}$/);
  });
});
