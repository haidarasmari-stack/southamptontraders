import { ArrowRight, ArrowUpRight, MapPin } from "lucide-react";
import { Link, useParams } from "wouter";
import BuilderCard from "@/components/BuilderCard";
import TraderCard from "@/components/TraderCard";
import { Breadcrumbs } from "@/components/SiteFrame";
import { FaqSection, HiringSummary } from "@/components/HomeownerGuidance";
import { hasServiceAreaPage, serviceHeading, services } from "@/data/catalog";
import { buildBreadcrumbJsonLd, buildCollectionPageJsonLd, serializeJsonLd } from "@/data/jsonld";
import {
  getNeighbourhood,
  HMO_RULE,
  HMO_SOURCES,
  HMO_THRESHOLD,
  neighbourhoodBuilders,
  neighbourhoodPath,
  neighbourhoodPlumbers,
  neighbourhoods,
  type Neighbourhood,
} from "@/data/neighbourhoods";
import { traderPath } from "@/data/trades";
import { metaForPath, SITE_ORIGIN, usePageMeta } from "@/lib/seo";
import NotFound from "@/pages/NotFound";

function Sources({ items }: { items: Array<{ label: string; href: string }> }) {
  return <p className="results-disclaimer">Source{items.length > 1 ? "s" : ""}: {items.map((item, index) => <span key={item.href}>{index ? "; " : ""}<a href={item.href} target="_blank" rel="noopener noreferrer">{item.label} <ArrowUpRight size={12} aria-hidden="true" /></a></span>)}</p>;
}

export function neighbourhoodFaqs(item: Neighbourhood) {
  const { inDistrict, nearby } = neighbourhoodBuilders(item);
  const plumbers = neighbourhoodPlumbers(item);
  return [
    {
      question: `How many builders are based in ${item.name}?`,
      answer: `Southampton Traders lists ${inDistrict.length} building ${inDistrict.length === 1 ? "firm" : "firms"} with an address in ${item.outcode}, and ${nearby.length} more in the neighbouring ${item.nearby.join(", ")} districts shown on this page. Every listed Southampton builder is on our Southampton builders page.`,
    },
    {
      question: `Are there plumbers based in ${item.name}?`,
      answer: plumbers.inDistrict.length
        ? `${plumbers.inDistrict.length} plumbing or heating ${plumbers.inDistrict.length === 1 ? "firm is" : "firms are"} listed with an address in ${item.outcode}. ${plumbers.others.length} more Southampton plumbers and heating engineers are listed below, nearest first.`
        : `None of the plumbers we list gives an address in ${item.outcode} yet. ${plumbers.others.length} Southampton plumbers and heating engineers are listed below, nearest first. For gas work, check the engineer on the Gas Safe Register.`,
    },
    {
      question: `Is my home in ${item.name} in a conservation area?`,
      answer: `${item.conservation.body} Conservation areas in or near ${item.name}: ${item.conservation.areas.map((area) => area.name).join(", ")}. Southampton City Council's conservation area map shows the exact boundaries.`,
    },
    {
      question: `Do I need planning permission to turn a house in ${item.name} into an HMO?`,
      answer: `Yes, for a small HMO. ${HMO_RULE}`,
    },
    ...item.extraFaqs,
  ];
}

