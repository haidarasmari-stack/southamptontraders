import { describe, expect, it } from "vitest";
import { councilRows, englandSummary, quarterlyRows, quarterLabel, yearRange } from "../client/src/data/planningStats";

describe("planning tracker data", () => {
  it("covers the six councils with a full year of householder decisions", () => {
    const rows = councilRows();
    expect(rows.map((row) => row.name)).toEqual(["Southampton", "Eastleigh", "Fareham", "Winchester", "Test Valley", "New Forest"]);
    for (const row of rows) {
      expect(row.year.householdDecisions).toBeGreaterThan(50);
      expect(row.year.householdGranted + row.year.householdRefused).toBeLessThanOrEqual(row.year.householdDecisions);
      expect(row.year.householdApproval).toBeGreaterThan(50);
      expect(row.year.householdApproval).toBeLessThanOrEqual(100);
      expect(row.year.householdOnTime).toBeLessThanOrEqual(100);
    }
  });

  it("sums England across councils", () => {
    const england = englandSummary();
    expect(england.householdDecisions).toBeGreaterThan(100000);
    expect(england.householdApproval).toBeGreaterThan(80);
  });

  it("labels quarters in plain English", () => {
    expect(quarterLabel("2026 Q2")).toBe("April to June 2026");
    expect(quarterlyRows("Southampton")).toHaveLength(8);
    expect(yearRange.from).toMatch(/^[A-Z][a-z]+ \d{4}$/);
  });
});
