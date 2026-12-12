import { ArrowUpRight, Check, Globe2, MapPin, Phone, Wrench } from "lucide-react";
import { Link } from "wouter";
import { companiesHouseSearchUrl, locationName, phoneHref, type BuilderProfile } from "@/data/catalog";
import { cardBase, cardSpeciality, cardSummary, glanceFacts } from "@/data/listingFacts";
import ShortlistToggle from "@/components/ShortlistToggle";
import { trackContactClick } from "@/lib/analytics";

/** Short listing card. The full write-up lives on the profile page. */
export default function BuilderCard({ builder, sponsored = false }: { builder: BuilderProfile; sponsored?: boolean }) {
  const profilePath = `/builder/${builder.slug}/`;
  const telLink = phoneHref(builder.Phone_Number);
  const facts = glanceFacts(builder);
  const summary = cardSummary(builder);
  const hasPhone = Boolean(builder.Phone_Number.trim());
  const hasWebsite = Boolean(builder.Website_URL.trim());
  const missing = hasPhone && hasWebsite ? "" : !hasPhone && !hasWebsite
    ? "No phone number or website listed yet."
    : !hasPhone ? "No phone number listed yet." : "No website listed yet.";

  return <article className="builder-card">
    <div className="builder-card-content">
      <div className="card-topline"><span className="eyebrow-small">{locationName(builder.locationSlugs[0] ?? "")}</span><span className="status-unverified">Directory listing</span>{sponsored && <span className="sponsored-placement">Sponsored</span>}</div>
      <h3><Link href={profilePath}>{builder.Business_Name}</Link></h3>
      {summary && <p className="builder-card-summary">{summary}</p>}
      <ul className="builder-card-lines">
        <li><Wrench size={14} aria-hidden="true" /><span>{cardSpeciality(builder)}</span></li>
        <li><MapPin size={14} aria-hidden="true" /><span>{cardBase(builder)}</span></li>
      </ul>
      {facts.length > 0 && <ul className="glance-chip-list" aria-label={`At a glance: ${builder.Business_Name}`}>
        {facts.map((fact) => <li className="glance-chip" key={fact.label} title={fact.detail}><Check size={13} aria-hidden="true" />{fact.label}</li>)}
      </ul>}
      <div className="builder-card-actions">
        <ShortlistToggle builderSlug={builder.slug} builderName={builder.Business_Name} />
        <Link className="builder-card-action" href={profilePath}>View profile <ArrowUpRight size={15} aria-hidden="true" /></Link>
        {builder.Phone_Number && <a className="builder-card-action" href={telLink} onClick={() => trackContactClick("phone")}><Phone size={15} aria-hidden="true" />Call {builder.Phone_Number}</a>}
        {builder.Website_URL && <a className="builder-card-action" href={builder.Website_URL} target="_blank" rel="noreferrer" onClick={() => trackContactClick("company_website")}><Globe2 size={15} aria-hidden="true" />Company website <ArrowUpRight size={14} aria-hidden="true" /></a>}
      </div>
      {missing && <p className="builder-card-gap">{missing} <a href={companiesHouseSearchUrl(builder.Business_Name)} target="_blank" rel="noreferrer">Look it up on Companies House <ArrowUpRight size={12} aria-hidden="true" /></a></p>}
    </div>
  </article>;
}
