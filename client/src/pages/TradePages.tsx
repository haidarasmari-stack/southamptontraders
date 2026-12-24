import { ArrowLeft, ArrowRight, ArrowUpRight, BadgeInfo, Globe2, MapPin, Phone, ShieldCheck } from "lucide-react";
import ClaimedJobs, { claimedFitRow, claimedReviewLinks } from "@/components/ClaimedUpdates";
import { contactSummary, fitQuestions, LAST_LISTING_SWEEP, LastCheckedChip, listWithAnd, ProfileFitCheck, WhatWeChecked } from "@/components/ProfileFitCheck";
import { Link, useParams } from "wouter";
import { Breadcrumbs } from "@/components/SiteFrame";
import ReportProfileForm from "@/components/ReportProfileForm";
import ReviewsElsewhere from "@/components/ReviewsElsewhere";
import ShortlistToggle from "@/components/ShortlistToggle";
import TradeListingFilter from "@/components/TradeListingFilter";
import LocalContactsSection from "@/components/LocalContacts";
import { FaqSection } from "@/components/HomeownerGuidance";
import { RelatedTradesForTrade } from "@/components/RelatedTrades";
import { getLocation, getService, locationName, serviceName, type BuilderProfile } from "@/data/catalog";
import { buildBreadcrumbJsonLd, buildTradeCollectionJsonLd, buildTraderProfileJsonLd, serializeJsonLd } from "@/data/jsonld";
import {
  getCatalogSecondaryProfiles,
  getCatalogTradeProfiles,
  getTrade,
  getTradeAreaPages,
  getTrader,
  getTradersForTrade,
  getTradersInArea,
  hasTradeAreaPage,
  phoneHref,
  TRADE_LISTINGS_CHECKED,
  TRADE_RESEARCH_DATE,
  tradeAreaNotes,
  tradeAreaGroups,
  traderPath,
  traderShortlistKey,
  tradeTotal,
  trades,
  type Trade,
  type TradeSlug,
  type Trader,
} from "@/data/trades";
import { trackContactClick } from "@/lib/analytics";
import { metaForPath, SITE_ORIGIN, usePageMeta } from "@/lib/seo";
import NotFound from "@/pages/NotFound";

function JsonLd({ data }: { data: unknown }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(data) }} />;
}

function crumbs(items: Array<{ name: string; href?: string }>, currentUrl: string) {
  return {
    data: buildBreadcrumbJsonLd(items.map((item) => ({ name: item.name, url: item.href ? `${SITE_ORIGIN}${item.href}` : currentUrl }))),
    visible: items.map((item) => ({ label: item.name, ...(item.href ? { href: item.href } : {}) })),
  };
}

function collection(pageUrl: string, path: string, list: Trader[], catalog: BuilderProfile[]) {
  const meta = metaForPath(path);
  return buildTradeCollectionJsonLd(SITE_ORIGIN, pageUrl, { name: meta.title, description: meta.description }, [
    ...list.map((trader) => ({ name: trader.name, url: `${SITE_ORIGIN}${traderPath(trader)}` })),
    ...catalog.map((builder) => ({ name: builder.Business_Name, url: `${SITE_ORIGIN}/builder/${builder.slug}/` })),
  ]);
}

/** "How to check before you hire": the trade's own checks, the official registers, and what to say when you call. */
function TradeChecks({ trade, placeName }: { trade: Trade; placeName?: string }) {
  const lower = trade.plural.toLowerCase();
  return <>
    <section className="section-block southampton-answer-section" aria-labelledby="trade-checks-title">
      <p className="eyebrow">Check before you hire</p>
      <h2 id="trade-checks-title">How to check {lower}{placeName ? ` in ${placeName}` : ""} before you hire</h2>
      <div className="southampton-answer-grid">{trade.checks.map((check) => <article key={check.heading}><h3>{check.heading}</h3><p>{check.body}</p></article>)}</div>
    </section>
    <aside className="section-block check-summary-box" aria-labelledby="trade-registers-title">
      <h2 id="trade-registers-title">Official registers to check</h2>
      <p>Southampton Traders lists businesses but does not vet them. Check the business yourself on the register that applies:</p>
      <ul>{trade.registers.map((register) => <li key={register.href}><a className="text-link" href={register.href} target="_blank" rel="noopener noreferrer">{register.label} <ArrowUpRight size={14} aria-hidden="true" /></a></li>)}</ul>
      <p>For more general checks, such as insurance and written quotes, read our <Link className="text-link" href="/guides/checking-a-builder/">guide to checking a tradesperson</Link>.</p>
    </aside>
    <section className="section-block guidance-section" aria-labelledby="trade-call-title">
      <p className="eyebrow">When you call</p>
      <h2 id="trade-call-title">What to tell {lower} when you call</h2>
      <ul className="guidance-list">{trade.callTips.map((tip) => <li key={tip}>{tip}</li>)}</ul>
    </section>
  </>;
}

