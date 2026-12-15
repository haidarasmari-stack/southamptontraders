import listedDates from "./builder-listed-dates.json";
import details from "./profile-details.json";
import { locations } from "./catalog";

/**
 * Extra profile details read from each company's own website: the places it says it covers and
 * the trade bodies or schemes it names in words (logos alone are not counted). Each entry records
 * the page it came from and the date it was checked. Nothing is inferred, and no ratings are kept.
 */
export type TradeBodyKey =
  | "fmb" | "trustmark" | "nhbc" | "checkatrade" | "which" | "bwc" | "chas"
  | "safecontractor" | "fsb" | "builduk" | "guild" | "fbsc";

type ProfileDetails = {
  areasCovered: string[];
  bodies?: TradeBodyKey[];
  guarantee?: string;
  source: string;
  checked: string;
};

/** Where a homeowner can check each body's own records. */
export const TRADE_BODIES: Record<TradeBodyKey, { name: string; href?: string }> = {
  fmb: { name: "Federation of Master Builders", href: "https://www.fmb.org.uk/" },
  trustmark: { name: "TrustMark", href: "https://www.trustmark.org.uk/" },
  nhbc: { name: "NHBC", href: "https://www.nhbc.co.uk/" },
  checkatrade: { name: "Checkatrade", href: "https://www.checkatrade.com/" },
  which: { name: "Which? Trusted Traders", href: "https://trustedtraders.which.co.uk/" },
  bwc: { name: "Buy With Confidence (Trading Standards)", href: "https://www.buywithconfidence.gov.uk/" },
  chas: { name: "CHAS", href: "https://www.chas.co.uk/" },
  safecontractor: { name: "SafeContractor", href: "https://www.safecontractor.com/" },
  fsb: { name: "Federation of Small Businesses", href: "https://www.fsb.org.uk/" },
  builduk: { name: "Build UK", href: "https://builduk.org/" },
  guild: { name: "Guild of Builders and Contractors", href: "https://www.buildersguild.co.uk/" },
  // No official website we could confirm, so no link.
  fbsc: { name: "Federation of Building Specialist Contractors" },
};

const bySlug = details as Record<string, ProfileDetails>;

const LOCATION_SLUG_BY_NAME = new Map(locations.map((location) => [location.name.toLowerCase(), location.slug]));

export type ProfileArea = { name: string; locationSlug?: string };

export function getProfileDetails(slug: string) {
  const entry = bySlug[slug];
  if (!entry) return undefined;
  return {
    areas: entry.areasCovered.map((name): ProfileArea => ({ name, locationSlug: LOCATION_SLUG_BY_NAME.get(name.toLowerCase()) })),
    bodies: (entry.bodies ?? []).map((key) => ({ key, ...TRADE_BODIES[key] })),
    guarantee: entry.guarantee,
    source: entry.source,
    checked: entry.checked,
  };
}

export function profileDetailSlugs() {
  return Object.keys(bySlug);
}

/** "14 December 2026" */
export function formatCheckedDate(iso: string) {
  return new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
}

/** Date each builder profile first appeared in the directory (from the repository history, see scripts/build-builder-listed-dates.py). */
export function builderListedDate(slug: string): string | undefined {
  return (listedDates as Record<string, string>)[slug];
}
