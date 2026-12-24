import { describe, expect, it } from "vitest";
import { builders, getLocation } from "../client/src/data/catalog";
import { getTradeAreaPages, getTradersForTrade, tradeAreaNotes, traderPath, traders, trades } from "../client/src/data/trades";
import { metaForPath } from "../client/src/lib/seo";
import { contentSourcesForPath } from "../scripts/sitemap-lastmod.mjs";

describe("plumbers, electricians and locksmiths", () => {
  it("has unique profile slugs and link any matching builder profile", () => {
    const slugs = traders.map((trader) => trader.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    const builderSlugs = new Set(builders.map((builder) => builder.slug));
    for (const trader of traders) if (builderSlugs.has(trader.slug)) expect(trader.builderSlug, trader.slug).toBe(trader.slug);
    for (const trader of traders) if (trader.builderSlug) expect(builderSlugs.has(trader.builderSlug), trader.slug).toBe(true);
  });

  it("lists every business under a real directory area with a phone and a source", () => {
    for (const trader of traders) {
      expect(getLocation(trader.area), trader.slug).toBeDefined();
      expect(trader.phone, trader.slug).toMatch(/^0\d[\d ]+$/);
      expect(trader.sources.length, trader.slug).toBeGreaterThan(0);
      if (trader.website) expect(trader.website, trader.slug).toMatch(/^https:\/\//);
      expect(trader.services.length, trader.slug).toBeGreaterThan(2);
    }
  });

  it("claims no ratings or reviews", () => {
    for (const trader of traders) {
      const text = [trader.summary, ...trader.credentials.map((item) => `${item.label} ${item.detail}`)].join(" ");
      expect(text, trader.slug).not.toMatch(/\b(rated|rating|stars?|\d(\.\d)? out of 5|reviews?)\b/i);
    }
  });

  it("only lists locksmiths that carry an MLA licence number", () => {
    for (const trader of getTradersForTrade("locksmiths")) expect(trader.credentials.some((item) => /^MLA approved \(licence \d{6}\)$/.test(item.label)), trader.slug).toBe(true);
  });

  it("publishes trade-in-town pages only with at least three listings", () => {
    const pages = getTradeAreaPages().map((page) => page.path);
    expect(pages).toEqual(expect.arrayContaining(["/plumbers/southampton/", "/electricians/southampton/", "/electricians/hedge-end/", "/locksmiths/southampton/"]));
    expect(metaForPath("/locksmiths/totton/").noindex).toBe(true);
  });

  it("gives every hub, town page and profile an indexable title within 60 characters and a description within 160", () => {
    const paths = [...trades.map((trade) => `/${trade.slug}/`), ...getTradeAreaPages().map((page) => page.path), ...traders.map(traderPath)];
    for (const path of paths) {
      const meta = metaForPath(path);
      expect(meta.noindex ?? false, path).toBe(false);
      expect(meta.path, path).toBe(path);
      expect(meta.title.length, `${path}: ${meta.title}`).toBeLessThanOrEqual(60);
      expect(meta.description.length, `${path}: ${meta.description}`).toBeLessThanOrEqual(160);
      expect(contentSourcesForPath(path).length, path).toBeGreaterThan(0);
    }
  });

  it("returns a noindexed 404 for an unknown profile", () => {
    expect(metaForPath("/plumber/not-a-business/").noindex).toBe(true);
  });
});

describe("trade town pages", () => {
  it("are not built from firms based elsewhere", () => {
    expect(getTradeAreaPages().map((page) => page.path).sort()).toEqual([
      "/appliance-repair/southampton/", "/bathroom-fitters/eastleigh/", "/bathroom-fitters/fareham/", "/bathroom-fitters/southampton/", "/carpenters/eastleigh/", "/carpenters/southampton/",
      "/carpenters/winchester/", "/chimney-sweeps/new-forest/", "/chimney-sweeps/southampton/", "/cleaners/southampton/", "/damp-proofing-specialists/fareham/", "/damp-proofing-specialists/new-forest/",
      "/damp-proofing-specialists/southampton/", "/drainage-engineers/new-forest/", "/drainage-engineers/southampton/", "/driveway-installers/fareham/", "/driveway-installers/romsey/", "/driveway-installers/southampton/",
      "/electricians/eastleigh/", "/electricians/fareham/", "/electricians/hedge-end/", "/electricians/new-forest/", "/electricians/romsey/", "/electricians/southampton/",
      "/electricians/winchester/", "/fencing-contractors/eastleigh/", "/fencing-contractors/new-forest/", "/flooring-fitters/eastleigh/", "/flooring-fitters/southampton/", "/garage-door-specialists/southampton/",
      "/gardeners/eastleigh/", "/gardeners/southampton/", "/glaziers/southampton/", "/handymen/eastleigh/", "/handymen/fareham/", "/handymen/new-forest/",
      "/handymen/southampton/", "/handymen/winchester/", "/heating-engineers/southampton/", "/heating-engineers/winchester/", "/kitchen-fitters/fareham/", "/kitchen-fitters/hedge-end/",
      "/kitchen-fitters/new-forest/", "/kitchen-fitters/southampton/", "/landscapers/southampton/", "/locksmiths/southampton/", "/painters-and-decorators/fareham/", "/painters-and-decorators/southampton/",
      "/pest-control/eastleigh/", "/pest-control/new-forest/", "/pest-control/southampton/", "/plasterers/southampton/", "/plumbers/eastleigh/", "/plumbers/fareham/",
      "/plumbers/hedge-end/", "/plumbers/new-forest/", "/plumbers/romsey/", "/plumbers/southampton/", "/plumbers/totton/", "/plumbers/winchester/",
      "/removals/hedge-end/", "/removals/southampton/", "/removals/totton/", "/removals/winchester/", "/roofers/eastleigh/", "/roofers/fareham/",
      "/roofers/hedge-end/", "/roofers/southampton/", "/scaffolders/eastleigh/", "/scaffolders/southampton/", "/skip-hire/fareham/", "/skip-hire/new-forest/",
      "/solar-installers/eastleigh/", "/solar-installers/fareham/", "/solar-installers/southampton/", "/tree-surgeons/fareham/", "/tree-surgeons/southampton/", "/window-and-door-fitters/fareham/",
      "/window-and-door-fitters/southampton/", "/window-cleaners/southampton/",
    ]);
  });

  it("give the new town pages a local note of their own", () => {
    const notes = getTradeAreaPages().map((page) => tradeAreaNotes[page.trade.slug]?.[page.location.slug]?.body).filter(Boolean);
    expect(new Set(notes).size).toBe(notes.length);
    for (const path of ["/plumbers/eastleigh/", "/plumbers/fareham/", "/plumbers/new-forest/", "/plumbers/winchester/", "/electricians/eastleigh/", "/electricians/winchester/",
      "/plumbers/romsey/", "/plumbers/totton/", "/plumbers/hedge-end/", "/electricians/romsey/", "/electricians/new-forest/", "/painters-and-decorators/southampton/", "/landscapers/southampton/",
      "/damp-proofing-specialists/southampton/", "/drainage-engineers/southampton/", "/gardeners/southampton/", "/scaffolders/eastleigh/", "/scaffolders/southampton/", "/window-cleaners/southampton/", "/skip-hire/new-forest/", "/handymen/eastleigh/", "/handymen/fareham/", "/handymen/new-forest/", "/handymen/winchester/", "/pest-control/eastleigh/", "/pest-control/southampton/", "/chimney-sweeps/southampton/", "/flooring-fitters/southampton/", "/skip-hire/fareham/", "/removals/totton/", "/carpenters/eastleigh/", "/gardeners/eastleigh/", "/fencing-contractors/eastleigh/", "/flooring-fitters/eastleigh/", "/driveway-installers/romsey/", "/driveway-installers/fareham/", "/chimney-sweeps/new-forest/", "/drainage-engineers/new-forest/", "/garage-door-specialists/southampton/", "/heating-engineers/winchester/", "/pest-control/new-forest/", "/removals/southampton/", "/carpenters/winchester/", "/damp-proofing-specialists/fareham/", "/damp-proofing-specialists/new-forest/", "/painters-and-decorators/fareham/", "/bathroom-fitters/eastleigh/", "/driveway-installers/southampton/", "/kitchen-fitters/fareham/", "/kitchen-fitters/new-forest/", "/kitchen-fitters/hedge-end/", "/solar-installers/southampton/", "/solar-installers/fareham/", "/removals/hedge-end/", "/removals/winchester/"]) {
      const [, trade, area] = path.split("/");
      expect(tradeAreaNotes[trade as "plumbers"]?.[area], path).toBeDefined();
    }
  });
});
