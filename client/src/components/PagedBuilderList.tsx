import { ArrowLeft, ArrowRight } from "lucide-react";
import { Link } from "wouter";
import BuilderCard from "@/components/BuilderCard";
import type { BuilderProfile } from "@/data/catalog";
import { pageCount, pagePath, pageRange } from "@/data/locality";

/** The profiles shown on one page: local firms first, then regional ones, 20 at a time (a short remainder joins the last page). */
export function pageSlice(local: BuilderProfile[], regional: BuilderProfile[], page: number) {
  const { start, end } = pageRange(page, local.length + regional.length);
  return {
    start,
    local: local.slice(start, end),
    regional: regional.slice(Math.max(0, start - local.length), Math.max(0, end - local.length)),
  };
}

export function Pager({ basePath, page, total, label }: { basePath: string; page: number; total: number; label: string }) {
  const pages = pageCount(total);
  if (pages <= 1) return null;
  return <nav className="listing-pager" aria-label={`${label}: pages`}>
    {page > 1 ? <Link className="listing-pager-step" href={pagePath(basePath, page - 1)} rel="prev"><ArrowLeft size={15} aria-hidden="true" />Previous</Link> : <span className="listing-pager-step is-disabled" aria-hidden="true"><ArrowLeft size={15} />Previous</span>}
    <ol>{Array.from({ length: pages }, (_, index) => index + 1).map((number) => <li key={number}>
      {number === page
        ? <span className="listing-pager-current" aria-current="page">{number}</span>
        : <Link href={pagePath(basePath, number)} aria-label={`Page ${number}`}>{number}</Link>}
    </li>)}</ol>
    {page < pages ? <Link className="listing-pager-step" href={pagePath(basePath, page + 1)} rel="next">Next<ArrowRight size={15} aria-hidden="true" /></Link> : <span className="listing-pager-step is-disabled" aria-hidden="true">Next<ArrowRight size={15} /></span>}
  </nav>;
}

/**
 * Concise listing cards for a location or service page, 20 per page with plain links between pages,
 * so every page is crawlable. Firms based outside the area are grouped under their own heading.
 */
export default function PagedBuilderList({ local, regional, page, basePath, placeName, label, sponsoredFor }: {
  local: BuilderProfile[];
  regional: BuilderProfile[];
  page: number;
  basePath: string;
  /** Set on area pages; regional firms are only split out where there is an area. */
  placeName?: string;
  label: string;
  sponsoredFor: (builder: BuilderProfile) => boolean;
}) {
  const total = local.length + regional.length;
  const slice = pageSlice(local, regional, page);
  const shownTo = slice.start + slice.local.length + slice.regional.length;
  const cards = (list: BuilderProfile[]) => <div className="builder-card-list">{list.map((builder) => <BuilderCard key={builder.slug} builder={builder} sponsored={sponsoredFor(builder)} />)}</div>;
  return <>
    {pageCount(total) > 1 && <p className="results-disclaimer">Showing {slice.start + 1}–{shownTo} of {total} profiles{placeName && regional.length ? ` (${local.length} based locally, ${regional.length} regional)` : ""}. Each card is a short summary; open a profile for its full details and sources.</p>}
    {slice.local.length > 0 && cards(slice.local)}
    {slice.regional.length > 0 && placeName && <div className="regional-group">
      <div className="section-heading"><div><p className="eyebrow">Based outside {placeName}</p><h3 id="regional-firms">Regional firms serving {placeName}</h3></div></div>
      <p className="results-disclaimer">These firms list {placeName} among the areas they cover, but the address on their profile is further away. Check that they work at your address before you ask for a quote.</p>
      {cards(slice.regional)}
    </div>}
    <Pager basePath={basePath} page={page} total={total} label={label} />
  </>;
}
