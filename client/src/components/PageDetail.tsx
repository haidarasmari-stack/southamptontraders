import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Link } from "wouter";
import { areaDetails, serviceDetails, type ContentLink, type ContentStep } from "@/data/pageContent";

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
