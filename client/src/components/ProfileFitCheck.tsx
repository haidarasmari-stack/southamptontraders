import { CalendarCheck } from "lucide-react";

/**
 * "Is this business a good fit?" panel near the top of a profile. Every row comes from the profile's
 * own data (services, areas, registrations, contact details and research dates). Things the directory
 * does not record, such as job size, call-out charges and response times, are listed as questions to
 * ask rather than guessed.
 */
export type FitRow = { label: string; value: string };

export function ProfileFitCheck({ name, rows, askAbout }: { name: string; rows: FitRow[]; askAbout: string[] }) {
  return <section className="content-panel profile-fit-panel" aria-labelledby="profile-fit-heading">
    <p className="eyebrow">Quick fit check</p>
    <h2 id="profile-fit-heading">Is {name} right for your job?</h2>
    <dl className="profile-fact-list">{rows.map((row) => <div key={row.label}><dt>{row.label}</dt><dd>{row.value}</dd></div>)}</dl>
    <h3>Not published here: ask when you call</h3>
    <ul className="guidance-list">{askAbout.map((item) => <li key={item}>{item}</li>)}</ul>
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

/** Questions every homeowner should ask, since the directory does not record the answers. */
export function fitQuestions(trade: string) {
  return [
    "Whether they cover your postcode, and whether there is a travel or call-out charge.",
    `Whether they take on jobs your size: some ${trade} only take larger projects, others prefer small repairs.`,
    "How soon they could visit or start, and how they confirm a price in writing.",
  ];
}

/** Date of the last site-wide listing check (scripts/check-listings.ts; reports in research/listing-checks/). */
export const LAST_LISTING_SWEEP = "15 December 2026";

/**
 * Plain list of what the directory did and did not check for this profile, so "researched" means
 * something specific. `checked` items come from the profile's own data; the "not checked" list is fixed.
 */
export function WhatWeChecked({ checked, notChecked }: { checked: string[]; notChecked?: string[] }) {
  const missing = notChecked ?? [
    "Insurance. Ask for a current public liability certificate and check the expiry date.",
    "Quality of work, prices or availability. We do not inspect jobs or collect reviews.",
    "That memberships are still current. Search the scheme's own register before you rely on it.",
  ];
  return <section className="content-panel what-we-checked" aria-labelledby="what-we-checked-heading">
    <p className="eyebrow">How this profile was checked</p>
    <h2 id="what-we-checked-heading">What we checked, and what we didn't</h2>
    <h3>Checked</h3>
    <ul className="guidance-list">{checked.map((item) => <li key={item}>{item}</li>)}</ul>
    <h3>Not checked</h3>
    <ul className="guidance-list">{missing.map((item) => <li key={item}>{item}</li>)}</ul>
  </section>;
}
