import { trades, type Trade, type TradeSlug } from "./trades";

/**
 * How trades are grouped in the header's Trades menu and the mobile menu.
 * Any trade not named here (for example one added by the daily research run)
 * still appears, under "More trades", so the menu never silently drops a page.
 */
const groups: Array<{ title: string; slugs: TradeSlug[] }> = [
  { title: "Repairs and emergencies", slugs: ["plumbers", "electricians", "heating-engineers", "locksmiths", "drainage-engineers", "glaziers", "appliance-repair", "pest-control"] },
  { title: "Building and structure", slugs: ["roofers", "scaffolders", "plasterers", "damp-proofing-specialists", "carpenters", "window-and-door-fitters", "garage-door-specialists", "chimney-sweeps", "solar-installers"] },
  { title: "Rooms and interiors", slugs: ["kitchen-fitters", "bathroom-fitters", "painters-and-decorators", "flooring-fitters", "handymen"] },
  { title: "Outdoors", slugs: ["landscapers", "gardeners", "tree-surgeons", "fencing-contractors", "driveway-installers"] },
  { title: "Home services", slugs: ["cleaners", "window-cleaners", "removals", "skip-hire", "security-companies"] },
];

/** Shorter names for menus, where the full plural would wrap. Page titles are unchanged. */
const shortLabels: Partial<Record<TradeSlug, string>> = {
  "solar-installers": "Solar and EV chargers",
  "pest-control": "Pest control",
  plasterers: "Plasterers",
  removals: "Removals",
  "window-cleaners": "Window cleaners",
  "skip-hire": "Skip hire",
  carpenters: "Carpenters",
  "appliance-repair": "Appliance repair",
  "damp-proofing-specialists": "Damp proofing",
  "garage-door-specialists": "Garage doors",
  "security-companies": "Security",
};

export type TradeNavItem = { slug: TradeSlug; label: string; href: string };
export type TradeNavGroup = { title: string; items: TradeNavItem[] };

const toItem = (trade: Trade): TradeNavItem => ({ slug: trade.slug, label: shortLabels[trade.slug] ?? trade.plural, href: `/${trade.slug}/` });

export function tradeNavGroups(): TradeNavGroup[] {
  const bySlug = new Map(trades.map((trade) => [trade.slug, trade]));
  const used = new Set<string>();
  const result: TradeNavGroup[] = groups.map((group) => ({
    title: group.title,
    items: group.slugs.flatMap((slug) => {
      const trade = bySlug.get(slug);
      if (!trade) return [];
      used.add(slug);
      return [toItem(trade)];
    }),
  })).filter((group) => group.items.length > 0);
  const rest = trades.filter((trade) => !used.has(trade.slug)).map(toItem);
  if (rest.length) result.push({ title: "More trades", items: rest });
  return result;
}

/** Quick links under the homepage search: the trades people look for most. */
export const popularTradeSlugs: TradeSlug[] = ["plumbers", "electricians", "roofers", "heating-engineers", "locksmiths", "painters-and-decorators", "landscapers", "kitchen-fitters"];

export function popularTrades(): TradeNavItem[] {
  return popularTradeSlugs.flatMap((slug) => {
    const trade = trades.find((item) => item.slug === slug);
    return trade ? [toItem(trade)] : [];
  });
}
