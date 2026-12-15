import { ArrowUpRight, Check, Globe2, MapPin, Phone, Wrench } from "lucide-react";
import { Link } from "wouter";
import { locationName } from "@/data/catalog";
import { phoneHref, TRADE_RESEARCH_DATE, traderPath, traderShortlistKey, type Trader } from "@/data/trades";
import ShortlistToggle from "@/components/ShortlistToggle";
import { trackContactClick } from "@/lib/analytics";

const POSTCODE = /\b[A-Z]{1,2}\d[A-Z\d]?\s*\d[A-Z]{2}\b/;

/** Short listing card for a plumber, electrician or locksmith. The full write-up lives on the profile page. */
export default function TraderCard({ trader }: { trader: Trader }) {
  const profilePath = traderPath(trader);
  const area = locationName(trader.area);
  const postcode = trader.address.match(POSTCODE)?.[0];
  const shownServices = trader.services.slice(0, 3).join(", ");
  const extra = trader.services.length - 3;

  return <article className="builder-card">
    <div className="builder-card-content">
      <div className="card-topline"><span className="eyebrow-small">{area}</span><span className="status-unverified">Directory listing</span></div>
      <h3><Link href={profilePath}>{trader.name}</Link></h3>
      <ul className="builder-card-lines">
        <li><Wrench size={14} aria-hidden="true" /><span>{shownServices}{extra > 0 ? ` +${extra} more` : ""}</span></li>
        <li><MapPin size={14} aria-hidden="true" /><span>{postcode ? `${postcode}, ${area}` : area}</span></li>
      </ul>
      {trader.credentials.length > 0 && <ul className="glance-chip-list" aria-label={`At a glance: ${trader.name}`}>
        {trader.credentials.map((fact) => <li className="glance-chip" key={fact.label} title={fact.detail}><Check size={13} aria-hidden="true" />{fact.label}</li>)}
      </ul>}
      <p className="card-checked">Details checked {trader.researchedOn ?? TRADE_RESEARCH_DATE}</p>
      <div className="builder-card-actions">
        <ShortlistToggle builderSlug={traderShortlistKey(trader)} builderName={trader.name} />
        <Link className="builder-card-action" href={profilePath}>View profile <ArrowUpRight size={15} aria-hidden="true" /></Link>
        {trader.phone && <a className="builder-card-action" href={phoneHref(trader.phone)} onClick={() => trackContactClick("phone")}><Phone size={15} aria-hidden="true" />Call {trader.phone}</a>}
        {trader.website && <a className="builder-card-action" href={trader.website} target="_blank" rel="noreferrer" onClick={() => trackContactClick("company_website")}><Globe2 size={15} aria-hidden="true" />Company website <ArrowUpRight size={14} aria-hidden="true" /></a>}
      </div>
    </div>
  </article>;
}
