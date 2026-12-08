import { describe, expect, it } from "vitest";
import { builders } from "../client/src/data/catalog";
import { cardBase, cardSpeciality, glanceFacts } from "../client/src/data/listingFacts";

describe("listing card facts", () => {
  it("only shows facts that the profile summary records", () => {
    for (const builder of builders) {
      for (const fact of glanceFacts(builder)) {
        const summary = builder.Unique_Profile_Summary;
        if (fact.label === "Companies House: active") expect(summary).toMatch(/Companies House.{0,200}\bactive\b/s);
        else if (fact.label === "FMB listed") expect(summary).toMatch(/Federation of Master Builders|FMB/);
        else expect(summary).toContain(fact.label.match(/\d{4}/)![0]);
      }
    }
  });

  it("does not mark a former FMB member as listed", () => {
    const former = builders.find((builder) => /no longer an FMB member/.test(builder.Unique_Profile_Summary));
    expect(former).toBeDefined();
    expect(glanceFacts(former!).map((fact) => fact.label)).not.toContain("FMB listed");
  });

  it("keeps card lines short", () => {
    for (const builder of builders) {
      expect(cardSpeciality(builder).length).toBeLessThanOrEqual(80);
      expect(cardBase(builder).length).toBeLessThanOrEqual(40);
    }
  });
});