function OtherTrades({ current, placeSlug }: { current: TradeSlug; placeSlug?: string }) {
  const others = trades.filter((trade) => trade.slug !== current);
  const place = placeSlug ? getLocation(placeSlug) : undefined;
  return <section className="browse-more"><h2>Other trades{place ? ` in ${place.name}` : ""}</h2><div className="inline-link-list">
    {others.map((trade) => {
      const href = placeSlug && hasTradeAreaPage(trade.slug, placeSlug) ? `/${trade.slug}/${placeSlug}/` : `/${trade.slug}/`;
      return <Link key={trade.slug} href={href}>{trade.plural}{href !== `/${trade.slug}/` && place ? ` in ${place.name}` : ""}<ArrowRight size={14} aria-hidden="true" /></Link>;
    })}
    <Link href={placeSlug ? `/locations/${placeSlug}/` : "/locations/southampton/"}>Builders{place ? ` in ${place.name}` : ""}<ArrowRight size={14} aria-hidden="true" /></Link>
  </div></section>;
}

const tradeCostGuide: Partial<Record<TradeSlug, { href: string; label: string }>> = {
  plumbers: { href: "/guides/boiler-replacement-cost-southampton/", label: "How much does a new boiler cost in Southampton?" },
  electricians: { href: "/guides/rewiring-cost-southampton/", label: "How much does it cost to rewire a house in Southampton?" },
  "damp-proofing-specialists": { href: "/guides/damp-proofing-cost-southampton/", label: "How much does damp proofing cost in Southampton?" },
};

function RelatedBuilderService({ trade }: { trade: Trade }) {
  const service = trade.relatedServiceSlug ? getService(trade.relatedServiceSlug) : undefined;
  const costGuide = tradeCostGuide[trade.slug];
  return <>
    {costGuide && <p className="results-disclaimer">Budgeting first? Read our 2026 price guide: <Link href={costGuide.href}>{costGuide.label}</Link></p>}
    {service && <p className="results-disclaimer">Doing building work as well? Some building firms also list {service.name.toLowerCase()}: <Link href={`/services/${service.slug}/`}>see builders offering {service.name.toLowerCase()}</Link>.</p>}
  </>;
}

/** Below this many listings a trade hub says the list is still growing and points to the official registers. */
const THIN_TRADE_TOTAL = 8;

/** General builders that also list this trade's work, so the trade page is the one full list. */
function BuildersAlsoOffering({ trade }: { trade: Trade }) {
  const firms = getCatalogSecondaryProfiles(trade.slug);
  if (!firms.length || !trade.relatedServiceSlug) return null;
  const work = serviceName(trade.relatedServiceSlug).toLowerCase();
  return <section className="content-panel" aria-labelledby="builders-also-offering">
    <p className="eyebrow">Building firms</p>
    <h2 id="builders-also-offering">Builders that also list {work}</h2>
    <p>These building firms list {work} alongside their main building work. It is not their main trade, so they are not counted above. Useful if the job is part of a wider project.</p>
    <ul className="related-profile-list">{firms.map((firm) => <li key={firm.slug}><Link href={`/builder/${firm.slug}/`}>{firm.Business_Name}</Link> · {locationName(firm.locationSlugs[0] ?? "")}</li>)}</ul>
  </section>;
}

/** Local advice for a town without its own page, shown in that town's section on the trade hub. */
function hubTownNote(trade: Trade, areaSlug: string) {
  const note = hasTradeAreaPage(trade.slug, areaSlug) ? undefined : tradeAreaNotes[trade.slug]?.[areaSlug];
  return note && <div className="hub-town-note"><h3>{note.heading}</h3><p>{note.body}</p></div>;
}

