import { ArrowUpRight } from "lucide-react";
import { Link } from "wouter";
import GuideArticleLayout from "@/components/GuideArticleLayout";
import { FaqSection } from "@/components/HomeownerGuidance";
import { buildDatasetJsonLd, serializeJsonLd } from "@/data/jsonld";
import { SITE_ORIGIN } from "@/lib/seo";
import {
  councilRows,
  englandSummary,
  latestQuarter,
  PLANNING_SOURCE,
  PLANNING_TRACKER_PATH,
  PLANNING_TRACKER_PUBLISHED,
  quarterlyRows,
  quarterLabel,
  yearRange,
} from "@/data/planningStats";

const external = (href: string, label: string) => <a href={href} target="_blank" rel="noopener noreferrer">{label} <ArrowUpRight size={13} aria-hidden="true" /></a>;
const show = (value: number | null) => (value === null ? "n/a" : `${value}%`);
const OGL = "https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/";

/** Official council figures, rebuilt each quarter with scripts/build-planning-stats.mjs. */
export default function SouthamptonPlanningTracker() {
  const councils = councilRows();
  const england = englandSummary();
  const southampton = councils.find((row) => row.name === "Southampton")!;
  const byApproval = [...councils].sort((a, b) => (b.year.householdApproval ?? 0) - (a.year.householdApproval ?? 0));
  const highest = byApproval[0];
  const lowest = byApproval[byApproval.length - 1];
  const totalLocal = councils.reduce((total, row) => total + row.year.householdDecisions, 0);
  const trend = quarterlyRows("Southampton");
  const period = `${yearRange.from} to ${yearRange.to}`;
  const pageUrl = `${SITE_ORIGIN}${PLANNING_TRACKER_PATH}/`;
  const dataset = buildDatasetJsonLd(SITE_ORIGIN, pageUrl, {
    name: `Southampton and south Hampshire planning approval rates, ${period}`,
    description: `Householder planning decisions, approval rates and decision times for Southampton, Eastleigh, Fareham, Winchester, Test Valley and New Forest councils, from official MHCLG planning statistics.`,
    datePublished: PLANNING_TRACKER_PUBLISHED,
    variables: ["Householder decisions", "Householder approval rate", "Householder decisions made on time", "Extension of time agreements", "Applications received", "Larger home extension prior approvals"],
    license: OGL,
    isBasedOn: PLANNING_SOURCE.url,
  });

  const faqs = [
    { question: "How many householder planning applications are approved in Southampton?", answer: `Southampton City Council approved ${show(southampton.year.householdApproval)} of the householder applications it decided in the year from ${period}: ${southampton.year.householdGranted} granted and ${southampton.year.householdRefused} refused. The figure for England was ${show(england.householdApproval)}.` },
    { question: "Which council near Southampton approves the most extensions?", answer: `In the year from ${period}, ${highest.label} had the highest householder approval rate of the six councils, at ${show(highest.year.householdApproval)}. ${lowest.label} had the lowest, at ${show(lowest.year.householdApproval)}.` },
    { question: "How long does Southampton take to decide a householder application?", answer: `The target is 8 weeks. Southampton decided ${show(southampton.year.householdOnTime)} of householder applications within 8 weeks or an extended deadline agreed with the applicant. ${show(southampton.year.householdExtensionShare)} needed an agreed extension.` },
  ];

  return <GuideArticleLayout
    findBuilders="extensions"
    path={PLANNING_TRACKER_PATH}
    headline="Southampton planning tracker: approval rates and decision times"
    section="Original data"
    publishedDate={PLANNING_TRACKER_PUBLISHED}
    after={<FaqSection faqs={faqs} title="Planning approval rates: common questions" pageUrl={pageUrl} />}
  >
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(dataset) }} />
    <p>How likely is your extension, loft dormer or porch to get planning permission, and how long will the council take? This page tracks the official figures for the six councils that cover Southampton and the areas around it. It is updated each quarter when the government publishes new statistics. The latest figures run to {yearRange.to}.</p>

    <h2>Key findings, {period}</h2>
    <ul>
      <li><strong>Southampton City Council approved {show(southampton.year.householdApproval)}</strong> of the {southampton.year.householdDecisions} householder applications it decided ({southampton.year.householdRefused} refused). Across England the figure was {show(england.householdApproval)}.</li>
      <li>{highest.label} had the highest approval rate locally, at <strong>{show(highest.year.householdApproval)}</strong>. {lowest.label} had the lowest, at {show(lowest.year.householdApproval)}.</li>
      <li>The six councils decided <strong>{totalLocal.toLocaleString("en-GB")} householder applications</strong> between them.</li>
      <li>Southampton decided {show(southampton.year.householdOnTime)} of householder applications on time. <strong>{show(southampton.year.householdExtensionShare)}</strong> were decided under an extension of time agreed with the applicant, which gives the council longer than 8 weeks.</li>
    </ul>
    <p>Householder applications cover work to a house and its garden: extensions, dormers, porches, garages, outbuildings and some fences and walls. They do not include new homes, flats or changes of use.</p>

    <h2>Householder approval rates by council</h2>
    <div className="table-scroll"><table className="data-table guide-table">
      <thead><tr><th scope="col">Council</th><th scope="col">Decisions</th><th scope="col">Approved</th><th scope="col">Refused</th><th scope="col">Decided on time</th><th scope="col">Previous year approved</th></tr></thead>
      <tbody>
        {councils.map((row) => <tr key={row.name}><th scope="row">{row.label}<br /><small>{row.covers}</small></th><td>{row.year.householdDecisions}</td><td>{show(row.year.householdApproval)}</td><td>{row.year.householdRefused}</td><td>{show(row.year.householdOnTime)}</td><td>{show(row.previousYear.householdApproval)}</td></tr>)}
        <tr><th scope="row">England</th><td>{england.householdDecisions.toLocaleString("en-GB")}</td><td>{show(england.householdApproval)}</td><td>{england.householdRefused.toLocaleString("en-GB")}</td><td>{show(england.householdOnTime)}</td><td></td></tr>
      </tbody>
    </table></div>
    <p className="results-disclaimer">{period}. "Approved" is granted decisions as a share of granted plus refused. "On time" means decided within 8 weeks, or within a longer deadline the applicant agreed to. The previous year is the twelve months before that.</p>

    <h2>All applications and larger extensions</h2>
    <p>These figures include every type of application, from new homes to shopfronts, plus prior approvals for larger single-storey rear extensions. Those extensions use a quicker, cheaper route than a full application. See <Link href="/guides/planning-permission-southampton/">planning permission in Southampton</Link> for how it works.</p>
    <div className="table-scroll"><table className="data-table guide-table">
      <thead><tr><th scope="col">Council</th><th scope="col">Applications received</th><th scope="col">All decisions approved</th><th scope="col">Larger rear extension prior approvals</th><th scope="col">Of which refused</th></tr></thead>
      <tbody>
        {councils.map((row) => <tr key={row.name}><th scope="row">{row.label}</th><td>{row.year.received.toLocaleString("en-GB")}</td><td>{show(row.year.allApproval)}</td><td>{row.year.largerExtensions}</td><td>{row.year.largerExtensionsRefused}</td></tr>)}
        <tr><th scope="row">England</th><td>{england.received.toLocaleString("en-GB")}</td><td>{show(england.allApproval)}</td><td>{england.largerExtensions.toLocaleString("en-GB")}</td><td>{england.largerExtensionsRefused.toLocaleString("en-GB")}</td></tr>
      </tbody>
    </table></div>

    <h2>Southampton quarter by quarter</h2>
    <div className="table-scroll"><table className="data-table guide-table">
      <thead><tr><th scope="col">Quarter</th><th scope="col">Householder decisions</th><th scope="col">Approved</th><th scope="col">Decided on time</th><th scope="col">Needed an extension of time</th></tr></thead>
      <tbody>{[...trend].reverse().map((row) => <tr key={row.quarter}><th scope="row">{row.label}</th><td>{row.householdDecisions}</td><td>{show(row.householdApproval)}</td><td>{show(row.householdOnTime)}</td><td>{show(row.householdExtensionShare)}</td></tr>)}</tbody>
    </table></div>
    <p className="results-disclaimer">A single quarter is a small number of decisions, so one or two refusals move the percentage a lot. Compare full years where you can.</p>

    <h2>What this means for your project</h2>
    <ul>
      <li>Most householder applications in this area are approved, but a refusal still costs months. Check first whether you need permission at all with our <Link href="/planning-permission-checker/">planning permission checker</Link>.</li>
      <li>Allow more than 8 weeks. A share of applications at every council take longer by agreement, often while drawings are changed.</li>
      <li>Good drawings and a complete application are the biggest things in your control. A builder or designer who regularly submits to your council will know what it looks for. <Link href="/services/extensions/">Find extension builders</Link>.</li>
      <li>Budget for the build as well as the fee: try our <Link href="/extension-cost-calculator/">extension cost calculator</Link>.</li>
    </ul>

    <h2>Where these figures come from</h2>
    <p>All figures are from the government's {external(PLANNING_SOURCE.url, "live tables on planning application statistics")} (tables PS1 and PS2), published by the Ministry of Housing, Communities and Local Government. The latest quarter is {quarterLabel(latestQuarter)}. Councils report these returns themselves, and they can be revised later. Areas inside the New Forest National Park are decided by the National Park Authority and are not included. Contains public sector information licensed under the {external(OGL, "Open Government Licence v3.0")}.</p>
    <p>You are welcome to quote these figures. Please credit "Southampton Traders" and link to this page.</p>
  </GuideArticleLayout>;
}
