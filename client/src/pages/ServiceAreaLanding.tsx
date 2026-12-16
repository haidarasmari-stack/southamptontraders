import { ArrowRight, MapPin } from "lucide-react";
import { AreaCostSection, ServiceCostSection } from "@/components/PageDetail";
import { PlanYourProjectSection, type FindBuildersFocus } from "@/components/MoneyPageLinks";
import { Link, useParams } from "wouter";
import LocalContactsSection from "@/components/LocalContacts";
import PagedBuilderList from "@/components/PagedBuilderList";
import { pageCount, pageRange, pagePath, parsePageParam, splitLocalRegional } from "@/data/locality";
import { Breadcrumbs } from "@/components/SiteFrame";
import {
  getBuildersForServiceInLocation,
  getLocation,
  getService,
  hasServiceAreaPage,
  locations,
  serviceHeading,
  serviceSearchCopy,
  services,
  serviceTrade,
} from "@/data/catalog";
import { buildBreadcrumbJsonLd, buildCollectionPageJsonLd, serializeJsonLd, serviceAreaBreadcrumbItems } from "@/data/jsonld";
import { metaForPath, SITE_ORIGIN, usePageMeta } from "@/lib/seo";
import NotFound from "@/pages/NotFound";
import { hasTradeAreaPage } from "@/data/trades";
import { CostFactors, FaqSection, HiringSummary, MaterialCalculators } from "@/components/HomeownerGuidance";
import { RelatedTradesForService, ServiceDecisionChecklist } from "@/components/RelatedTrades";
import { faqsForServiceArea, localPlanningContext } from "@/data/serviceGuidance";

