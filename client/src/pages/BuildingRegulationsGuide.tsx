import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Link } from "wouter";
import GuideArticleLayout from "@/components/GuideArticleLayout";
import { FaqSection } from "@/components/HomeownerGuidance";
import { getLocation } from "@/data/catalog";
import { buildingControlBodies, BUY_WITH_CONFIDENCE, CITIZENS_ADVICE_CONSUMER } from "@/data/localContacts";
import type { Faq } from "@/data/serviceGuidance";
import { SITE_ORIGIN } from "@/lib/seo";

const pagePath = "/guides/building-regulations-southampton";

const external = (href: string, label: string) => <a href={href} target="_blank" rel="noopener noreferrer">{label} <ArrowUpRight size={13} aria-hidden="true" /></a>;

/**
 * Sources checked 14 December 2026 (see also data/localContacts.ts):
 * - GOV.UK "Building regulations approval: how to apply": full plans decision within 5 weeks, or 2 months with
 *   consent; building notice only for smaller projects, work can start 2 days after; regularisation only from a
 *   local authority, for work after 11 November 1985; completion certificate usually within 8 weeks of completion.
 * - GOV.UK "Use a competent person scheme": certificate within 8 weeks of completion; installer notifies the council.
 * - Test Valley Borough Council competent persons page: NICEIC/NAPIT/ELECSA electrical, FENSA/Certass windows,
 *   Gas Safe gas and heating, OFTEC oil, HETAS solid fuel, CIGA cavity wall insulation.
 * - New Forest District Council "Submit an application": full plans, building notice, regularisation and reversion.
 */
export const buildingRegsFaqs: Faq[] = [
  { question: "Do I need building regulations approval if I don't need planning permission?", answer: "Usually yes. Planning permission and building regulations are separate. Most extensions, loft conversions, garage conversions and structural alterations need building regulations approval even when they are permitted development." },
  { question: "Who do I apply to for building regulations in Southampton?", answer: "Southampton and Eastleigh Building Control, run by Southampton City Council in partnership with Eastleigh Borough Council, or a registered building control approver. Your builder or designer can make the application for you." },
  { question: "How long does building regulations approval take?", answer: "With a full plans application, GOV.UK says to expect a decision within 5 weeks, or 2 months if you agree. With a building notice, work can start 2 days after the notice is submitted, but the plans are not formally approved." },
  { question: "Does a new boiler or rewire need building regulations?", answer: "Yes, both are notifiable. A Gas Safe registered engineer or an electrician registered with a scheme such as NICEIC or NAPIT can self-certify the work, and you should receive a certificate within 8 weeks of completion." },
  { question: "What happens if work was done without building regulations approval?", answer: "You can apply to the council for a regularisation certificate for work carried out after 11 November 1985. The council may ask for parts of the work to be opened up for inspection. Missing certificates often come up when you sell the house." },
];

const areaRows = ["southampton", "eastleigh", "hedge-end", "fareham", "winchester", "romsey", "totton", "new-forest"];

