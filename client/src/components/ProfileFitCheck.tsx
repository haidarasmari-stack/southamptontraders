import { CalendarCheck, ShieldCheck } from "lucide-react";
import type { ReactNode } from "react";
import { Link } from "wouter";

/**
 * Key facts panel near the top of a profile. Every row comes from the profile's own data (address,
 * areas, registrations, contact details and research dates). Advice that applies to every business
 * lives on the trade pages and /reviews/, so profiles don't repeat it.
 */
export type FitRow = { label: string; value: ReactNode };

export function ProfileFitCheck({ name, rows }: { name: string; rows: FitRow[] }) {
  return <section className="content-panel profile-fit-panel" aria-labelledby="profile-fit-heading">
    <h2 id="profile-fit-heading">{name} at a glance</h2>
    <dl className="profile-fact-list">{rows.map((row) => <div key={row.label}><dt>{row.label}</dt><dd>{row.value}</dd></div>)}</dl>
  </section>;
}

export function LastCheckedChip({ label }: { label: string }) {
  return <p className="profile-checked"><CalendarCheck size={15} aria-hidden="true" /> {label}</p>;
}

export function contactSummary(phone: string, website: string) {
  if (phone && website) return "Phone and website published";
  if (phone) return "Phone published, no website found";
  if (website) return "Website published, no phone number found";
  return "No phone or website found in public sources";
}

export function listWithAnd(items: string[]) {
  if (items.length <= 1) return items[0] ?? "";
  return `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`;
}

/** Date of the last site-wide listing check (scripts/check-listings.ts; reports in research/listing-checks/). Shown on /reviews/. */
export const LAST_LISTING_SWEEP = "15 December 2026";

/**
 * Where this profile's details came from. What the directory does and does not check for every
 * listing is explained once, on /reviews/.
 */
export function ProfileSources({ children }: { children: ReactNode }) {
  return <section className="content-panel credentials-panel" aria-labelledby="profile-sources-heading"><ShieldCheck size={20} aria-hidden="true" /><div>
    <h2 id="profile-sources-heading">Sources</h2>
    {children}
    <p>A listing is not an endorsement. <Link className="text-link" href="/reviews/">What we check, and what we don't</Link>.</p>
  </div></section>;
}
