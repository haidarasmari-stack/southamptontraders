import type { BuilderProfile } from "./catalog";

/**
 * Splits a list page into firms based locally and regional firms that list the area but are based
 * further away (for example Salisbury, Poole or Farnborough). The base comes only from the address or
 * postcode already in the profile. A profile with no published base stays in the local group, because
 * nothing on record says it is elsewhere.
 */

const FULL_POSTCODE = /\b([A-Z]{1,2}\d[A-Z\d]?)\s*\d[A-Z]{2}\b/;
const OUTCODE_ONLY = /\b([A-Z]{1,2}\d{1,2})\b/;

/** Towns named in profile addresses without a postcode, mapped to their outcode. */
const TOWN_OUTCODES: Array<[string, string]> = [
  ["Poole", "BH15"],
  ["Bournemouth", "BH1"],
  ["Salisbury", "SP1"],
  ["Shaftesbury", "SP7"],
  ["Portsmouth", "PO1"],
  ["Farnborough", "GU14"],
  ["Guildford", "GU1"],
];

const townIn = (address: string) => TOWN_OUTCODES.find(([town]) => new RegExp(`\\b${town}\\b`, "i").test(address));

/** The postcode district (outcode) a profile gives for its base, if any. */
export function baseOutcode(address: string): string | undefined {
  const upper = address.toUpperCase();
  const full = upper.match(FULL_POSTCODE)?.[1];
  if (full) return full;
  const outcode = upper.match(OUTCODE_ONLY)?.[1];
  if (outcode && /^(SO|PO|SP|BH|GU|RG)\d/.test(outcode)) return outcode;
  return townIn(address)?.[1];
}

/** Postcode districts counted as local for each launch area. Anything else is shown as regional. */
function isLocalOutcode(outcode: string, locationSlug: string) {
  const area = outcode.match(/^[A-Z]+/)?.[0] ?? "";
  const district = Number(outcode.slice(area.length).match(/^\d+/)?.[0] ?? NaN);
  if (locationSlug === "fareham") return area === "SO" || area === "PO";
  if (locationSlug === "new-forest") return area === "SO" || (area === "BH" && district >= 23 && district <= 25) || (area === "SP" && (district === 5 || district === 6));
  return area === "SO";
}

export function isRegionalFor(builder: Pick<BuilderProfile, "Full_Address_Or_Postcode">, locationSlug: string) {
  const outcode = baseOutcode(builder.Full_Address_Or_Postcode);
  return Boolean(outcode && !isLocalOutcode(outcode, locationSlug));
}

/** Keeps the incoming order inside each group. */
export function splitLocalRegional<T extends Pick<BuilderProfile, "Full_Address_Or_Postcode">>(list: T[], locationSlug: string) {
  const local: T[] = [];
  const regional: T[] = [];
  for (const builder of list) (isRegionalFor(builder, locationSlug) ? regional : local).push(builder);
  return { local, regional };
}

/** A town outside the launch areas named in the address (e.g. "Salisbury"), if any. */
export function namedOutOfAreaTown(address: string) {
  return townIn(address)?.[0];
}

export const LISTINGS_PER_PAGE = 20;

/**
 * A last page with fewer cards than this is folded into the page before it.
 * A page 2 holding one or two firms is mostly header and footer, and Google
 * reports such near-empty list pages as "Soft 404".
 */
export const MIN_LAST_PAGE_LISTINGS = 10;

export function pageCount(total: number) {
  const full = Math.max(1, Math.ceil(total / LISTINGS_PER_PAGE));
  const lastPageSize = total - (full - 1) * LISTINGS_PER_PAGE;
  return full > 1 && lastPageSize < MIN_LAST_PAGE_LISTINGS ? full - 1 : full;
}

/** Index range of the listings on a page. The last page also takes any short remainder. */
export function pageRange(page: number, total: number) {
  const start = (page - 1) * LISTINGS_PER_PAGE;
  const end = page >= pageCount(total) ? Math.max(total, start) : start + LISTINGS_PER_PAGE;
  return { start, end };
}

/** Parses a /page/N/ segment. Page 1 lives at the base URL, so "1" is not a valid page segment. */
export function parsePageParam(value: string | undefined, total: number): number | undefined {
  if (value === undefined) return 1;
  if (!/^[2-9]$|^[1-9]\d+$/.test(value)) return undefined;
  const page = Number(value);
  return page <= pageCount(total) ? page : undefined;
}

export function pagePath(basePath: string, page: number) {
  return page <= 1 ? basePath : `${basePath}page/${page}/`;
}