export default function ServiceAreaLanding() {
  const { slug: serviceSlug, area: locationSlug, page: pageParam } = useParams<{ slug: string; area: string; page?: string }>();
  const basePath = `/services/${serviceSlug}/${locationSlug}/`;
  const service = getService(serviceSlug);
  const place = getLocation(locationSlug);
  const valid = Boolean(service && place && hasServiceAreaPage(serviceSlug, locationSlug));
  const allProfiles = valid ? getBuildersForServiceInLocation(serviceSlug, locationSlug) : [];
  const page = parsePageParam(pageParam, allProfiles.length);
  const path = pagePath(basePath, page ?? 1);
  const meta = metaForPath(path);
  usePageMeta(meta);
  if (!service || !place || !valid || !page) return <NotFound />;

  const trade = serviceTrade(service.slug);
  const heading = `${serviceHeading(service.slug)} in ${place.name}`;
  const planningContext = localPlanningContext(place.slug);
  const profiles = allProfiles;
  const { local, regional } = splitLocalRegional(profiles, place.slug);
  const { start: firstPosition, end: lastPosition } = pageRange(page, profiles.length);
  const visibleProfiles = [...local, ...regional].slice(firstPosition, lastPosition);
  const isFirstPage = page === 1;
  const pageUrl = `${SITE_ORIGIN}${path}`;
  const checks = serviceSearchCopy[service.slug]?.checks ?? [];
  const otherAreas = locations.filter((location) => location.slug !== place.slug && hasServiceAreaPage(service.slug, location.slug));
  const otherServices = services.filter((item) => item.slug !== service.slug && hasServiceAreaPage(item.slug, place.slug));

  const breadcrumbItems = [
    ...serviceAreaBreadcrumbItems(service, place, `${SITE_ORIGIN}${basePath}`, SITE_ORIGIN).map((crumb, index, all) => index === all.length - 1 && !isFirstPage ? { ...crumb, href: basePath } : crumb),
    ...(isFirstPage ? [] : [{ name: `Page ${page}`, url: pageUrl }]),
  ];
  const breadcrumbData = buildBreadcrumbJsonLd(breadcrumbItems.map(({ name, url }) => ({ name, url })));
  const collectionData = buildCollectionPageJsonLd(SITE_ORIGIN, pageUrl, { name: meta.title, description: meta.description }, visibleProfiles, undefined, firstPosition);

  return (
    <div className="page wrap">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbData) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(collectionData) }} />
      <Breadcrumbs schema={false} items={breadcrumbItems.map(({ name, href }) => ({ label: name, ...(href ? { href } : {}) }))} />
      <div className="page-heading">
        <p className="eyebrow">{service.name} · {place.name} ({place.postcodeCoverage})</p>
        <h1>{heading}{isFirstPage ? "" : `: page ${page} of ${pageCount(profiles.length)}`}</h1>
        <p className="section-intro">Southampton Traders currently lists {profiles.length} businesses in {place.name} that include {service.name.toLowerCase()} among their services. Compare their profiles, then call or visit each company's website to discuss your project. We add more as each business is checked, and listing is not an endorsement.</p>
      </div>

      {(service.slug === "plumbing" || service.slug === "electrical-services") && <p className="results-disclaimer">Looking for a dedicated {service.slug === "plumbing" ? "plumber or heating engineer" : "electrician"}? See our researched <Link href={`/${service.slug === "plumbing" ? "plumbers" : "electricians"}/${hasTradeAreaPage(service.slug === "plumbing" ? "plumbers" : "electricians", place.slug) ? `${place.slug}/` : ""}`}>{service.slug === "plumbing" ? "plumbers" : "electricians"} in Southampton and Hampshire</Link>, with {service.slug === "plumbing" ? "Gas Safe" : "NICEIC and NAPIT"} checks.</p>}
      <section className="section-block">
        <div className="section-heading"><div><p className="eyebrow">Current directory listings</p><h2>{profiles.length} {trade.toLowerCase()} listed in {place.name}</h2></div><Link className="text-link" href={`/builders/${place.slug}/?service=${service.slug}`}>Filter and sort these results <ArrowRight size={16} aria-hidden="true" /></Link></div>
        <PagedBuilderList local={local} regional={regional} page={page} basePath={basePath} placeName={place.name} label={heading} sponsoredFor={(builder) => builder.sponsoredServiceSlugs.includes(service.slug)} />
      </section>

      {isFirstPage && <>
      {planningContext && <section className="section-block local-planning-context" aria-labelledby="local-planning-context-title">
        <p className="eyebrow">Local project context</p>
        <h2 id="local-planning-context-title">Planning checks for {place.name}</h2>
        <p>{planningContext.council} is the planning authority listed for this launch area. {planningContext.note}</p>
        <p>Coverage areas and council boundaries are not always identical. Confirm requirements for the exact property with the relevant authority before agreeing project plans. <Link className="text-link" href="/guides/planning-permission/">Read our planning-permission guide</Link>.</p>
      </section>}

      {checks.length > 0 && <section className="section-block southampton-answer-section" aria-labelledby="service-area-checks">
        <p className="eyebrow">Before you call</p>
        <h2 id="service-area-checks">What to ask {trade.toLowerCase()} in {place.name}</h2>
        <div className="southampton-answer-grid">{checks.map((check) => <article key={check.heading}><h3>{check.heading}</h3><p>{check.body}</p></article>)}</div>
      </section>}

      {(service.slug === "extensions" || service.slug === "loft-conversions") && <>
        {place.slug === "southampton"
          ? <ServiceCostSection serviceSlug={service.slug} title={`How much ${service.slug === "extensions" ? "does an extension" : "does a loft conversion"} cost in Southampton?`} />
          : <AreaCostSection locationSlug={place.slug} />}
        <PlanYourProjectSection locationSlug={place.slug} focus={service.slug as FindBuildersFocus} />
      </>}

      <CostFactors serviceSlug={service.slug} title={`What affects the price of ${service.name.toLowerCase()} in ${place.name}`} />
      <MaterialCalculators serviceSlug={service.slug} serviceName={service.name} />
      <ServiceDecisionChecklist serviceSlug={service.slug} placeName={place.name} />
      <HiringSummary title={`How to check ${trade.toLowerCase()} before you hire`} />
      <LocalContactsSection locationSlug={place.slug} tradeLabel={trade.toLowerCase()} />
      <FaqSection faqs={faqsForServiceArea(service.slug, place.slug)} title={`${trade} in ${place.name}: common questions`} pageUrl={pageUrl} />
      <RelatedTradesForService serviceSlug={service.slug} placeSlug={place.slug} />
      </>}

      {otherAreas.length > 0 && <section className="browse-more"><h2>{trade} in nearby areas</h2><div className="inline-link-list">{otherAreas.map((location) => <Link key={location.slug} href={`/services/${service.slug}/${location.slug}/`}><MapPin size={14} aria-hidden="true" />{location.name}<ArrowRight size={14} aria-hidden="true" /></Link>)}</div></section>}
      {otherServices.length > 0 && <section className="browse-more"><h2>Other building services in {place.name}</h2><div className="inline-link-list">{otherServices.map((item) => <Link key={item.slug} href={`/services/${item.slug}/${place.slug}/`}>{serviceTrade(item.slug)}<ArrowRight size={14} aria-hidden="true" /></Link>)}</div></section>}
      <p className="results-disclaimer">Business details are compiled from public company or trade sources. Being listed is not an endorsement; details and availability can change. <Link href={`/locations/${place.slug}/`}>See all builders in {place.name}</Link>.</p>
    </div>
  );
}
