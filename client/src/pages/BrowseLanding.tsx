import { ArrowRight, MapPin } from "lucide-react";
import { Link, useParams } from "wouter";
import PagedBuilderList from "@/components/PagedBuilderList";
import { Breadcrumbs } from "@/components/SiteFrame";
import OwnerProjectGallery from "@/components/OwnerProjectGallery";
import { PlanYourProjectSection, type FindBuildersFocus } from "@/components/MoneyPageLinks";
import { getBuildersForLocation, getBuildersForService, getLocation, getService, hasServiceAreaPage, locations, serviceHeading, services, serviceTrade, sortSponsoredBuilders } from "@/data/catalog";
import { buildBreadcrumbJsonLd, buildCollectionPageJsonLd, buildSouthamptonLandingJsonLd, serializeJsonLd } from "@/data/jsonld";
import { ownerProjectPhotos } from "@/data/projectPhotos";
import { metaForPath, SITE_ORIGIN, usePageMeta } from "@/lib/seo";
import NotFound from "@/pages/NotFound";
import { CostFactors, FaqSection, HiringSummary, MaterialCalculators } from "@/components/HomeownerGuidance";
import { AreaCostSection, AreaCoverageSection, AreaDetailSection, ServiceCostSection, ServiceDetailSection } from "@/components/PageDetail";
import { faqsForLocation, faqsForService, localGuides } from "@/data/serviceGuidance";
import { pageCount, pageRange, pagePath, parsePageParam, splitLocalRegional } from "@/data/locality";
import { neighbourhoodPath, neighbourhoods } from "@/data/neighbourhoods";
import { RelatedTradesForService, ServiceDecisionChecklist } from "@/components/RelatedTrades";
import { hasTradeAreaPage, tradeAreaCount, trades } from "@/data/trades";

const servicePhotos = {
  "loft-conversions": [ownerProjectPhotos.roofFrame, ownerProjectPhotos.rafterDetail],
  roofing: [ownerProjectPhotos.roofTiles],
  renovations: [ownerProjectPhotos.roomInProgress, ownerProjectPhotos.interiorFinish],
};