export function TradeHub({ tradeSlug }: { tradeSlug: TradeSlug }) {
  const trade = getTrade(tradeSlug)!;
  const path = `/${trade.slug}/`;
  const meta = metaForPath(path);
  usePageMeta(meta);
  const pageUrl = `${SITE_ORIGIN}${path}`;
  const all = getTradersForTrade(trade.slug);
  const allCatalog = getCatalogTradeProfiles(trade.slug);
  const total = tradeTotal(trade.slug);
  const groups = tradeAreaGroups(trade.slug);
  const areaPages = getTradeAreaPages().filter((page) => page.trade.slug === trade.slug);
  const breadcrumb = crumbs([{ name: "Home", href: "/" }, { name: trade.plural }], pageUrl);

  return <div className="page wrap">
    <JsonLd data={breadcrumb.data} />
    <JsonLd data={collection(pageUrl, path, all, allCatalog)} />
    <Breadcrumbs schema={false} items={breadcrumb.visible} />
    <div className="page-heading">
      <p className="eyebrow">{trade.plural} · Southampton &amp; Hampshire</p>
      <h1>{trade.plural} in Southampton and nearby Hampshire</h1>
      <p className="section-intro">{trade.intro} Southampton Traders currently lists {total} {trade.plural.toLowerCase()} across {groups.length} {groups.length === 1 ? "area" : "areas"}. Details were checked on {TRADE_LISTINGS_CHECKED}. We add more as each business is checked, and listing is not an endorsement.</p>
      {trade.listingInvite && <p className="results-disclaimer"><strong>{trade.listingInvite}</strong> <Link href="/builder-area/">Ask for your business to be listed</Link>.</p>}
      {!trade.listingInvite && total < THIN_TRADE_TOTAL && <p className="results-disclaimer"><strong>This list is still growing.</strong> We only add {trade.plural.toLowerCase()} we can check in public records, so we add more each week. Until then you can also search {trade.registers.slice(0, 2).map((register, index) => <span key={register.href}>{index > 0 ? " or " : ""}<a href={register.href} target="_blank" rel="noopener noreferrer">{register.label}</a></span>)} directly. Run one of these businesses? <Link href="/builder-area/">Ask to be listed free</Link>.</p>}
      {areaPages.length > 0 && <div className="inline-link-list">{areaPages.map((page) => <Link key={page.path} href={page.path}><MapPin size={14} aria-hidden="true" />{trade.plural} in {page.location.name}<ArrowRight size={14} aria-hidden="true" /></Link>)}</div>}
    </div>

    <TradeListingFilter tradeLabel={trade.plural.toLowerCase()} showAreaFilter groups={groups.map((group) => ({
      id: group.location.slug,
      label: group.location.name,
      traders: group.traders,
      catalog: group.catalog,
      heading: <div className="section-heading"><div><p className="eyebrow">{group.location.postcodeCoverage}</p><h2 id={`area-${group.location.slug}`}>{trade.plural} in {group.location.name}</h2></div>{hasTradeAreaPage(trade.slug, group.location.slug) && <Link className="text-link" href={`/${trade.slug}/${group.location.slug}/`}>{trade.plural} in {group.location.name} <ArrowRight size={16} aria-hidden="true" /></Link>}</div>,
      note: hubTownNote(trade, group.location.slug),
    }))} />

    <BuildersAlsoOffering trade={trade} />
    <TradeChecks trade={trade} />
    <FaqSection faqs={trade.faqs} title={`${trade.plural}: common questions`} pageUrl={pageUrl} />
    <RelatedBuilderService trade={trade} />
    <RelatedTradesForTrade current={trade.slug} />
    <OtherTrades current={trade.slug} />
    <p className="results-disclaimer">Business details are compiled from public company, trade-scheme and directory sources. Being listed is not an endorsement; each profile links to the business's customer reviews. Details and availability can change. <Link href="/builder-area/">Ask for your business to be listed</Link>.</p>
  </div>;
}

