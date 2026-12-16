import { ArrowLeft, ArrowUpRight, BadgeInfo, Globe2, MapPin, Phone, ShieldCheck } from "lucide-react";
import { Link, useParams } from "wouter";
import { Breadcrumbs } from "@/components/SiteFrame";
import ReportProfileForm from "@/components/ReportProfileForm";
import ReviewsElsewhere from "@/components/ReviewsElsewhere";
import ClaimedJobs, { claimedFitRow, claimedReviewLinks } from "@/components/ClaimedUpdates";
import ShortlistToggle from "@/components/ShortlistToggle";
import { companiesHouseSearchUrl, getBuilder, getBuildersForServiceInLocation, getLocation, hasServiceAreaPage, phoneHref, serviceName, serviceTrade } from "@/data/catalog";
import { buildBreadcrumbJsonLd, builderProfileBreadcrumbItems, buildBuilderProfileJsonLd, serializeJsonLd } from "@/data/jsonld";
import { glanceFacts } from "@/data/listingFacts";
import { trackContactClick } from "@/lib/analytics";
import { metaForPath, profileLocality, usePageMeta, SITE_ORIGIN } from "@/lib/seo";
import NotFound from "@/pages/NotFound";
import { getTrade, mergedServiceRedirect, traderPath, traders } from "@/data/trades";
import { builderListedDate, formatCheckedDate, getProfileDetails } from "@/data/profileDetails";
import { contactSummary, fitQuestions, LAST_LISTING_SWEEP, LastCheckedChip, listWithAnd, ProfileFitCheck, WhatWeChecked } from "@/components/ProfileFitCheck";

/** Homeowner guides that match the services a business lists, most relevant first. */
function profileGuideLinks(serviceSlugs: string[]) {
  const links: Array<{ label: string; href: string }> = [];
  const has = (slug: string) => serviceSlugs.includes(slug);
  if (has("extensions")) links.push({ label: "Home extension planning guide", href: "/guides/home-extension-planning/" });
  if (has("loft-conversions")) links.push({ label: "Loft conversion guide", href: "/guides/loft-conversion/" });
  if (has("extensions") || has("loft-conversions")) {
    links.push({ label: "Extension and loft cost calculator", href: "/extension-cost-calculator/" });
    links.push({ label: "Party wall agreements explained", href: "/guides/party-wall-agreements/" });
  }
  links.push({ label: "Do I need planning permission?", href: "/guides/planning-permission/" });
  links.push({ label: "How to check a builder before you hire", href: "/guides/checking-a-builder/" });
  return links.slice(0, 5);
}

