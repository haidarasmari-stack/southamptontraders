import facts from "./listing-facts.json";
import { allServices, builders, contactScore, locations, MERGED_SERVICE_TRADES, serviceName, services, type BuilderProfile } from "./catalog";
import { splitLocalRegional } from "./locality";
import { getTrade, tradeFilterChips, traders, trades, type TradeSlug } from "./trades";

/**
 * Figures for the Southampton trades report, worked out from the directory's own profile data at
 * build time. Nothing here is estimated or copied from another site: every number is a count of
 * profiles, so it changes when listings are added.
 */

type Facts = { companiesHouseActive?: boolean; fmbListed?: boolean; since?: { year: number; source: string } };
const factsBySlug = facts as Record<string, Facts>;

export const REPORT_PATH = "/guides/southampton-trades-report-2026";
export const REPORT_PUBLISHED = "2026-12-11";

const pct = (part: number, whole: number) => (whole ? Math.round((part / whole) * 100) : 0);

export type Row = { label: string; count: number; share: number; href?: string };

export function builderAreaRows(list: BuilderProfile[] = builders) {
  return locations.map((location) => {
    const inArea = list.filter((builder) => builder.locationSlugs.includes(location.slug));
    const { local, regional } = splitLocalRegional(inArea, location.slug);
    return { label: location.name, href: `/locations/${location.slug}/`, count: inArea.length, local: local.length, regional: regional.length, share: pct(local.length, inArea.length) };
  }).sort((a, b) => b.count - a.count);
}

export function builderServiceRows(list: BuilderProfile[] = builders): Row[] {
  return allServices
    .map((service) => {
      const count = list.filter((builder) => builder.serviceSlugs.includes(service.slug)).length;
      const tradeSlug = MERGED_SERVICE_TRADES[service.slug];
      return { label: serviceName(service.slug), href: tradeSlug ? `/${tradeSlug}/` : `/services/${service.slug}/`, count, share: pct(count, list.length) };
    })
    .filter((row) => row.count > 0)
    .sort((a, b) => b.count - a.count);
}

export function contactRows(list: BuilderProfile[] = builders): Row[] {
  const both = list.filter((builder) => contactScore(builder) === 2).length;
  const phoneOnly = list.filter((builder) => builder.Phone_Number.trim() && !builder.Website_URL.trim()).length;
  const websiteOnly = list.filter((builder) => !builder.Phone_Number.trim() && builder.Website_URL.trim()).length;
  const neither = list.length - both - phoneOnly - websiteOnly;
  return [
    { label: "Phone number and website", count: both, share: pct(both, list.length) },
    { label: "Phone number only", count: phoneOnly, share: pct(phoneOnly, list.length) },
    { label: "Website only", count: websiteOnly, share: pct(websiteOnly, list.length) },
    { label: "Neither published", count: neither, share: pct(neither, list.length) },
  ];
}

export function recordRows(list: BuilderProfile[] = builders): Row[] {
  const entries = list.map((builder) => factsBySlug[builder.slug] ?? {});
  const fmb = entries.filter((entry) => entry.fmbListed).length;
  const active = entries.filter((entry) => entry.companiesHouseActive).length;
  const year = entries.filter((entry) => entry.since).length;
  return [
    { label: "Federation of Master Builders directory listing noted", count: fmb, share: pct(fmb, list.length) },
    { label: "Recorded as active on Companies House", count: active, share: pct(active, list.length) },
    { label: "Start year on record (incorporation or company's own claim)", count: year, share: pct(year, list.length) },
  ];
}

/** Start years from Companies House incorporation dates or the firm's own "trading since" claim. */
export function startYearSummary(list: BuilderProfile[] = builders) {
  const years = list.map((builder) => factsBySlug[builder.slug]?.since?.year).filter((year): year is number => typeof year === "number").sort((a, b) => a - b);
  if (!years.length) return undefined;
  const median = years.length % 2 ? years[(years.length - 1) / 2] : Math.round((years[years.length / 2 - 1] + years[years.length / 2]) / 2);
  const bands = [
    { label: "Before 2000", count: years.filter((year) => year < 2000).length },
    { label: "2000 to 2009", count: years.filter((year) => year >= 2000 && year < 2010).length },
    { label: "2010 to 2019", count: years.filter((year) => year >= 2010 && year < 2020).length },
    { label: "2020 or later", count: years.filter((year) => year >= 2020).length },
  ].map((band) => ({ ...band, share: pct(band.count, years.length) }));
  return { sample: years.length, earliest: years[0], latest: years[years.length - 1], median, bands };
}

/** The registration that matters most for each trade, where one exists. */
const KEY_SCHEME: Partial<Record<TradeSlug, string[]>> = {
  plumbers: ["gas-safe", "oftec"],
  electricians: ["niceic", "napit"],
  locksmiths: ["mla"],
  "tree-surgeons": ["arb"],
  roofers: ["nfrc"],
};

export function tradeRows() {
  const which = tradeFilterChips.find((chip) => chip.id === "which")!;
  return trades.map((trade) => {
    const list = traders.filter((trader) => trader.trade === trade.slug);
    const credentialText = (trader: (typeof list)[number]) => trader.credentials.map((fact) => `${fact.label} ${fact.detail}`).join(" ");
    const schemeIds = KEY_SCHEME[trade.slug];
    const schemes = schemeIds?.map((id) => tradeFilterChips.find((chip) => chip.id === id)!).filter(Boolean) ?? [];
    const withScheme = schemes.length ? list.filter((trader) => schemes.some((chip) => chip.pattern.test(credentialText(trader)))).length : undefined;
    const withWhich = list.filter((trader) => which.pattern.test(credentialText(trader))).length;
    return {
      label: getTrade(trade.slug)?.plural ?? trade.slug,
      href: `/${trade.slug}/`,
      count: list.length,
      schemeLabel: schemes.map((chip) => chip.label).join(" or "),
      withScheme,
      schemeShare: withScheme === undefined ? undefined : pct(withScheme, list.length),
      withWhich,
      whichShare: pct(withWhich, list.length),
    };
  }).filter((row) => row.count > 0).sort((a, b) => b.count - a.count);
}

export function reportTotals() {
  const tradeOnly = traders.filter((trader) => !trader.builderSlug).length;
  const southampton = builderAreaRows().find((row) => row.label === "Southampton");
  return {
    builders: builders.length,
    tradeProfiles: traders.length,
    tradeOnly,
    total: builders.length + tradeOnly,
    trades: trades.length,
    areas: locations.length,
    southampton,
  };
}