export default function NeighbourhoodPage() {
  const { hood } = useParams<{ hood: string }>();
  const item = getNeighbourhood(hood);
  const path = item ? neighbourhoodPath(item) : `/locations/southampton/${hood}/`;
  const meta = metaForPath(path);
  usePageMeta(meta);
  if (!item) return <NotFound />;

  const pageUrl = `${SITE_ORIGIN}${path}`;
  const { inDistrict, nearby } = neighbourhoodBuilders(item);
  const plumbers = neighbourhoodPlumbers(item);
  const faqs = neighbourhoodFaqs(item);
  const crumbs = [
    { name: "Home", url: `${SITE_ORIGIN}/`, href: "/" },
    { name: "Builders in Southampton", url: `${SITE_ORIGIN}/locations/southampton/`, href: "/locations/southampton/" },
    { name: item.name, url: pageUrl },
  ];
  const listed = [...inDistrict, ...nearby];
  const collection = buildCollectionPageJsonLd(SITE_ORIGIN, pageUrl, { name: meta.title, description: meta.description }, listed, { name: `${item.name}, Southampton`, postalCode: item.outcode });
  const southamptonServicePages = services.filter((service) => hasServiceAreaPage(service.slug, "southampton"));
  const others = neighbourhoods.filter((other) => other.slug !== item.slug);

  return <div className="page wrap">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(buildBreadcrumbJsonLd(crumbs.map(({ name, url }) => ({ name, url })))) }} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(collection) }} />
    <Breadcrumbs schema={false} items={crumbs.map(({ name, href }) => ({ label: name, ...(href ? { href } : {}) }))} />
    <div className="page-heading">
      <p className="eyebrow">{item.places.join(", ")} · {item.outcode}</p>
      <h1>Builders and plumbers in {item.name}, Southampton</h1>
      <p className="section-intro">Local building firms, plumbers and heating engineers for {item.places.slice(0, -1).join(", ")} and {item.places[item.places.length - 1]} ({item.outcode}), with the planning rules that apply here. Firms with an address in {item.outcode} come first, then those next door. Listing is not an endorsement, so check each firm before you hire.</p>
    </div>

    <section className="section-block" aria-labelledby="hood-builders">
      <div className="section-heading"><div><p className="eyebrow">Building firms</p><h2 id="hood-builders">{inDistrict.length ? `${inDistrict.length} ${inDistrict.length === 1 ? "builder" : "builders"} based in ${item.name} (${item.outcode})` : `Builders near ${item.name}`}</h2></div><Link className="text-link" href="/locations/southampton/">All Southampton builders <ArrowRight size={16} aria-hidden="true" /></Link></div>
      {inDistrict.length > 0 && <div className="builder-card-list">{inDistrict.map((builder) => <BuilderCard key={builder.slug} builder={builder} sponsored={builder.sponsoredInGeneralSearch} />)}</div>}
      {nearby.length > 0 && <>
        <h3 className="page-detail-subheading">Builders next door in {item.nearby.join(", ")}</h3>
        <div className="builder-card-list">{nearby.map((builder) => <BuilderCard key={builder.slug} builder={builder} sponsored={builder.sponsoredInGeneralSearch} />)}</div>
      </>}
    </section>

    <section className="section-block" aria-labelledby="hood-plumbers">
      <div className="section-heading"><div><p className="eyebrow">Plumbing and heating</p><h2 id="hood-plumbers">Plumbers and heating engineers {plumbers.inDistrict.length ? `in ${item.name}` : `near ${item.name}`}</h2></div><Link className="text-link" href="/plumbers/southampton/">All Southampton plumbers <ArrowRight size={16} aria-hidden="true" /></Link></div>
      {plumbers.inDistrict.length === 0 && <p className="results-disclaimer">None of the plumbers we list gives an address in {item.outcode} yet. These are the nearest Southampton firms we list.</p>}
      <div className="builder-card-list">{[...plumbers.inDistrict, ...plumbers.others].map((entry) => entry.kind === "trader"
        ? <TraderCard key={traderPath(entry.trader)} trader={entry.trader} />
        : <BuilderCard key={entry.builder.slug} builder={entry.builder} />)}</div>
      <p className="results-disclaimer">Anyone working on a gas boiler or gas appliance must be on the <a href="https://www.gassaferegister.co.uk/" target="_blank" rel="noopener noreferrer">Gas Safe Register</a>. Check the engineer's card before work starts.</p>
    </section>

    <section className="section-block southampton-answer-section" aria-labelledby="hood-homes">
      <p className="eyebrow">{item.name} ({item.outcode})</p>
      <h2 id="hood-homes">Homes and planning in {item.name}</h2>
      <p>{item.housing.body}</p>
      <Sources items={item.housing.sources} />
      <h3>Conservation areas</h3>
      <p>{item.conservation.body}</p>
      <ul>{item.conservation.areas.map((area) => <li key={area.name}><strong>{area.name}.</strong> {area.detail}</li>)}</ul>
      <p>In a conservation area, the council has extra controls over demolition and work to trees. Permitted development rights are also narrower, so, for example, side extensions and roof extensions need planning permission.</p>
      <Sources items={item.conservation.sources} />
      <h3>Houses in multiple occupation</h3>
      <p>{HMO_RULE} {HMO_THRESHOLD} Our <Link href="/guides/hmo-rules-southampton/">HMO rules guide</Link> also covers licensing.</p>
      <Sources items={HMO_SOURCES} />
      <p>Read our <Link href="/guides/planning-permission-southampton/">guide to planning permission in Southampton</Link> before you design an extension or loft conversion.</p>
    </section>

    <HiringSummary title={`How to check a builder or plumber in ${item.name}`} />
    <FaqSection faqs={faqs} title={`Builders and plumbers in ${item.name}: common questions`} pageUrl={pageUrl} />

    <section className="browse-more"><h2>Building services across Southampton</h2><div className="inline-link-list">{southamptonServicePages.map((service) => <Link key={service.slug} href={`/services/${service.slug}/southampton/`}>{serviceHeading(service.slug)} in Southampton<ArrowRight size={14} aria-hidden="true" /></Link>)}</div></section>
    <section className="browse-more"><h2>Other Southampton neighbourhoods</h2><div className="inline-link-list">{others.map((other) => <Link key={other.slug} href={neighbourhoodPath(other)}><MapPin size={14} aria-hidden="true" />{other.name} ({other.outcode})<ArrowRight size={14} aria-hidden="true" /></Link>)}</div></section>
    <p className="results-disclaimer">Business details are compiled from public company and trade sources. A firm's postcode district comes from the address on its profile. Being listed is not an endorsement, and details can change.</p>
  </div>;
}
