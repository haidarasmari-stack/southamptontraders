import facts from "./listing-facts.json";
import { serviceName, type BuilderProfile } from "./catalog";
import { namedOutOfAreaTown } from "./locality";

/**
 * "At a glance" facts for listing cards. Each one comes from evidence already written into the
 * profile summary (Companies House, Federation of Master Builders or the company's own website),
 * extracted by scripts/build-listing-facts.mjs. No ratings, badges or credentials are added.
 */
type ListingFacts = {
  companiesHouseActive?: boolean;
  fmbListed?: boolean;
  since?: { year: number; source: "Companies House" | "company" };
};

export type GlanceFact = { label: string; detail: string; source: string };

const factsBySlug = facts as Record<string, ListingFacts>;

export function glanceFacts(builder: Pick<BuilderProfile, "slug">): GlanceFact[] {
  const entry = factsBySlug[builder.slug];
  if (!entry) return [];
  const items: GlanceFact[] = [];
  if (entry.companiesHouseActive) items.push({ label: "Companies House: active", detail: "Recorded as an active company on Companies House when this profile was researched.", source: "Companies House" });
  if (entry.since) items.push(entry.since.source === "Companies House"
    ? { label: `Incorporated ${entry.since.year}`, detail: "Incorporation year recorded on Companies House.", source: "Companies House" }
    : { label: `Trading since ${entry.since.year}`, detail: "Year stated by the business on its own website or trade profile.", source: "the company's own website or trade profile" });
  if (entry.fmbListed) items.push({ label: "FMB listed", detail: "Has a profile in the Federation of Master Builders directory. Check current membership on the FMB website.", source: "the Federation of Master Builders directory" });
  return items;
}

/** One short line: the primary service, then up to two others. */
export function cardSpeciality(builder: Pick<BuilderProfile, "primaryServiceSlug" | "serviceSlugs">) {
  const primary = builder.primaryServiceSlug || builder.serviceSlugs[0] || "";
  const others = builder.serviceSlugs.filter((slug) => slug !== primary);
  const shown = others.slice(0, 2).map((slug) => serviceName(slug).toLowerCase());
  const extra = others.length - shown.length;
  const tail = shown.length ? `, also ${shown.join(", ")}${extra > 0 ? ` +${extra} more` : ""}` : "";
  return `${serviceName(primary)}${tail}`;
}

const POSTCODE = /\b[A-Z]{1,2}\d[A-Z\d]?\s*\d[A-Z]{2}\b/;

/** One short line for where the business is based: postcode (if published) and area. */
export function cardBase(builder: Pick<BuilderProfile, "Full_Address_Or_Postcode" | "Primary_Location">) {
  const postcode = builder.Full_Address_Or_Postcode.match(POSTCODE)?.[0];
  const town = namedOutOfAreaTown(builder.Full_Address_Or_Postcode);
  if (town) return postcode ? `${postcode}, ${town}` : town;
  // A postcode outside the SO area is shown on its own rather than paired with the launch area's name.
  if (postcode && !postcode.startsWith("SO")) return postcode;
  return postcode ? `${postcode}, ${builder.Primary_Location}` : builder.Primary_Location;
}

const CARD_SUMMARY_LIMIT = 190;

/** The first sentence of the profile write-up, cut at a word if it runs long. The full write-up stays on the profile page. */
export function cardSummary(builder: Pick<BuilderProfile, "Unique_Profile_Summary">) {
  const text = builder.Unique_Profile_Summary.trim();
  if (!text) return "";
  const first = text.match(/^.+?[.!?](?=\s+[A-Z]|$)/)?.[0] ?? text;
  if (first.length <= CARD_SUMMARY_LIMIT) return first;
  const cut = first.slice(0, CARD_SUMMARY_LIMIT);
  return `${cut.slice(0, cut.lastIndexOf(" ")).replace(/[,;:]$/, "")}…`;
}
