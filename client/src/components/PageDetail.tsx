import { ArrowRight, ArrowUpRight } from "lucide-react";
import { splitLocalRegional } from "@/data/locality";
import { Link } from "wouter";
import { areaDetails, serviceDetails, type AreaCostExample, type ContentLink, type ContentStep } from "@/data/pageContent";
import { getBuildersForLocation, getBuildersForServiceInLocation, getLocation, hasServiceAreaPage, serviceHeading, services } from "@/data/catalog";
import { estimateCost, formatRange, getProjectType } from "@/lib/extensionCost";

function StepGrid({ items }: { items: ContentStep[] }) {
  return <div className="southampton-answer-grid">{items.map((item) => <article key={item.heading}><h3>{item.heading}</h3><p>{item.body}</p></article>)}</div>;
}

function LinkList({ links }: { links: ContentLink[] }) {
  return <div className="inline-link-list">{links.map((link) => link.href.startsWith("/")
    ? <Link key={link.href} href={link.href}>{link.label}<ArrowRight size={14} aria-hidden="true" /></Link>
    : <a key={link.href} href={link.href} target="_blank" rel="noreferrer">{link.label}<ArrowUpRight size={14} aria-hidden="true" /></a>)}</div>;
}

export function AreaDetailSection({ locationSlug }: { locationSlug: string }) {
  const detail = areaDetails[locationSlug];
  if (!detail) return null;
  return <section className="section-block southampton-answer-section" aria-labelledby="area-detail-title">
    <p className="eyebrow">Local guide</p>
    <h2 id="area-detail-title">{detail.heading}</h2>
    {detail.intro.map((paragraph) => <p key={paragraph.slice(0, 40)}>{paragraph}</p>)}
    <StepGrid items={detail.points} />
    <h3 className="page-detail-subheading">Further reading</h3>
    <LinkList links={detail.links} />
  </section>;
}

/** Rough budget ranges for an area's typical projects, worked out with the cost calculator's own rates. */
export function areaCostRows(locationSlug: string) {
  return costRows(areaDetails[locationSlug]?.costExamples ?? [], locationSlug);
}

/** Budget ranges for a service page's examples, priced at Southampton rates. */
export function serviceCostRows(serviceSlug: string) {
  return costRows(serviceDetails[serviceSlug]?.costExamples ?? [], "southampton");
}

function costRows(examples: AreaCostExample[], locationSlug: string) {
  return examples.map((example) => ({
    ...example,
    serviceSlug: getProjectType(example.projectType)?.serviceSlug ?? "extensions",
    range: formatRange(estimateCost({ projectType: example.projectType, finish: "standard", area: example.area, locationSlug, kitchen: false, bathroom: false, fees: true, includeVat: false }).total),
  }));
}

export function AreaCostSection({ locationSlug }: { locationSlug: string }) {
  const detail = areaDetails[locationSlug];
  const place = getLocation(locationSlug);
  const rows = areaCostRows(locationSlug);
  if (!detail || !place || !rows.length) return null;
  return <section className="section-block southampton-answer-section" aria-labelledby="area-cost-title">
    <p className="eyebrow">Budget guide</p>
    <h2 id="area-cost-title">Typical building costs in {place.name}</h2>
    {detail.costIntro && <p>{detail.costIntro}</p>}
    <div className="southampton-answer-grid">{rows.map((row) => <article key={row.label}>
      <h3>{row.label}</h3>
      <p><strong>{row.range}</strong> plus VAT</p>
      <p>{row.note}</p>
    </article>)}</div>
    <p className="results-disclaimer">Estimates only, not quotes from listed businesses. Prices depend on the house, ground conditions, design and specification. Add about 10% contingency.</p>
    <div className="inline-link-list"><Link href="/extension-cost-calculator/">Work out your own project in the cost calculator<ArrowRight size={14} aria-hidden="true" /></Link></div>
  </section>;
}