export function TradeArea({ tradeSlug }: { tradeSlug: TradeSlug }) {
  const { area } = useParams<{ area: string }>();
  const trade = getTrade(tradeSlug)!;
  const path = `/${trade.slug}/${area}/`;
  const meta = metaForPath(path);
  usePageMeta(meta);
  const place = getLocation(area);
  if (!place || !hasTradeAreaPage(trade.slug, area)) return <NotFound />;
  const pageUrl = `${SITE_ORIGIN}${path}`;
  const list = getTradersInArea(trade.slug, place.slug);
  const catalog = getCatalogTradeProfiles(trade.slug, place.slug);
  const count = list.length + catalog.length;
  const nearby = tradeAreaGroups(trade.slug).filter((group) => group.location.slug !== place.slug);
  const localNote = tradeAreaNotes[trade.slug]?.[place.slug];
  const breadcrumb = crumbs([{ name: "Home", href: "/" }, { name: trade.plural, href: `/${trade.slug}/` }, { name: place.name }], pageUrl);

  return <div className="page wrap">
    <JsonLd data={breadcrumb.data} />
    <JsonLd data={collection(pageUrl, path, list, catalog)} />
    <Breadcrumbs schema={false} items={breadcrumb.visible} />
    <div className="page-heading">
      <p className="eyebrow">{trade.plural} · {place.name} ({place.postcodeCoverage})</p>
      <h1>{trade.plural} in {place.name}</h1>
      <p className="section-intro">Southampton Traders currently lists {count} {trade.plural.toLowerCase()} based in or listed under {place.name}. Compare their profiles, then call or visit each company's website. Details were checked on {TRADE_LISTINGS_CHECKED}. We add more as each business is checked, and listing is not an endorsement.</p>
    </div>
    <section className="section-block">
      <div className="section-heading"><div><p className="eyebrow">Current directory listings</p><h2>{count} {trade.plural.toLowerCase()} listed in {place.name}</h2></div><Link className="text-link" href={`/${trade.slug}/`}>All {trade.plural.toLowerCase()} <ArrowRight size={16} aria-hidden="true" /></Link></div>
      <TradeListingFilter tradeLabel={trade.plural.toLowerCase()} groups={[{ id: place.slug, label: place.name, traders: list, catalog }]} />
    </section>
    {localNote && <section className="section-block"><div className="section-heading"><div><p className="eyebrow">Local know-how</p><h2>{localNote.heading}</h2></div></div><p>{localNote.body}</p></section>}
    <TradeChecks trade={trade} placeName={place.name} />
    <LocalContactsSection locationSlug={place.slug} tradeSlug={trade.slug} tradeLabel={trade.plural.toLowerCase()} />
    <FaqSection faqs={trade.faqs} title={`${trade.plural} in ${place.name}: common questions`} pageUrl={pageUrl} />
    {nearby.length > 0 && <section className="browse-more"><h2>{trade.plural} in nearby areas</h2><div className="inline-link-list">{nearby.map((group) => <Link key={group.location.slug} href={hasTradeAreaPage(trade.slug, group.location.slug) ? `/${trade.slug}/${group.location.slug}/` : `/${trade.slug}/#area-${group.location.slug}`}><MapPin size={14} aria-hidden="true" />{group.location.name} ({group.traders.length + group.catalog.length})<ArrowRight size={14} aria-hidden="true" /></Link>)}</div></section>}
    <RelatedTradesForTrade current={trade.slug} placeSlug={place.slug} />
    <OtherTrades current={trade.slug} placeSlug={place.slug} />
    <RelatedBuilderService trade={trade} />
  </div>;
}

