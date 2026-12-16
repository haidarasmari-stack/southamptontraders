import { describe, expect, it } from "vitest";
import { getService, services } from "../client/src/data/catalog";
import { relatedForService, relatedTradesByTrade, serviceDecisionChecklists } from "../client/src/data/relatedTrades";
import { serviceDetails } from "../client/src/data/pageContent";
import { getTrade, trades } from "../client/src/data/trades";

describe("related trades", () => {
  it("covers every trade with valid, distinct links that never point to itself", () => {
    for (const trade of trades) {
      const related = relatedTradesByTrade[trade.slug];
      expect(related, trade.slug).toBeDefined();
      expect(related.length).toBeGreaterThan(0);
      expect(new Set(related).size).toBe(related.length);
      expect(related).not.toContain(trade.slug);
      for (const slug of related) expect(getTrade(slug), `${trade.slug} -> ${slug}`).toBeDefined();
    }
  });

  it("covers every builder service page with real trades and live services", () => {
    for (const service of services) {
      const related = relatedForService[service.slug];
      expect(related, service.slug).toBeDefined();
      for (const item of related.trades) expect(getTrade(item.trade), item.trade).toBeDefined();
      for (const slug of related.services) {
        expect(slug).not.toBe(service.slug);
        expect(services.some((item) => item.slug === slug), slug).toBe(true);
      }
    }
  });

  it("gives every service page without a long guide a decision checklist", () => {
    for (const service of services) {
      if (serviceDetails[service.slug]) continue;
      const list = serviceDecisionChecklists[service.slug];
      expect(list, service.slug).toBeDefined();
      expect(list.inWriting.length).toBeGreaterThanOrEqual(3);
      expect(list.approvals.length).toBeGreaterThanOrEqual(2);
      expect(list.redFlags.length).toBeGreaterThanOrEqual(3);
    }
    for (const slug of Object.keys(serviceDecisionChecklists)) expect(getService(slug), slug).toBeDefined();
  });
});
