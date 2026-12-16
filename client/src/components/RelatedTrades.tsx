import { ArrowRight } from "lucide-react";
import { Link } from "wouter";
import { getLocation, getService, serviceTrade, hasServiceAreaPage } from "@/data/catalog";
import { paymentGuidance, relatedForService, relatedTradesByTrade, serviceDecisionChecklists } from "@/data/relatedTrades";
import { getTrade, hasTradeAreaPage, type TradeSlug } from "@/data/trades";

function tradeHref(slug: TradeSlug, placeSlug?: string) {
  return placeSlug && hasTradeAreaPage(slug, placeSlug) ? `/${slug}/${placeSlug}/` : `/${slug}/`;
}

/** "Often needed alongside" links on trade hubs and trade town pages. */
export function RelatedTradesForTrade({ current, placeSlug }: { current: TradeSlug; placeSlug?: string }) {
  const related = (relatedTradesByTrade[current] ?? []).map((slug) => getTrade(slug)).filter((trade) => trade !== undefined);
  if (!related.length) return null;
  const place = placeSlug ? getLocation(placeSlug) : undefined;
  const plural = getTrade(current)?.plural.toLowerCase() ?? "";
  return <section className="browse-more" aria-labelledby="related-trades-title">
    <h2 id="related-trades-title">Often needed alongside {plural}</h2>
    <div className="inline-link-list">{related.map((trade) => {
      const href = tradeHref(trade.slug, placeSlug);
      return <Link key={trade.slug} href={href}>{trade.plural}{place && href !== `/${trade.slug}/` ? ` in ${place.name}` : ""}<ArrowRight size={14} aria-hidden="true" /></Link>;
    })}</div>
  </section>;
}

/** Specialist trades and related building services on builder service pages. */
export function RelatedTradesForService({ serviceSlug, placeSlug }: { serviceSlug: string; placeSlug?: string }) {
  const related = relatedForService[serviceSlug];
  if (!related) return null;
  const place = placeSlug ? getLocation(placeSlug) : undefined;
  const label = serviceTrade(serviceSlug).toLowerCase();
  const trades = related.trades.filter((item) => getTrade(item.trade));
  const services = related.services.filter((slug) => getService(slug));
  return <section className="section-block" aria-labelledby="related-work-title">
    <p className="eyebrow">Plan the whole job</p>
    <h2 id="related-work-title">Trades often needed alongside {label}{place ? ` in ${place.name}` : ""}</h2>
    <ul className="guidance-list">{trades.map((item) => {
      const trade = getTrade(item.trade)!;
      const href = tradeHref(item.trade, placeSlug);
      return <li key={item.trade}><Link className="text-link" href={href}>{trade.plural}{place && href !== `/${item.trade}/` ? ` in ${place.name}` : ""}</Link>: {item.why}.</li>;
    })}</ul>
    {services.length > 0 && <div className="inline-link-list">{services.map((slug) => {
      const href = placeSlug && hasServiceAreaPage(slug, placeSlug) ? `/services/${slug}/${placeSlug}/` : `/services/${slug}/`;
      return <Link key={slug} href={href}>{serviceTrade(slug)}{place && href !== `/services/${slug}/` ? ` in ${place.name}` : ""}<ArrowRight size={14} aria-hidden="true" /></Link>;
    })}</div>}
  </section>;
}

/** Quote, approvals and red-flag checklist for builder services without a long homeowner guide. */
export function ServiceDecisionChecklist({ serviceSlug, placeName }: { serviceSlug: string; placeName?: string }) {
  const list = serviceDecisionChecklists[serviceSlug];
  if (!list) return null;
  const label = serviceTrade(serviceSlug).toLowerCase();
  return <section className="section-block southampton-answer-section" aria-labelledby="decision-checklist-title">
    <p className="eyebrow">Before you choose</p>
    <h2 id="decision-checklist-title">Hiring {label}{placeName ? ` in ${placeName}` : " in Southampton and Hampshire"}: a checklist</h2>
    <div className="southampton-answer-grid">
      <article><h3>Get these in the written quote</h3><ul className="guidance-list">{list.inWriting.map((item) => <li key={item}>{item}</li>)}</ul></article>
      <article><h3>Approvals and certificates</h3><ul className="guidance-list">{list.approvals.map((item) => <li key={item}>{item}</li>)}</ul></article>
      <article><h3>Red flags</h3><ul className="guidance-list">{list.redFlags.map((item) => <li key={item}>{item}</li>)}</ul></article>
    </div>
    <p><strong>Deposits and paying:</strong> {paymentGuidance}</p>
    <p className="results-disclaimer">General guidance, not legal advice. For a problem with a trader, contact the <a href="https://www.citizensadvice.org.uk/consumer/" target="_blank" rel="noopener noreferrer">Citizens Advice consumer helpline</a>, which passes cases to Trading Standards.</p>
  </section>;
}