export function TraderProfile({ tradeSlug }: { tradeSlug: TradeSlug }) {
  const { slug } = useParams<{ slug: string }>();
  const trade = getTrade(tradeSlug)!;
  const trader = getTrader(trade.slug, slug);
  const path = trader ? traderPath(trader) : "/404/";
  const meta = metaForPath(path);
  usePageMeta(meta);
  if (!trader) return <NotFound />;
  const place = getLocation(trader.area);
  const areaName = place?.name ?? trader.area;
  const profileUrl = `${SITE_ORIGIN}${path}`;
  const areaHref = hasTradeAreaPage(trade.slug, trader.area) ? `/${trade.slug}/${trader.area}/` : undefined;
  const breadcrumb = crumbs([
    { name: "Home", href: "/" },
    { name: trade.plural, href: `/${trade.slug}/` },
    ...(areaHref ? [{ name: areaName, href: areaHref }] : []),
    { name: trader.name },
  ], profileUrl);
  const others = [
    ...getTradersInArea(trade.slug, trader.area).filter((item) => item.slug !== trader.slug).map((item) => ({ name: item.name, href: traderPath(item) })),
    ...getCatalogTradeProfiles(trade.slug, trader.area).map((item) => ({ name: item.Business_Name, href: `/builder/${item.slug}/` })),
  ];
  const telLink = phoneHref(trader.phone);
  const checkedOn = trader.researchedOn ?? TRADE_RESEARCH_DATE;
  const checkedItems = [
    `Name, address, services and contact details taken from ${trader.sources.length === 1 ? "the source" : `the ${trader.sources.length} sources`} listed below on ${checkedOn}.`,
    ...(trader.credentials.length ? [`Registrations and records found in those sources: ${listWithAnd(trader.credentials.map((fact) => fact.label))}.`] : []),
    `Every listing is re-checked each month for dead websites, invalid phone numbers and dissolved companies (last run ${LAST_LISTING_SWEEP}).`,
  ];
  const postcode = trader.address.match(/\b[A-Z]{1,2}\d[A-Z\d]?\s*\d[A-Z]{2}\b/)?.[0];
  const fitRows = [
    { label: "Based in", value: postcode ? `${postcode}, ${areaName}` : areaName },
    { label: "Typical work", value: listWithAnd(trader.services.map((item) => /^[A-Z][a-z]/.test(item) ? item.charAt(0).toLowerCase() + item.slice(1) : item)) },
    { label: "Registrations", value: trader.credentials.length ? listWithAnd(trader.credentials.map((fact) => fact.label)) : "None found in public records. Ask which schemes they belong to." },
    { label: "Contact", value: contactSummary(trader.phone, trader.website) },
    { label: "Freshness", value: `Details checked ${checkedOn}` },
    ...claimedFitRow(path),
  ];

  return <div className="page wrap">
    <JsonLd data={buildTraderProfileJsonLd(trader, trade.schemaType, areaName, profileUrl, meta)} />
    <JsonLd data={breadcrumb.data} />
    <Breadcrumbs schema={false} items={breadcrumb.visible} />
    <Link className="back-link" href={areaHref ?? `/${trade.slug}/`}><ArrowLeft size={15} aria-hidden="true" /> Back to {areaHref ? `${trade.plural.toLowerCase()} in ${areaName}` : `all ${trade.plural.toLowerCase()}`}</Link>
    <div className="profile-heading"><div>
      <p className="eyebrow">{trade.singular} profile · {areaName}</p>
      <h1>{trader.name}</h1>
      {trader.credentials.length > 0 && <ul className="glance-chip-list profile-glance" aria-label="At a glance">{trader.credentials.map((fact) => <li className="glance-chip" key={fact.label} title={fact.detail}>{fact.label}</li>)}</ul>}
      <p className="profile-summary">{trader.summary}</p>
      <div className="profile-location"><MapPin size={17} aria-hidden="true" /> Listed under {areaName}{place ? ` · ${place.postcodeCoverage}` : ""}</div>
      <LastCheckedChip label={`Details checked ${checkedOn}`} />
    </div></div>
    <div className="profile-grid">
      <section className="profile-main">
        <ProfileFitCheck name={trader.name} rows={fitRows} askAbout={fitQuestions(trade.plural.toLowerCase())} />
        <section className="content-panel"><p className="eyebrow">From public sources</p><h2>Services listed</h2><ul className="service-chip-list profile-service-list">{trader.services.map((item) => <li className="service-chip" key={item}>{item}</li>)}</ul></section>
        <section className="content-panel"><p className="eyebrow">Directory information</p><h2>Location and address</h2><dl className="profile-fact-list"><div><dt>Listed under</dt><dd>{areaHref ? <Link href={areaHref}>{areaName}</Link> : areaName}</dd></div><div><dt>Address in source</dt><dd>{trader.address || "Not listed"}</dd></div></dl></section>
        {trader.credentials.length > 0 && <section className="content-panel"><p className="eyebrow">At a glance</p><h2>Registrations and records</h2><dl className="profile-fact-list">{trader.credentials.map((fact) => <div key={fact.label}><dt>{fact.label}</dt><dd>{fact.detail}</dd></div>)}</dl></section>}
        <WhatWeChecked checked={checkedItems} />
        <section className="content-panel credentials-panel"><ShieldCheck size={20} aria-hidden="true" /><div><h2>About this directory entry</h2><p>This profile was compiled on {trader.researchedOn ?? TRADE_RESEARCH_DATE} from the sources below. Being listed is not an endorsement. Registrations can lapse, so check them on the official register before work starts:</p><ul className="related-profile-list">{trader.sources.map((source) => <li key={source.href}><a href={source.href} target="_blank" rel="noopener noreferrer">{source.label}</a></li>)}</ul><p>Official registers: {trade.registers.map((register, index) => <span key={register.href}>{index > 0 ? ", " : ""}<a href={register.href} target="_blank" rel="noopener noreferrer">{register.label}</a></span>)}.</p></div></section>
        <ClaimedJobs name={trader.name} profilePath={path} />
        <ReviewsElsewhere shared={claimedReviewLinks(path)} name={trader.name} place={trader.address.match(/\b[A-Z]{1,2}\d[A-Z\d]?\s*\d[A-Z]{2}\b/)?.[0] ?? areaName} sources={trader.sources} />
        <section className="content-panel"><p className="eyebrow">Before you call</p><h2>Checks for {trade.plural.toLowerCase()}</h2><ul className="guidance-list">{trade.checks.slice(0, 3).map((check) => <li key={check.heading}><strong>{check.heading}.</strong> {check.body}</li>)}</ul><p><Link className="text-link" href={`/${trade.slug}/`}>More on checking {trade.plural.toLowerCase()}</Link></p></section>
        <section className="content-panel"><p className="eyebrow">For the business</p><h2>Is this your business?</h2><p><Link rel="nofollow" href={`/claim-your-listing/?profile=${encodeURIComponent(path)}`}>Claim this listing</Link> to correct these details, add links to your customer reviews and recent jobs, and get a free "Listed on Southampton Traders" badge for your website.</p></section>
        {trader.builderSlug && <section className="content-panel"><p className="eyebrow">Also in the directory</p><h2>Building work by {trader.name}</h2><p>{trader.name} also has a <Link href={`/builder/${trader.builderSlug}/`}>builder profile</Link> covering its building and renovation work.</p></section>}
        {others.length > 0 && <section className="content-panel"><p className="eyebrow">Compare before you choose</p><h2>Other {trade.plural.toLowerCase()} in {areaName}</h2><ul className="related-profile-list">{others.map((item) => <li key={item.href}><Link href={item.href}>{item.name}</Link></li>)}</ul><p><Link className="text-link" href={areaHref ?? `/${trade.slug}/`}>See all {trade.plural.toLowerCase()}{areaHref ? ` in ${areaName}` : ""}</Link></p></section>}
      </section>
      <aside className="profile-sidebar">
        <div className="sidebar-card"><p className="eyebrow">Save for comparison</p><ShortlistToggle builderSlug={traderShortlistKey(trader)} builderName={trader.name} /><p className="eyebrow contact-card-heading">Contact the business</p>
          {trader.phone && <a className="button button-full" href={telLink} onClick={() => trackContactClick("phone")}><Phone size={17} aria-hidden="true" />Call {trader.phone}</a>}
          {trader.website && <a className="button button-outline button-full contact-secondary" href={trader.website} target="_blank" rel="noreferrer" onClick={() => trackContactClick("company_website")}><Globe2 size={17} aria-hidden="true" />Visit company website <ArrowUpRight size={15} aria-hidden="true" /></a>}
          <p className="contact-confirm-note">Ask for the full price, including VAT and any call-out charge, before work starts.</p>
        </div>
        <div className="sidebar-card"><p className="eyebrow">Services</p><ul className="check-list">{trader.services.map((item) => <li key={item}><span className="check-dot" aria-hidden="true" />{item}</li>)}</ul></div>
        <div className="sidebar-card trust-card"><BadgeInfo size={19} aria-hidden="true" /><p><strong>Directory information, not endorsement</strong><span>Public details can change. Confirm them with the business before making a decision.</span></p></div>
        <ReportProfileForm profilePath={path} />
      </aside>
    </div>
    {(trader.phone || trader.website) && <div className={trader.phone && trader.website ? "mobile-contact-bar has-two" : "mobile-contact-bar"} role="region" aria-label={`Contact ${trader.name}`}>
      {trader.phone && <a className="button" href={telLink} onClick={() => trackContactClick("phone")}><Phone size={17} aria-hidden="true" />Call</a>}
      {trader.website && <a className="button button-outline" href={trader.website} target="_blank" rel="noreferrer" onClick={() => trackContactClick("company_website")}><Globe2 size={17} aria-hidden="true" />Website</a>}
    </div>}
  </div>;
}
