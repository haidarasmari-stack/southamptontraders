import { ArrowUpRight, MessageSquareText } from "lucide-react";

/** Review sites whose business pages carry customer reviews, matched against a profile's source links. */
const REVIEW_SITES: Array<{ host: RegExp; label: string }> = [
  { host: /(^|\.)which\.co\.uk$/i, label: "Which? Trusted Traders" },
  { host: /(^|\.)checkatrade\.com$/i, label: "Checkatrade" },
  { host: /(^|\.)trustatrader\.com$/i, label: "TrustATrader" },
  { host: /(^|\.)mybuilder\.com$/i, label: "MyBuilder" },
  { host: /(^|\.)ratedpeople\.com$/i, label: "Rated People" },
];

export type ReviewLink = { label: string; href: string };

/** Google Maps search for the business, so homeowners can read its Google reviews at the source. */
export function googleReviewsUrl(name: string, place: string) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${name} ${place}`.trim())}`;
}

/** Review-site pages among a profile's sources, plus a Google Maps search. */
export function reviewLinks(name: string, place: string, sources: Array<{ href: string }> = []): ReviewLink[] {
  const links: ReviewLink[] = [];
  for (const source of sources) {
    let host = "";
    try { host = new URL(source.href).hostname; } catch { continue; }
    const site = REVIEW_SITES.find((item) => item.host.test(host));
    if (site && !links.some((link) => link.href === source.href)) links.push({ label: `Its ${site.label} page`, href: source.href });
  }
  links.push({ label: "Google reviews (search on Google Maps)", href: googleReviewsUrl(name, place) });
  return links;
}

/**
 * Points homeowners to the customer reviews a business already has elsewhere.
 * Scores are not copied onto the page: they change daily and we cannot check them.
 */
export default function ReviewsElsewhere({ name, place, sources, shared = [] }: { name: string; place: string; sources?: Array<{ href: string }>; shared?: ReviewLink[] }) {
  // Pages the business sent us come first; drop our own source links that point to the same page.
  const links = [...shared, ...reviewLinks(name, place, sources).filter((link) => !shared.some((item) => item.href === link.href))];
  return <section className="content-panel credentials-panel"><MessageSquareText size={20} aria-hidden="true" /><div>
    <h2>Read customer reviews</h2>
    <p>We link to reviews where customers left them rather than copy star scores here, because scores change every day and we can't check each one. Read them at the source:</p>
    <ul className="reviews-elsewhere-list">{links.map((link) => <li key={link.href}><a href={link.href} target="_blank" rel="noopener noreferrer nofollow">{link.label} <ArrowUpRight size={13} aria-hidden="true" /></a></li>)}</ul>
    <p>Check the name and address match this business. Read the newest and the lowest reviews, and how the business replied.</p>
  </div></section>;
}