/** What the listed businesses in an area say they do, and which neighbourhoods the page covers. */
export function AreaCoverageSection({ locationSlug }: { locationSlug: string }) {
  const detail = areaDetails[locationSlug];
  const place = getLocation(locationSlug);
  if (!detail?.places || !place) return null;
  const listed = getBuildersForLocation(locationSlug);
  const { local, regional } = splitLocalRegional(listed, locationSlug);
  const serviceCounts = services
    .map((service) => ({ service, count: getBuildersForServiceInLocation(service.slug, locationSlug).length }))
    .filter((entry) => entry.count > 0)
    .sort((left, right) => right.count - left.count);
  return <section className="section-block southampton-answer-section" aria-labelledby="area-coverage-title">
    <p className="eyebrow">{place.name} ({place.postcodeCoverage})</p>
    <h2 id="area-coverage-title">Local builders in {place.name} at a glance</h2>
    <p>{listed.length} business profiles are listed for {place.name}. {regional.length ? `${local.length} are based in or near ${place.name}, or publish no address; ${regional.length} are regional firms based further away that list it as part of their area, shown after the local firms.` : `All of them are based in or near ${place.name}, or publish no address.`} This page covers {detail.places.slice(0, -1).join(", ")} and {detail.places[detail.places.length - 1]}.</p>
    <h3 className="page-detail-subheading">What {place.name} builders list</h3>
    <ul className="area-service-counts">{serviceCounts.map(({ service, count }) => <li key={service.slug}>
      {hasServiceAreaPage(service.slug, locationSlug)
        ? <Link href={`/services/${service.slug}/${locationSlug}/`}>{serviceHeading(service.slug)} in {place.name}</Link>
        : <Link href={`/builders/${locationSlug}/?service=${service.slug}`}>{service.name}</Link>}
      {": "}{count} {count === 1 ? "profile" : "profiles"}
    </li>)}</ul>
  </section>;
}

export function ServiceCostSection({ serviceSlug, title }: { serviceSlug: string; title: string }) {
  const detail = serviceDetails[serviceSlug];
  const rows = serviceCostRows(serviceSlug);
  if (!detail || !rows.length) return null;
  return <section className="section-block southampton-answer-section" aria-labelledby="service-cost-title">
    <p className="eyebrow">Budget guide · 2026 prices</p>
    <h2 id="service-cost-title">{title}</h2>
    {detail.costIntro && <p>{detail.costIntro}</p>}
    <div className="southampton-answer-grid">{rows.map((row) => <article key={row.label}>
      <h3>{row.label}</h3>
      <p><strong>{row.range}</strong> plus VAT</p>
      <p>{row.note}</p>
    </article>)}</div>
    <p className="results-disclaimer">Estimates only, not quotes from listed businesses. Prices depend on the house, ground conditions, design and specification. Add about 10% contingency.</p>
    <div className="inline-link-list"><Link href="/extension-cost-calculator/">Work out your own project in the cost calculator<ArrowRight size={14} aria-hidden="true" /></Link></div>
  </section>;
}

export function ServiceDetailSection({ serviceSlug }: { serviceSlug: string }) {
  const detail = serviceDetails[serviceSlug];
  if (!detail) return null;
  return <section className="section-block southampton-answer-section" aria-labelledby="service-detail-title">
    <p className="eyebrow">Homeowner guide</p>
    <h2 id="service-detail-title">{detail.heading}</h2>
    {detail.intro.map((paragraph) => <p key={paragraph.slice(0, 40)}>{paragraph}</p>)}
    <h3 className="page-detail-subheading">{detail.typesHeading}</h3>
    <StepGrid items={detail.types} />
    <h3 className="page-detail-subheading">{detail.stepsHeading}</h3>
    <StepGrid items={detail.steps} />
    <h3 className="page-detail-subheading">{detail.localHeading}</h3>
    <StepGrid items={detail.local} />
    <h3 className="page-detail-subheading">Further reading</h3>
    <LinkList links={detail.links} />
  </section>;
}