export default function BuildingRegulationsGuide() {
  return <GuideArticleLayout findBuilders="extensions"
    path={pagePath}
    headline="Building regulations in Southampton and Hampshire: who signs off your work"
    section="Planning and approvals"
    publishedDate="2026-12-14"
    after={<FaqSection faqs={buildingRegsFaqs} title="Building regulations: common questions" pageUrl={`${SITE_ORIGIN}${pagePath}/`} />}>
    <section aria-labelledby="short">
      <h2 id="short">The short answer</h2>
      <p>Building regulations set minimum standards for structure, fire safety, insulation, drainage, ventilation and electrical and gas safety. Most extensions, loft conversions, garage conversions, structural alterations, new boilers, rewiring and replacement windows must meet them, <strong>whether or not you need planning permission</strong>. The work is signed off in one of two ways:</p>
      <ul>
        <li><strong>A building control body checks it.</strong> You, your builder or your designer apply to the council's building control team or a registered building control approver, who inspect the work and issue a completion certificate.</li>
        <li><strong>A registered installer self-certifies it.</strong> For boilers, electrics, windows and similar jobs, a tradesperson registered with a government-approved competent person scheme certifies the work and tells the council for you.</li>
      </ul>
      <p>Either way, keep the completion certificate or compliance certificate with your house deeds. A buyer's solicitor will ask for it when you sell.</p>
    </section>

    <section aria-labelledby="who">
      <h2 id="who">Who handles building control in each area</h2>
      <p>The council building control service depends on where the property is, not where the builder is based. You can also use a registered building control approver (a private firm) anywhere in England.</p>
      <div className="table-scroll">
        <table className="data-table guide-table">
          <thead><tr><th>Area</th><th>Postcodes</th><th>Council building control</th></tr></thead>
          <tbody>
            {areaRows.map((slug) => {
              const place = getLocation(slug);
              const body = buildingControlBodies[slug];
              if (!place || !body) return null;
              return <tr key={slug}><td><Link href={`/locations/${slug}/`}>{place.name}</Link></td><td>{place.postcodeCoverage}</td><td>{external(body.href, body.name)}: {body.detail}.</td></tr>;
            })}
          </tbody>
        </table>
      </div>
      <p>Hedge End, West End and Botley are in Eastleigh borough. Wickham and part of Whiteley are in Winchester's district even though they have Fareham postcodes. Homes inside the New Forest National Park, such as in Ashurst, Lyndhurst and Brockenhurst, have planning decided by the National Park Authority but still use the district council or an approver for building regulations.</p>
    </section>

    <section aria-labelledby="routes">
      <h2 id="routes">The three ways to apply</h2>
      <div className="table-scroll">
        <table className="data-table guide-table">
          <thead><tr><th>Route</th><th>Best for</th><th>Timing</th></tr></thead>
          <tbody>
            <tr><td><strong>Full plans</strong></td><td>Extensions, loft conversions and anything structural. The plans are checked and approved before work starts, so problems are caught on paper.</td><td>Decision within 5 weeks, or 2 months if you agree</td></tr>
            <tr><td><strong>Building notice</strong></td><td>Smaller, simpler projects where the design is straightforward. GOV.UK says it is only for smaller projects. There is no formal approval of plans, so problems are found on site.</td><td>Work can start 2 days after the notice</td></tr>
            <tr><td><strong>Regularisation</strong></td><td>Work already done without approval. Only councils can do this, for work carried out after 11 November 1985.</td><td>Depends on inspection; work may need opening up</td></tr>
          </tbody>
        </table>
      </div>
      <p>Building control then inspects at key stages, such as foundations, drainage, structural steel and completion. GOV.UK says you will usually get a completion certificate within 8 weeks of the work finishing, as long as it complies. Ask your builder who books each inspection before work starts.</p>
      <p>{external("https://www.gov.uk/building-regulations-approval/how-to-apply", "GOV.UK: how to apply for building regulations approval")}</p>
    </section>

    <section aria-labelledby="self-certify">
      <h2 id="self-certify">Work a registered tradesperson can self-certify</h2>
      <p>If you hire someone registered with a competent person scheme, you do not need to apply to building control for that part of the job. Check the registration on the scheme's own website before work starts, not just a logo on a van.</p>
      <div className="table-scroll">
        <table className="data-table guide-table">
          <thead><tr><th>Work</th><th>Schemes to look for</th><th>Find a local firm</th></tr></thead>
          <tbody>
            <tr><td>Gas boilers, hot water and heating</td><td>Gas Safe Register</td><td><Link href="/heating-engineers/">Heating engineers</Link> · <Link href="/plumbers/">Plumbers</Link></td></tr>
            <tr><td>Oil boilers</td><td>OFTEC</td><td><Link href="/heating-engineers/">Heating engineers</Link></td></tr>
            <tr><td>Wood burners and solid fuel stoves</td><td>HETAS</td><td><Link href="/chimney-sweeps/">Chimney sweeps and stove fitters</Link></td></tr>
            <tr><td>New circuits, consumer units and rewiring</td><td>NICEIC, NAPIT, ELECSA</td><td><Link href="/electricians/">Electricians</Link></td></tr>
            <tr><td>Replacement windows and external doors</td><td>FENSA, Certass</td><td><Link href="/window-and-door-fitters/">Window and door fitters</Link> · <Link href="/glaziers/">Glaziers</Link></td></tr>
            <tr><td>Cavity wall insulation</td><td>CIGA</td><td><Link href="/damp-proofing-specialists/">Damp and insulation specialists</Link></td></tr>
          </tbody>
        </table>
      </div>
      <p>GOV.UK says you should receive the certificate within 8 weeks of the work being completed. If it does not arrive, contact the scheme the installer is registered with.</p>
      <p>{external("https://www.gov.uk/building-regulations-approval/use-a-competent-person-scheme", "GOV.UK: competent person schemes")} · {external("https://www.testvalley.gov.uk/buildingcontrol/building-regulations-self-certification-schemes", "Test Valley Borough Council: self-certification schemes")}</p>
    </section>

    <section aria-labelledby="hiring">
      <h2 id="hiring">What to agree with your builder</h2>
      <ol>
        <li><strong>Who applies.</strong> Agree in writing whether the builder, your designer or you will make the building regulations application, and who pays the fee.</li>
        <li><strong>Which body.</strong> Ask whether they plan to use the council or a registered approver, and get the name.</li>
        <li><strong>Inspections.</strong> Ask who books each inspection and when. Work covered up before an inspection may have to be exposed again.</li>
        <li><strong>Certificates.</strong> Make the final payment conditional on receiving the completion certificate and any self-certification certificates for gas, electrics or windows.</li>
        <li><strong>Structural design.</strong> For steels, removed walls and loft floors, ask who is providing the structural engineer's calculations that building control will need.</li>
      </ol>
      <p>Before you hire, check the business itself: see our <Link href="/guides/checking-a-builder/">guide to checking a builder or tradesperson</Link>. Trading Standards runs an approved trader scheme, {external(BUY_WITH_CONFIDENCE, "Buy With Confidence")}, whose members have passed checks including a basic criminal record check. If something goes wrong, call the Citizens Advice consumer helpline on {CITIZENS_ADVICE_CONSUMER.phone}; advisers can pass your report to Trading Standards.</p>
    </section>

    <section aria-labelledby="planning">
      <h2 id="planning">Planning permission is a separate question</h2>
      <p>Building regulations approval does not mean you have planning permission, and planning permission does not cover building regulations. Check both. Our <Link href="/guides/planning-permission/">planning permission guide</Link> and <Link href="/guides/planning-permission-southampton/">Southampton planning timelines and fees</Link> cover the planning side, and the <Link href="/guides/building-project-timeline/">building project timeline</Link> shows how the approvals fit together.</p>
      <p>This guide covers England and is general information, not legal or technical advice. The building control body's decision is the one that counts.</p>
    </section>

    <div className="content-page-cta">
      <Link className="button" href="/guides/building-project-timeline/">How long does building work take? <ArrowRight size={16} aria-hidden="true" /></Link>
      <Link className="button button-outline" href="/locations/southampton/">Builders in Southampton <ArrowRight size={16} aria-hidden="true" /></Link>
    </div>
  </GuideArticleLayout>;
}