export default function BrowseLanding({ kind }: { kind: "service" | "location" }) {
  const { slug, page: pageParam } = useParams<{ slug: string; page?: string }>();
  const item = kind === "service" ? getService(slug) : getLocation(slug);
  const name = item?.name ?? "Local building work";
  const basePath = kind === "service" ? `/services/${slug}/` : `/locations/${slug}/`;
  const relatedBuilders = kind === "service" ? getBuildersForService(slug) : sortSponsoredBuilders(getBuildersForLocation(slug));
  const pageLabel = kind === "service" ? `${serviceTrade(slug)} in Southampton & Hampshire` : `Builders in ${name}`;
  const crossLinkHref = (relatedSlug: string) => {
    const [serviceSlug, locationSlug] = kind === "service" ? [slug, relatedSlug] : [relatedSlug, slug];
    if (hasServiceAreaPage(serviceSlug, locationSlug)) return `/services/${serviceSlug}/${locationSlug}/`;
    return kind === "service" ? `/locations/${relatedSlug}/` : `/services/${relatedSlug}/`;
  };
  const crossLinkLabel = (relatedSlug: string) => kind === "service"
    ? `${serviceTrade(slug)} in ${getLocation(relatedSlug)?.name ?? relatedSlug}`
    : `${serviceTrade(relatedSlug)} in ${name}`;
  const page = parsePageParam(pageParam, relatedBuilders.length);
  const path = pagePath(basePath, page ?? 1);
  const meta = metaForPath(path);
  usePageMeta(meta);
  if (!item || !page) return <NotFound />;

  const { local, regional } = kind === "location" ? splitLocalRegional(relatedBuilders, slug) : { local: relatedBuilders, regional: [] };
  const ordered = [...local, ...regional];
  const { start: firstPosition, end: lastPosition } = pageRange(page, ordered.length);
  const visibleBuilders = ordered.slice(firstPosition, lastPosition);
  const pages = pageCount(ordered.length);
  const isFirstPage = page === 1;
  const crossLinks = kind === "service" ? locations.filter((location) => relatedBuilders.some((builder) => builder.locationSlugs.includes(location.slug))) : services.filter((service) => relatedBuilders.some((builder) => builder.serviceSlugs.includes(service.slug)));
  const southamptonServices = kind === "location" && slug === "southampton"
    ? services.filter((service) => relatedBuilders.some((builder) => builder.serviceSlugs.includes(service.slug)))
    : [];
  const breadcrumbData = buildBreadcrumbJsonLd([
    { name: "Home", url: `${SITE_ORIGIN}/` },
    { name: pageLabel, url: `${SITE_ORIGIN}${basePath}` },
    ...(isFirstPage ? [] : [{ name: `Page ${page}`, url: `${SITE_ORIGIN}${path}` }]),
  ]);
  // ItemList markup lists only the profiles visible on this page, numbered from their place in the full list.
  const collectionStructuredData = kind === "location" && slug === "southampton" && isFirstPage
    ? buildSouthamptonLandingJsonLd(SITE_ORIGIN, `${SITE_ORIGIN}${path}`, visibleBuilders, relatedBuilders.length)
    : buildCollectionPageJsonLd(SITE_ORIGIN, `${SITE_ORIGIN}${path}`, { name: meta.title, description: meta.description }, visibleBuilders, kind === "location" && "postcodeCoverage" in item ? { name: item.name, postalCode: item.postcodeCoverage } : undefined, firstPosition);
  const localGuide = kind === "location" ? localGuides[slug] : undefined;
  const relevantPhotos = kind === "service" ? servicePhotos[slug as keyof typeof servicePhotos] ?? [] : [];
  return (
    <div className="page wrap">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbData) }} />
      {collectionStructuredData && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(collectionStructuredData) }} />}
      <Breadcrumbs schema={false} items={isFirstPage ? [{ label: "Home", href: "/" }, { label: pageLabel }] : [{ label: "Home", href: "/" }, { label: pageLabel, href: basePath }, { label: `Page ${page}` }]} />
      <div className="page-heading"><p className="eyebrow">{kind === "service" ? "Building service" : "Hampshire launch area"} · Southampton Traders</p><h1>{kind === "service" ? `${serviceHeading(slug)} in Southampton and Hampshire` : `Builders in ${name}`}{isFirstPage ? "" : `: page ${page} of ${pages}`}</h1><p className="section-intro">{item.description} There are {relatedBuilders.length} matching business profiles currently listed{kind === "location" && regional.length ? `: ${local.length} based in or near ${name}, then ${regional.length} regional firms that also cover it` : ""}. Confirm current details directly with each company.</p></div>
      {kind === "service" && (slug === "plumbing" || slug === "electrical-services") && <p className="results-disclaimer">Looking for a dedicated {slug === "plumbing" ? "plumber or heating engineer" : "electrician"}? See our researched <Link href={slug === "plumbing" ? "/plumbers/" : "/electricians/"}>{slug === "plumbing" ? "plumbers" : "electricians"} in Southampton and Hampshire</Link>, with {slug === "plumbing" ? "Gas Safe" : "NICEIC and NAPIT"} checks.</p>}
      {kind === "service" && slug === "roofing" && <p className="results-disclaimer">These are building firms that list roofing work. For a roof repair or re-roof by a dedicated roofer, see our researched <Link href="/roofers/">roofers in Southampton and Hampshire</Link>.</p>}
      {kind === "service" && slug === "kitchens-and-bathrooms" && <p className="results-disclaimer">These are building firms that list kitchen and bathroom work. For a dedicated fitter, see our researched <Link href="/kitchen-fitters/">kitchen fitters</Link> and <Link href="/bathroom-fitters/">bathroom fitters</Link>.</p>}
      {isFirstPage && <>
      {kind === "location" && "areaGuide" in item && item.areaGuide && <section className="section-block southampton-answer-section" aria-labelledby="area-guide-title">
        <p className="eyebrow">{name} ({item.postcodeCoverage})</p><h2 id="area-guide-title">Building work in {name}</h2>
        <p>{item.areaGuide}</p>
        {localGuide && <p>Read our local guide: <Link href={localGuide.href}>{localGuide.label}</Link>.</p>}
        {slug === "southampton" && <p>Looking closer to home? See builders and plumbers by neighbourhood: {neighbourhoods.map((hood, index) => <span key={hood.slug}>{index ? (index === neighbourhoods.length - 1 ? " and " : ", ") : ""}<Link href={neighbourhoodPath(hood)}>{hood.name} ({hood.outcode})</Link></span>)}.</p>}
        {slug === "southampton" && <p>For figures across the whole directory, such as how many firms are local and which registrations they hold, see the <Link href="/guides/southampton-trades-report-2026/">Southampton trades report 2026</Link>.</p>}
        <div className="inline-link-list">{services.filter((service) => hasServiceAreaPage(service.slug, slug)).map((service) => <Link key={service.slug} href={`/services/${service.slug}/${slug}/`}>{serviceHeading(service.slug)} in {name}<ArrowRight size={14} aria-hidden="true" /></Link>)}</div>
      </section>}
      </>}
      <section className="section-block" aria-labelledby="listings-title"><div className="section-heading"><div><p className="eyebrow">Current directory listings</p><h2 id="listings-title">{relatedBuilders.length} {relatedBuilders.length === 1 ? "business profile" : "business profiles"}</h2></div><Link className="text-link" href={kind === "service" ? `/builders/${relatedBuilders[0]?.locationSlugs[0] ?? "southampton"}/?service=${slug}` : `/builders/${slug}/`}>Open filtered results <ArrowRight size={16} aria-hidden="true" /></Link></div>
        {relatedBuilders.length ? <PagedBuilderList local={local} regional={regional} page={page} basePath={basePath} placeName={kind === "location" ? name : undefined} label={pageLabel} sponsoredFor={(builder) => kind === "service" ? builder.sponsoredServiceSlugs.includes(slug ?? "") : builder.sponsoredInGeneralSearch} />
        : <div className="empty-state"><h3>No current profiles match this category</h3><p>We add more businesses as each one is checked. Try a related service or area for now.</p><Link className="button" href="/builder-area/">Request to be considered for the directory</Link></div>}
      </section>
      {isFirstPage && <>
      {kind === "location" && <AreaCoverageSection locationSlug={slug} />}
      {relevantPhotos.length > 0 && <OwnerProjectGallery title={`${name} work in progress`} photos={relevantPhotos} />}
      {kind === "location" && slug === "southampton" && <section className="section-block southampton-answer-section" aria-labelledby="southampton-answers-title">
        <p className="eyebrow">Southampton directory guide</p><h2 id="southampton-answers-title">Find builders in Southampton</h2>
        <p>Southampton Traders currently lists {relatedBuilders.length} business profiles assigned to the Southampton launch area, covering postcodes SO14–SO19. Browse Southampton builders and building contractors by the work listed on each profile, including home extensions, loft conversions, renovations, new builds, brickwork, roofing, plastering, groundworks, and kitchen or bathroom projects. Confirm the exact service and location directly with each company. Being listed is not an endorsement.</p>
        <div className="southampton-answer-grid">
          <article><h3>What building services can I browse?</h3><p>The current Southampton profiles list these categories:</p><ul>{southamptonServices.map((service) => <li key={service.slug}><Link href={crossLinkHref(service.slug)}>{serviceTrade(service.slug)} in Southampton</Link></li>)}</ul><p>Check each profile to confirm that its listed services suit your project.</p></article>
          <article><h3>Does the directory list every Southampton builder?</h3><p>No. These are the current profiles assigned to this launch area, not a complete register of all Southampton builders or trades. Details and business availability can change.</p></article>
          <article><h3>Does Southampton Traders recommend or vet builders?</h3><p>No. Profiles are informational and are based on public company or trade-source information. Confirm a company’s services, credentials, availability and project suitability directly before proceeding.</p></article>
        </div>
      </section>}
      {kind === "location" && <AreaDetailSection locationSlug={slug} />}
      {kind === "location" && <AreaCostSection locationSlug={slug} />}
      {kind === "service" && <ServiceCostSection serviceSlug={slug} title={`How much do ${name.toLowerCase()} cost in Southampton?`} />}
      {kind === "service" && <ServiceDetailSection serviceSlug={slug} />}
      {kind === "service" && <CostFactors serviceSlug={slug} title={`What affects the price of ${name.toLowerCase()}`} />}
      {kind === "service" && <MaterialCalculators serviceSlug={slug} serviceName={name} />}
      {kind === "location" && <PlanYourProjectSection locationSlug={slug} />}
      {kind === "service" && (slug === "extensions" || slug === "loft-conversions") && <PlanYourProjectSection focus={slug as FindBuildersFocus} />}
      {kind === "service" && <ServiceDecisionChecklist serviceSlug={slug} />}
      <HiringSummary />
      <FaqSection faqs={kind === "service" ? faqsForService(slug) : faqsForLocation(slug)} title={kind === "service" ? `${serviceTrade(slug)}: common questions` : `Builders in ${name}: common questions`} pageUrl={`${SITE_ORIGIN}${path}`} />
      {kind === "service" && <RelatedTradesForService serviceSlug={slug} />}
      </>}
      <section className="browse-more"><h2>{kind === "service" ? `Find ${serviceTrade(slug).toLowerCase()} by area` : `Building services in ${name}`}</h2><div className="inline-link-list">{crossLinks.map((related) => <Link key={related.slug} href={crossLinkHref(related.slug)}>{crossLinkLabel(related.slug)}<ArrowRight size={14} aria-hidden="true" /></Link>)}</div></section>
      {kind === "location" && <OtherTradesInArea locationSlug={slug} placeName={name} />}
      {kind === "location" && <section className="browse-more"><h2>Builders in nearby areas</h2><div className="inline-link-list">{locations.filter((location) => location.slug !== slug).map((location) => <Link key={location.slug} href={`/locations/${location.slug}/`}><MapPin size={14} aria-hidden="true" />{location.name}<ArrowRight size={14} aria-hidden="true" /></Link>)}</div></section>}
      <p className="results-disclaimer">Business details are compiled from public company or trade sources. Being listed is not an endorsement; details and availability can change.</p>
    </div>
  );
}

/** Every other trade with listings in this area, so a town page links to the whole local directory, not just builders. */
function OtherTradesInArea({ locationSlug, placeName }: { locationSlug: string; placeName: string }) {
  const local = trades.map((trade) => ({ trade, count: tradeAreaCount(trade.slug, locationSlug) })).filter((entry) => entry.count > 0);
  if (!local.length) return null;
  return <section className="browse-more"><h2>Other trades in {placeName}</h2><div className="inline-link-list">{local.map(({ trade, count }) => {
    const href = hasTradeAreaPage(trade.slug, locationSlug) ? `/${trade.slug}/${locationSlug}/` : `/${trade.slug}/#area-${locationSlug}`;
    return <Link key={trade.slug} href={href}>{trade.plural} in {placeName} ({count})<ArrowRight size={14} aria-hidden="true" /></Link>;
  })}</div></section>;
}
