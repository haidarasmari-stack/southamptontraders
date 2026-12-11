import { describe, expect, it } from "vitest";
import { searchDestination } from "../client/src/components/SearchPanel";
import { directoryProfileTotal, getTradersForTrade, hasTradeAreaPage, tradeFilterChips } from "../client/src/data/trades";
import { builders } from "../client/src/data/catalog";
import { metaForPath } from "../client/src/lib/seo";

describe("all-trades search and trade filters", () => {
  it("sends building work to the builder filter and trades to their town page or filtered hub", () => {
    expect(searchDestination("", "southampton")).toBe("/builders/southampton/");
    expect(searchDestination("extensions", "totton")).toBe("/builders/totton/?service=extensions");
    expect(hasTradeAreaPage("plumbers", "southampton")).toBe(true);
    expect(searchDestination("trade:plumbers", "southampton")).toBe("/plumbers/southampton/");
    expect(hasTradeAreaPage("locksmiths", "romsey")).toBe(false);
    expect(searchDestination("trade:locksmiths", "romsey")).toBe("/locksmiths/?area=romsey");
  });

  it("counts every builder plus trade profiles without a builder profile", () => {
    expect(directoryProfileTotal()).toBeGreaterThan(builders.length);
    expect(metaForPath("/").description).toContain(`Find ${directoryProfileTotal()} local builders`);
  });

  it("offers a Gas Safe filter that matches plumbers and a locksmith filter that matches MLA firms", () => {
    const gasSafe = tradeFilterChips.find((chip) => chip.id === "gas-safe")!;
    expect(getTradersForTrade("plumbers").some((trader) => trader.credentials.some((fact) => gasSafe.pattern.test(`${fact.label} ${fact.detail}`)))).toBe(true);
    const mla = tradeFilterChips.find((chip) => chip.id === "mla")!;
    expect(getTradersForTrade("locksmiths").every((trader) => trader.credentials.some((fact) => mla.pattern.test(`${fact.label} ${fact.detail}`)))).toBe(true);
  });
});
