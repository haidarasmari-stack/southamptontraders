import entries from "./claimed-updates.json";

/**
 * Trust details that a business sends us after it claims its profile: links to its own pages on
 * review sites, and short notes of jobs it finished recently. The owner checks each one by hand
 * (the sender must reply from the business's published email or phone it back) before adding it
 * to claimed-updates.json, keyed by profile path such as "/builder/example-ltd/" or "/plumbers/example/".
 *
 * Rules, enforced by server/claimedUpdates.test.ts:
 * - Review links point to the business's page on a known review site. We never copy star scores,
 *   ratings or review text onto the site: homeowners read them at the source.
 * - Job notes say what, where (town or postcode district only) and when (month). No customer names,
 *   house numbers, prices or claims about quality. They are shown as "reported by the business".
 */

/** Review sites a claimed business can link to. Google needs a maps or reviews path. */
export const REVIEW_SITES: Array<{ label: string; host: RegExp; path?: RegExp }> = [
  { label: "Google", host: /^(www\.)?google\.(com|co\.uk)$/i, path: /^\/(maps|search)\b/i },
  { label: "Google", host: /^(maps\.app\.goo\.gl|g\.page|search\.google\.com)$/i },
  { label: "Trustpilot", host: /(^|\.)trustpilot\.com$/i },
  { label: "Checkatrade", host: /(^|\.)checkatrade\.com$/i },
  { label: "Which? Trusted Traders", host: /(^|\.)which\.co\.uk$/i },
  { label: "TrustATrader", host: /(^|\.)trustatrader\.com$/i },
  { label: "MyBuilder", host: /(^|\.)mybuilder\.com$/i },
  { label: "Rated People", host: /(^|\.)ratedpeople\.com$/i },
  { label: "Yell", host: /(^|\.)yell\.com$/i },
  { label: "Facebook", host: /(^|\.)facebook\.com$/i },
  { label: "Houzz", host: /(^|\.)houzz\.co\.uk$/i },
];

/** The review site a link belongs to, or undefined when it is not https or not on a known review site. */
export function reviewSiteFor(href: string) {
  let url: URL;
  try { url = new URL(href); } catch { return undefined; }
  if (url.protocol !== "https:") return undefined;
  return REVIEW_SITES.find((site) => site.host.test(url.hostname) && (!site.path || site.path.test(url.pathname)));
}

export type ClaimedReviewLink = { href: string; addedOn: string };
export type ClaimedJob = { month: string; area: string; work: string; link?: string };
export type ClaimedUpdate = {
  /** Date (YYYY-MM-DD) the owner confirmed the sender speaks for the business. */
  confirmedOn: string;
  reviewLinks?: ClaimedReviewLink[];
  jobs?: ClaimedJob[];
};

const byPath = entries as Record<string, ClaimedUpdate>;

/** Show at most this many job notes, newest first. */
export const MAX_JOBS_SHOWN = 4;

export function getClaimedUpdate(profilePath: string) {
  const entry = byPath[profilePath];
  if (!entry) return undefined;
  return {
    confirmedOn: entry.confirmedOn,
    reviewLinks: (entry.reviewLinks ?? []).flatMap((link) => {
      const site = reviewSiteFor(link.href);
      return site ? [{ ...link, label: site.label }] : [];
    }),
    jobs: [...(entry.jobs ?? [])].sort((left, right) => right.month.localeCompare(left.month)).slice(0, MAX_JOBS_SHOWN),
  };
}

export function claimedProfilePaths() {
  return Object.keys(byPath);
}

/** "2026-11" -> "November 2026". */
export function formatJobMonth(month: string) {
  const [year, monthNumber] = month.split("-").map(Number);
  return new Date(Date.UTC(year, monthNumber - 1, 1)).toLocaleDateString("en-GB", { month: "long", year: "numeric", timeZone: "UTC" });
}

/** Words that would turn a job note into a review or an advert. */
export const BANNED_JOB_WORDS = /\b(stars?|rated|rating|reviews?|5\/5|10\/10|best|cheapest|guaranteed|award[- ]winning|number one|no\.? ?1|£\s?\d)/i;
