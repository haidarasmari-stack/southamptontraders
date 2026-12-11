import { Link } from "wouter";
import GuideArticleLayout from "@/components/GuideArticleLayout";
import { FaqSection } from "@/components/HomeownerGuidance";
import { buildDatasetJsonLd, serializeJsonLd } from "@/data/jsonld";
import { SITE_ORIGIN } from "@/lib/seo";
import {
  builderAreaRows,
  builderServiceRows,
  contactRows,
  recordRows,
  REPORT_PATH,
  REPORT_PUBLISHED,
  reportTotals,
  startYearSummary,
  tradeRows,
} from "@/data/tradesReport";
import { TRADE_LISTINGS_CHECKED } from "@/data/trades";

/** Original figures from the directory's own profiles. Every number is computed at build time. */
export default function SouthamptonTradesReport() {
  const totals = reportTotals();
  const areas = builderAreaRows();
  const servicesRows = builderServiceRows();
  const contact = contactRows();
  const records = recordRows();
  const years = startYearSummary();
  const tradeTable = tradeRows();
  const topServices = servicesRows.slice(0, 3);
  const regionalTotal = areas.reduce((sum, row) => sum + row.regional, 0);
  const southampton = totals.southampton;
  const electricians = tradeTable.find((row) => row.href === "/electricians/");
  const plumbers = tradeTable.find((row) => row.href === "/plumbers/");
  const dataset = buildDatasetJsonLd(SITE_ORIGIN, `${SITE_ORIGIN}${REPORT_PATH}/`, {
    name: "Southampton trades report 2026: builder and trade profile counts",
    description: `Counts of ${totals.total} builder and trade profiles listed by Southampton Traders across ${totals.areas} areas of Southampton and south Hampshire, by area, service, published contact details and recorded trade registrations.`,
    datePublished: REPORT_PUBLISHED,
    variables: ["Profiles by area", "Local and regional firms by area", "Services listed by builders", "Contact details published", "Trade registrations recorded", "Start years on record"],
  });

  const faqs = [
    ...(southampton ? [{ question: "How many builders are listed in Southampton?", answer: `Southampton Traders lists ${southampton.count} building firms for the Southampton area (SO14 to SO19). ${southampton.local} are based in or near the city and ${southampton.regional} are regional firms based further away that say they cover Southampton.` }] : []),
    { question: "What building work do Southampton-area firms offer most?", answer: `Of ${totals.builders} building firms listed, ${topServices.map((row) => `${row.share}% list ${row.label.toLowerCase()}`).join(", ")}.` },
    ...(electricians && electricians.withScheme !== undefined ? [{ question: "How many listed electricians are NICEIC or NAPIT registered?", answer: `${electricians.withScheme} of the ${electricians.count} electricians listed have an NICEIC or NAPIT registration recorded on their profile. Check the scheme's own register before you hire.` }] : []),
  ];

  return <GuideArticleLayout
    path={REPORT_PATH}
    headline="Southampton trades report 2026"
    section="Original data"
    publishedDate={REPORT_PUBLISHED}
    after={<FaqSection faqs={faqs} title="Southampton trades report: common questions" pageUrl={`${SITE_ORIGIN}${REPORT_PATH}/`} />}
  >
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(dataset) }} />
    <h2>Key findings</h2>
    <ul>
      <li>Southampton Traders lists <strong>{totals.total} businesses</strong>: {totals.builders} building firms and {totals.tradeOnly} specialist trades across {totals.trades} trades, in {totals.areas} areas from the New Forest to Fareham.</li>
      {southampton && <li><strong>{southampton.count} building firms</strong> list the Southampton area (SO14 to SO19). {southampton.local} of them ({southampton.share}%) are based in or near the city; {southampton.regional} give a base further away, such as Salisbury, Poole or Portsmouth.</li>}
      <li>The most listed building services are {topServices.map((row, index) => <span key={row.label}>{index ? (index === topServices.length - 1 ? " and " : ", ") : ""}{row.label.toLowerCase()} ({row.share}% of firms)</span>)}.</li>
      {electricians && electricians.withScheme !== undefined && <li><strong>{electricians.withScheme} of {electricians.count} electricians</strong> ({electricians.schemeShare}%) have an NICEIC or NAPIT registration recorded on their profile.</li>}
      {plumbers && plumbers.withScheme !== undefined && <li><strong>{plumbers.withScheme} of {plumbers.count} plumbers</strong> ({plumbers.schemeShare}%) have a Gas Safe or OFTEC registration recorded. Some of the rest do not work on gas or oil, so always check the register for the job you need.</li>}
      {years && <li>Of the {years.sample} building firms with a start year on record, the median start year is <strong>{years.median}</strong> and the oldest dates from {years.earliest}.</li>}
    </ul>
    <p>These numbers describe the directory, not every tradesperson in Hampshire. They come from the profiles we have researched and checked on {TRADE_LISTINGS_CHECKED}, and they change as listings are added. We do not publish prices, ratings or reviews here, because we have not collected them.</p>

    <h2>Building firms by area</h2>
    <p>Each area page now lists firms based locally first, then regional firms that say they cover the area but give an address further away. {regionalTotal} area listings fall into the regional group.</p>
    <div className="table-scroll"><table className="data-table guide-table">
      <thead><tr><th scope="col">Area</th><th scope="col">Firms listed</th><th scope="col">Based locally</th><th scope="col">Regional</th></tr></thead>
      <tbody>{areas.map((row) => <tr key={row.label}><th scope="row"><Link href={row.href}>{row.label}</Link></th><td>{row.count}</td><td>{row.local} ({row.share}%)</td><td>{row.regional}</td></tr>)}</tbody>
    </table></div>
    <p className="results-disclaimer">A firm can be listed in more than one area, so the column adds up to more than {totals.builders}. "Based locally" means the address or postcode on the profile is in the area's postcode district (SO for most areas, SO or PO for Fareham, SO, BH23 to BH25 or SP5 to SP6 for the New Forest), or no address is published.</p>

    <h2>Which building services firms list</h2>
    <div className="table-scroll"><table className="data-table guide-table">
      <thead><tr><th scope="col">Service</th><th scope="col">Firms listing it</th><th scope="col">Share of {totals.builders} firms</th></tr></thead>
      <tbody>{servicesRows.map((row) => <tr key={row.label}><th scope="row">{row.href ? <Link href={row.href}>{row.label}</Link> : row.label}</th><td>{row.count}</td><td>{row.share}%</td></tr>)}</tbody>
    </table></div>
    <p className="results-disclaimer">Most firms list several services, so shares add up to more than 100%.</p>

    <h2>Contact details firms publish</h2>
    <div className="table-scroll"><table className="data-table guide-table">
      <thead><tr><th scope="col">Published</th><th scope="col">Firms</th><th scope="col">Share</th></tr></thead>
      <tbody>{contact.map((row) => <tr key={row.label}><th scope="row">{row.label}</th><td>{row.count}</td><td>{row.share}%</td></tr>)}</tbody>
    </table></div>

    <h2>Records found when researching building firms</h2>
    <p>These are the records written into each profile from Companies House, the Federation of Master Builders (FMB) directory or the firm's own website. A firm without one of these noted may still have it; we only count what we recorded.</p>
    <div className="table-scroll"><table className="data-table guide-table">
      <thead><tr><th scope="col">Record</th><th scope="col">Firms</th><th scope="col">Share of {totals.builders}</th></tr></thead>
      <tbody>{records.map((row) => <tr key={row.label}><th scope="row">{row.label}</th><td>{row.count}</td><td>{row.share}%</td></tr>)}</tbody>
    </table></div>
    {years && <>
      <h3>How long firms have been trading</h3>
      <p>{years.sample} firms have a start year on record, from {years.earliest} to {years.latest}. The median is {years.median}.</p>
      <div className="table-scroll"><table className="data-table guide-table">
        <thead><tr><th scope="col">Started</th><th scope="col">Firms</th><th scope="col">Share of {years.sample}</th></tr></thead>
        <tbody>{years.bands.map((band) => <tr key={band.label}><th scope="row">{band.label}</th><td>{band.count}</td><td>{band.share}%</td></tr>)}</tbody>
      </table></div>
      <p className="results-disclaimer">This is a small sample and leans toward firms that publish their history, so treat it as a rough guide.</p>
    </>}

    <h2>Specialist trades and their registrations</h2>
    <p>For trades with a legal or main industry register, this is how many listed firms have that registration recorded on their profile, with the source linked there.</p>
    <div className="table-scroll"><table className="data-table guide-table">
      <thead><tr><th scope="col">Trade</th><th scope="col">Profiles</th><th scope="col">Main register recorded</th><th scope="col">Which? Trusted Trader</th></tr></thead>
      <tbody>{tradeTable.map((row) => <tr key={row.label}><th scope="row"><Link href={row.href}>{row.label}</Link></th><td>{row.count}</td><td>{row.withScheme === undefined ? "No single register" : `${row.withScheme} (${row.schemeShare}%), ${row.schemeLabel}`}</td><td>{row.withWhich} ({row.whichShare}%)</td></tr>)}</tbody>
    </table></div>
    <p className="results-disclaimer">Locksmiths are only listed if they are Master Locksmiths Association approved, so that figure is 100% by design.</p>

    <h2>How we made this report</h2>
    <p>Every figure is a count of profiles in the Southampton Traders directory, worked out automatically from the same data that powers the listing pages. Profiles are researched from public sources: Companies House, trade registers (Gas Safe, NICEIC, NAPIT, the Master Locksmiths Association and others), the FMB directory, Which? Trusted Traders and each firm's own website. Read <Link href="/reviews/">how we check listings</Link>.</p>
    <p>You are welcome to quote these figures. Please credit "Southampton Traders" and link to this page.</p>
  </GuideArticleLayout>;
}