export default function BuilderProfile() {
  const { slug } = useParams<{ slug: string }>();
  const builder = getBuilder(slug);
  const profilePath = builder ? `/builder/${builder.slug}/` : "/404/";
  const location = builder ? getLocation(builder.locationSlugs[0]) : undefined;

  usePageMeta(metaForPath(profilePath));

  if (!builder) return <NotFound />;

  const telLink = phoneHref(builder.Phone_Number);
  const tradeProfile = traders.find((item) => item.builderSlug === builder.slug);
  const locality = profileLocality(builder);
  const placeLabel = locality !== builder.Primary_Location ? `${locality}, ${builder.Primary_Location}` : builder.Primary_Location;
  const guideLinks = profileGuideLinks(builder.serviceSlugs);
  const facts = glanceFacts(builder);
  const details = getProfileDetails(builder.slug);
  const listedOn = builderListedDate(builder.slug);
  const checkedLabel = details ? `Website details checked ${formatCheckedDate(details.checked)}` : listedOn ? `Listed since ${formatCheckedDate(listedOn)}` : "";
  const areaNames = details?.areas.length ? details.areas.map((area) => area.name) : builder.locationSlugs.map((slug) => getLocation(slug)?.name ?? slug);
  const fitRows = [
    { label: "Based in", value: placeLabel },
    { label: details ? "Areas it names" : "Directory areas", value: listWithAnd(areaNames) },
    { label: "Typical work", value: listWithAnd(builder.serviceSlugs.map((slug) => serviceName(slug).toLowerCase())) },
    ...(facts.length ? [{ label: "Public records", value: listWithAnd(facts.map((fact) => fact.label)) }] : []),
    { label: "Contact", value: contactSummary(builder.Phone_Number, builder.Website_URL) },
    ...(checkedLabel ? [{ label: "Freshness", value: checkedLabel }] : []),
    ...claimedFitRow(profilePath),
  ];
  const checkedItems = [
    `Name, services and contact details taken from public company or trade sources${listedOn ? `, listed since ${formatCheckedDate(listedOn)}` : ""}.`,
    ...facts.map((fact) => `${fact.label}: ${fact.detail}`),
    ...(details ? [`Areas covered${details.bodies.length ? " and trade bodies" : ""} as stated in words on the company's own website, checked ${formatCheckedDate(details.checked)}.`] : []),
    `Every listing is re-checked each month for dead websites, invalid phone numbers and dissolved companies (last run ${LAST_LISTING_SWEEP}).`,
  ];
  const areaSlug = builder.locationSlugs[0] ?? "";
  // Electrical, plumbing and carpentry link to the merged trade pages (e.g. /plumbers/totton/).
  const serviceHref = (item: string) => mergedServiceRedirect(`/services/${item}/${areaSlug}/`) ?? (hasServiceAreaPage(item, areaSlug) ? `/services/${item}/${areaSlug}/` : `/services/${item}/`);
  const relatedService = builder.primaryServiceSlug || builder.serviceSlugs[0] || "";
  const relatedProfiles = relatedService && areaSlug
    ? getBuildersForServiceInLocation(relatedService, areaSlug).filter((item) => item.slug !== builder.slug).slice(0, 6)
    : [];
  const structuredData = buildBuilderProfileJsonLd(builder, `${SITE_ORIGIN}${profilePath}`);
  const breadcrumbItems = builderProfileBreadcrumbItems(builder, `${SITE_ORIGIN}${profilePath}`, SITE_ORIGIN);
  const breadcrumbData = buildBreadcrumbJsonLd(breadcrumbItems.map(({ name, url }) => ({ name, url })));

  return <div className="page wrap">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(structuredData) }} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbData) }} />
    <Breadcrumbs schema={false} items={breadcrumbItems.map(({ name, href }) => ({ label: name, ...(href ? { href } : {}) }))} />
    <Link className="back-link" href={`/locations/${builder.locationSlugs[0]}/`}><ArrowLeft size={15} aria-hidden="true" /> Back to {builder.Primary_Location} builders</Link>
    <div className="profile-heading"><div>
      <p className="eyebrow">Builder profile · {placeLabel}</p>
      <h1>{builder.Business_Name}</h1>
      {facts.length > 0 && <ul className="glance-chip-list profile-glance" aria-label="At a glance">{facts.map((fact) => <li className="glance-chip" key={fact.label} title={fact.detail}>{fact.label}</li>)}</ul>}
      <p className="profile-summary">{builder.Unique_Profile_Summary}</p>
      <div className="profile-location"><MapPin size={17} aria-hidden="true" /> Listed under {builder.Primary_Location}{location ? ` · ${location.postcodeCoverage} launch area` : ""}</div>
      {checkedLabel && <LastCheckedChip label={checkedLabel} />}
    </div></div>
    <div className="profile-grid">
      <section className="profile-main">
        <ProfileFitCheck name={builder.Business_Name} rows={fitRows} askAbout={fitQuestions("builders")} />
        <section className="content-panel"><p className="eyebrow">Service categories</p><h2>Services listed</h2><ul className="service-chip-list profile-service-list">{builder.serviceSlugs.map((item) => <li className="service-chip" key={item}><Link href={serviceHref(item)}>{serviceName(item)}</Link></li>)}</ul><p className="profile-primary-service"><strong>Primary service:</strong> {builder.Primary_Service}</p></section>
        {details && <section className="content-panel profile-details-panel" aria-labelledby="profile-details-heading">
          <p className="eyebrow">From the company's website</p>
          <h2 id="profile-details-heading">Areas covered{details.bodies.length > 0 ? " and trade bodies" : ""}</h2>
          <p>{builder.Business_Name} says on its website that it works in:</p>
          <ul className="service-chip-list">{details.areas.map((area) => <li className="service-chip" key={area.name}>{area.locationSlug ? <Link href={`/locations/${area.locationSlug}/`}>{area.name}</Link> : area.name}</li>)}</ul>
          {details.bodies.length > 0 && <>
            <h3>Trade bodies and schemes it names</h3>
            <p>The website says the business is a member of, or registered or accredited with:</p>
            <ul className="related-profile-list">{details.bodies.map((body) => <li key={body.key}>{body.href ? <a href={body.href} target="_blank" rel="noopener noreferrer">{body.name}</a> : body.name}</li>)}</ul>
            <p className="results-disclaimer">Memberships lapse. Search the body's own register for the business name before you rely on it.</p>
          </>}
          {details.guarantee && <p><strong>Guarantee mentioned:</strong> {details.guarantee}. Ask for the terms in writing.</p>}
          <p className="profile-source-note">Source: <a href={details.source} target="_blank" rel="noreferrer">the company's website</a>, checked {formatCheckedDate(details.checked)}.</p>
        </section>}
        <section className="content-panel"><p className="eyebrow">Directory information</p><h2>Location and address</h2><dl className="profile-fact-list"><div><dt>Primary location</dt><dd>{location ? <Link href={`/locations/${location.slug}/`}>{builder.Primary_Location}</Link> : builder.Primary_Location}</dd></div><div><dt>Address or postcode in source</dt><dd>{builder.Full_Address_Or_Postcode || "Not listed"}</dd></div></dl></section>
        <WhatWeChecked checked={checkedItems} />
        <section className="content-panel credentials-panel"><ShieldCheck size={20} aria-hidden="true" /><div><h2>About this directory entry</h2><p>Profile details are compiled from public company or trade-source information. Any "at a glance" facts above, such as Companies House status, come from the public records described in this profile. Being listed is not an endorsement: confirm current details with the company, and use our <Link href="/guides/checking-a-builder/">guide to checking a builder</Link> before you hire. <Link href="/reviews/">See what we check</Link>.</p></div></section>
        <ClaimedJobs name={builder.Business_Name} profilePath={profilePath} />
        <ReviewsElsewhere shared={claimedReviewLinks(profilePath)} name={builder.Business_Name} place={builder.Full_Address_Or_Postcode.match(/\b[A-Z]{1,2}\d[A-Z\d]?\s*\d[A-Z]{2}\b/)?.[0] ?? builder.Primary_Location} />
        {guideLinks.length > 0 && <section className="content-panel"><p className="eyebrow">Planning a project?</p><h2>Before you call</h2><p>Free guides for homeowners in {location?.name ?? builder.Primary_Location} and across South Hampshire:</p><ul className="related-profile-list">{guideLinks.map((link) => <li key={link.href}><Link href={link.href}>{link.label}</Link></li>)}</ul></section>}
        {tradeProfile && <section className="content-panel"><p className="eyebrow">Also in the directory</p><h2>{getTrade(tradeProfile.trade)?.singular} profile</h2><p>{builder.Business_Name} is also listed with our {getTrade(tradeProfile.trade)?.plural.toLowerCase()}: <Link href={traderPath(tradeProfile)}>see its {getTrade(tradeProfile.trade)?.singular.toLowerCase()} profile</Link>.</p></section>}
        {relatedProfiles.length > 0 && <section className="content-panel"><p className="eyebrow">Compare before you choose</p><h2>Other {serviceTrade(relatedService).toLowerCase()} in {location?.name ?? builder.Primary_Location}</h2><ul className="related-profile-list">{relatedProfiles.map((item) => <li key={item.slug}><Link href={`/builder/${item.slug}/`}>{item.Business_Name}</Link></li>)}</ul>{hasServiceAreaPage(relatedService, areaSlug) && <p><Link className="text-link" href={`/services/${relatedService}/${areaSlug}/`}>See all {serviceTrade(relatedService).toLowerCase()} in {location?.name ?? builder.Primary_Location}</Link></p>}{mergedServiceRedirect(`/services/${relatedService}/${areaSlug}/`) && <p><Link className="text-link" href={serviceHref(relatedService)}>See all {serviceName(relatedService).toLowerCase()} businesses listed</Link></p>}</section>}
      </section>
      <aside className="profile-sidebar">
        <div className="sidebar-card"><p className="eyebrow">Save for comparison</p><ShortlistToggle builderSlug={builder.slug} builderName={builder.Business_Name} /><p className="eyebrow contact-card-heading">Contact the business</p>
          {builder.Phone_Number && <a className="button button-full" href={telLink} onClick={() => trackContactClick("phone")}><Phone size={17} aria-hidden="true" />Call {builder.Phone_Number}</a>}
          {builder.Website_URL && <a className="button button-outline button-full contact-secondary" href={builder.Website_URL} target="_blank" rel="noreferrer" onClick={() => trackContactClick("company_website")}><Globe2 size={17} aria-hidden="true" />Visit company website <ArrowUpRight size={15} aria-hidden="true" /></a>}
          {!builder.Phone_Number && !builder.Website_URL && <p>No verified phone number or direct company website is available in this directory entry.</p>}
          {(!builder.Phone_Number || !builder.Website_URL) && <div className="contact-next-steps">
            <p><strong>{!builder.Phone_Number && !builder.Website_URL ? "No phone number or website listed yet." : !builder.Phone_Number ? "No phone number listed yet." : "No website listed yet."}</strong> Other ways to reach or check this business:</p>
            <ul>
              <li><a href={companiesHouseSearchUrl(builder.Business_Name)} target="_blank" rel="noreferrer">Look it up on Companies House <ArrowUpRight size={13} aria-hidden="true" /></a> for its registered office and status.</li>
              <li><Link href="/project-brief/">Prepare a project brief</Link> so you can send the same details to every builder you contact.</li>
              <li><Link href={`/locations/${areaSlug || "southampton"}/`}>Compare other builders in {location?.name ?? builder.Primary_Location}</Link> who list a phone and website.</li>
            </ul>
            <p className="contact-claim-note">Is this your business? <Link rel="nofollow" href={`/claim-your-listing/?profile=${encodeURIComponent(`/builder/${builder.slug}/`)}`}>Send your contact details</Link> to update this profile.</p>
          </div>}
          <p className="contact-confirm-note">Confirm service scope, location and availability directly with the company.</p>
        </div>
        <div className="sidebar-card"><p className="eyebrow">Services</p><ul className="check-list">{builder.serviceSlugs.map((item) => <li key={item}><span className="check-dot" aria-hidden="true" />{serviceName(item)}</li>)}</ul></div>
        <div className="sidebar-card trust-card"><BadgeInfo size={19} aria-hidden="true" /><p><strong>Directory information, not endorsement</strong><span>Public details can change. Confirm them with the business before making a decision.</span></p></div>
        <p className="contact-claim-note">Is this your business? <Link rel="nofollow" href={`/claim-your-listing/?profile=${encodeURIComponent(`/builder/${builder.slug}/`)}`}>Claim this listing</Link> to update it, add your review links and recent jobs, and get a free badge for your website.</p>
        <ReportProfileForm profilePath={profilePath} />
      </aside>
    </div>
    {(builder.Phone_Number || builder.Website_URL) && <div className={builder.Phone_Number && builder.Website_URL ? "mobile-contact-bar has-two" : "mobile-contact-bar"} role="region" aria-label={`Contact ${builder.Business_Name}`}>
      {builder.Phone_Number && <a className="button" href={telLink} onClick={() => trackContactClick("phone")}><Phone size={17} aria-hidden="true" />Call</a>}
      {builder.Website_URL && <a className="button button-outline" href={builder.Website_URL} target="_blank" rel="noreferrer" onClick={() => trackContactClick("company_website")}><Globe2 size={17} aria-hidden="true" />Website</a>}
    </div>}
  </div>;
}
