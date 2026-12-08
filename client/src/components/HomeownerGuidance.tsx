import { ArrowUpRight } from "lucide-react";
import { Link } from "wouter";
import { buildFaqPageJsonLd, serializeJsonLd } from "@/data/jsonld";
import { bricksumsHome, costFactors, hiringChecks, materialCalculators, type Faq } from "@/data/serviceGuidance";

export function CostFactors({ serviceSlug, title }: { serviceSlug: string; title: string }) {
  const factors = costFactors[serviceSlug];
  if (!factors?.length) return null;
  return <section className="section-block guidance-section" aria-labelledby="cost-factors-title">
    <p className="eyebrow">Pricing</p>
    <h2 id="cost-factors-title">{title}</h2>
    <p>Prices depend on the job, so ask each business for a written, itemised quote after a site visit. These are the things that usually change the price:</p>
    <ul className="guidance-list">{factors.map((factor) => <li key={factor}>{factor}</li>)}</ul>
    <p className="results-disclaimer">Southampton Traders does not publish price estimates. See <Link href="/homeowner-guides/">how to compare builder quotes</Link>.</p>
  </section>;
}

export function MaterialCalculators({ serviceSlug, serviceName }: { serviceSlug: string; serviceName: string }) {
  const links = materialCalculators[serviceSlug];
  if (!links?.length) return null;
  return <section className="section-block guidance-section" aria-labelledby="material-calculators-title">
    <p className="eyebrow">Before you talk to builders</p>
    <h2 id="material-calculators-title">Work out materials for {serviceName.toLowerCase()}</h2>
    <p>Free calculators on BrickSums can help you size up the job, so you can check the quantities and allowances in each quote.</p>
    <ul className="guidance-list">{links.map((link) => <li key={link.href}><a className="text-link" href={link.href} target="_blank" rel="noopener">{link.label} <ArrowUpRight size={14} aria-hidden="true" /></a></li>)}</ul>
    <p className="results-disclaimer">BrickSums is a separate free calculator site from the same owner as Southampton Traders. Its results are estimates for planning, not quotes. <a href={bricksumsHome} target="_blank" rel="noopener">See all BrickSums calculators</a>.</p>
  </section>;
}

/**
 * Compact version of the hiring checks for directory pages. The full checklist lives on
 * /guides/checking-a-builder/, so listing pages link there instead of repeating it.
 */
export function HiringSummary({ title = "Check a business before you hire" }: { title?: string }) {
  return <aside className="section-block check-summary-box" aria-labelledby="hiring-summary-title">
    <h2 id="hiring-summary-title">{title}</h2>
    <p>Southampton Traders lists businesses but does not vet them. Three quick checks:</p>
    <ul>
      <li>Look the company up on <a className="text-link" href="https://find-and-update.company-information.service.gov.uk/" target="_blank" rel="noopener noreferrer">Companies House</a> and confirm it is active.</li>
      <li>Ask for current public liability insurance, and check any trade scheme (TrustMark, Gas Safe) on the scheme's own register.</li>
      <li>Get a written, itemised quote and pay in stages, not large sums up front.</li>
    </ul>
    <p><Link className="text-link" href="/guides/checking-a-builder/">Read the full guide to checking a builder <ArrowUpRight size={14} aria-hidden="true" /></Link></p>
  </aside>;
}

export function HiringChecklist({ title = "How to check a business before you hire" }: { title?: string }) {
  return <section className="section-block guidance-section" aria-labelledby="hiring-checklist-title">
    <p className="eyebrow">Check before you hire</p>
    <h2 id="hiring-checklist-title">{title}</h2>
    <p>Southampton Traders does not vet listed businesses. These checks take a few minutes and use official sources you can rely on.</p>
    <ol className="hiring-checklist">{hiringChecks.map((check) => <li key={check.heading}>
      <h3>{check.heading}</h3>
      <p>{check.body}</p>
      {check.link && <a className="text-link" href={check.link.href} target="_blank" rel="noopener noreferrer">{check.link.label} <ArrowUpRight size={14} aria-hidden="true" /></a>}
    </li>)}</ol>
    <p className="results-disclaimer">Read the full <Link href="/guides/checking-a-builder/">guide to checking a builder</Link>.</p>
  </section>;
}

export function FaqSection({ faqs, title, pageUrl }: { faqs: Faq[]; title: string; pageUrl: string }) {
  if (!faqs.length) return null;
  return <section className="section-block guidance-section" aria-labelledby="faq-title">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(buildFaqPageJsonLd(pageUrl, faqs)) }} />
    <p className="eyebrow">Questions</p>
    <h2 id="faq-title">{title}</h2>
    <div className="faq-list">{faqs.map((faq) => <article key={faq.question} className="faq-item">
      <h3>{faq.question}</h3>
      <p>{faq.answer}</p>
    </article>)}</div>
  </section>;
}
