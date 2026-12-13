import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Link } from "wouter";
import GuideArticleLayout from "@/components/GuideArticleLayout";

const pagePath = "/guides/planning-permission-southampton";

const external = (href: string, label: string) => <a href={href} target="_blank" rel="noopener noreferrer">{label} <ArrowUpRight size={13} aria-hidden="true" /></a>;

/**
 * Sources checked 9 December 2026:
 * - Planning Portal FAQ 46: most applications decided within 8 weeks, 13 for large or complex ones.
 * - GOV.UK "Planning fees: national increases from 8 December 2026": householder £575, larger rear extension prior approval £310.
 * - Southampton City Council "Permitted development ... prior approval": larger rear extension limits, not retrospective.
 * - Rushmoor Borough Council larger home extensions page: 42 days from a valid application, 21 days for neighbour comments.
 * - Southampton City Council "Planning and HMOs": Article 4 direction made March 2012 (C3 to C4).
 * - GOV.UK "Appeal a householder planning decision": 12 weeks from the decision letter.
 * - GOV.UK "Building regulations approval: how to apply": full plans within 5 weeks, or 2 months with consent; building notice 2 days.
 */
export default function PlanningPermissionSouthamptonGuide() {
  return <GuideArticleLayout findBuilders="extensions" path={pagePath} headline="Planning permission in Southampton: timelines, fees and the city council" section="Local guides" publishedDate="2026-12-09">
    <section aria-labelledby="who">
      <h2 id="who">Who decides</h2>
      <p>For homes in the city (postcodes SO14 to SO19), <strong>Southampton City Council</strong> is the planning authority and also runs a building control service. Hampshire County Council does not decide householder planning applications. If your address is near the city boundary, for example in Chandler's Ford, Totton or West End, check which council covers it on GOV.UK first: those areas are handled by Eastleigh Borough Council or New Forest District Council.</p>
      <p>{external("https://www.gov.uk/find-local-council", "Find your local council on GOV.UK")}</p>
    </section>

    <section aria-labelledby="timeline">
      <h2 id="timeline">How long each route takes</h2>
      <p>The clock starts when the council has a <strong>valid</strong> application: the right forms, drawings and fee. Missing information is the most common cause of delay, so check the council's validation checklist before you submit.</p>
      <div className="table-scroll">
        <table className="data-table guide-table">
          <thead><tr><th>Route</th><th>Typical use</th><th>Target time</th><th>Fee (from 8 December 2026)</th></tr></thead>
          <tbody>
            <tr><td>Householder planning application</td><td>Extensions, dormers and other changes beyond permitted development</td><td>8 weeks</td><td>£575</td></tr>
            <tr><td>Prior approval for a larger rear extension</td><td>Single-storey rear extensions of 3 to 6 m (other houses) or 4 to 8 m (detached)</td><td>42 days</td><td>£310</td></tr>
            <tr><td>Lawful Development Certificate (proposed)</td><td>Formal confirmation that a project is permitted development</td><td>Usually 8 weeks</td><td>Half the planning fee for the same work</td></tr>
            <tr><td>Appeal against a refusal</td><td>Householder decisions</td><td>Lodge within 12 weeks of the decision</td><td>No fee to appeal</td></tr>
          </tbody>
        </table>
      </div>
      <p>The Planning Portal says most applications are decided within eight weeks, rising to 13 weeks for unusually large or complex ones. The council can ask you to agree a longer period. Our <Link href="/guides/southampton-planning-tracker/">Southampton planning tracker</Link> shows how often each local council approves householder applications and how many it decides on time. Fees are set nationally and are due to rise by 3.5% on 1 April 2027, so check the current fee on the Planning Portal before you apply.</p>
      <p>{external("https://www.planningportal.co.uk/faqs/faq/46/how_long_does_it_take_to_get_a_decision_on_an_application", "Planning Portal: how long a decision takes")} · {external("https://www.gov.uk/appeal-householder-planning-decision", "GOV.UK: appeal a householder planning decision")}</p>
    </section>

    <section aria-labelledby="larger">
      <h2 id="larger">Larger single-storey rear extensions</h2>
      <p>Southampton City Council accepts prior approval applications for single-storey rear extensions between <strong>4 and 8 metres</strong> deep on a detached house, or <strong>3 and 6 metres</strong> on other houses, up to 4 metres high, measured from the original rear wall. The council says the scheme does not apply to flats, maisonettes, listed buildings or homes in a conservation area, and that it <strong>cannot be used retrospectively</strong>: if work has already started, you need a full planning application.</p>
      <p>Neighbours are told about the proposal and can comment. Councils allow 21 days for those comments and aim to decide within 42 days of a valid application. Do not start building until you have the council's written answer.</p>
      <p>{external("https://southampton.gov.uk/planning/planning-permission/pemitted-dev-changes-prior-aproval", "Southampton City Council: prior approval")}</p>
    </section>

    <section aria-labelledby="local">
      <h2 id="local">Southampton rules worth checking early</h2>
      <ul>
        <li><strong>Conservation areas:</strong> Southampton has 20, including the Old Town, Carlton Crescent, The Avenue and Old Woolston. Side extensions and roof enlargements are not permitted development in them, so a householder application is usually needed.</li>
        <li><strong>Houses in multiple occupation:</strong> an Article 4 direction made in March 2012 removed permitted development rights to change a family home (C3) into a small HMO (C4). Adding a loft room for your own household is unaffected, but converting to let rooms needs planning permission.</li>
        <li><strong>Earlier extensions:</strong> permitted development limits count from the original house, so a previous owner's extension may have used up the allowance.</li>
      </ul>
      <p>{external("https://southampton.gov.uk/planning/planning-policy/supplementary-planning/planning-hmo", "Southampton City Council: planning and HMOs")}</p>
    </section>

    <section aria-labelledby="advice">
      <h2 id="advice">Getting advice before you apply</h2>
      <p>Southampton City Council runs a paid pre-application advice service, including a householder option for people altering or extending their homes and for permitted development questions. Fees are listed on the council's website. Pre-application advice is optional, but it can save a refused application on a tricky site.</p>
      <p>{external("https://www.southampton.gov.uk/planning/planning-permission/pre-app-advice", "Southampton City Council: pre-application advice")}</p>
    </section>

    <section aria-labelledby="regs">
      <h2 id="regs">Building regulations run alongside</h2>
      <p>Planning permission and building regulations approval are separate. Most extensions and loft conversions need building regulations approval even when planning permission is not needed. With a <strong>full plans</strong> application, GOV.UK says to expect a decision within 5 weeks, or 2 months if you agree. With a <strong>building notice</strong>, work can start 2 days after the notice is submitted, but there is no formal approval of plans, so it suits smaller projects. Approval can come from the council or a registered building control approver.</p>
      <p>{external("https://www.gov.uk/building-regulations-approval/how-to-apply", "GOV.UK: building regulations approval")}</p>
    </section>

    <section aria-labelledby="plan">
      <h2 id="plan">A realistic order of work</h2>
      <ol>
        <li>Check the rules with the free <Link href="/planning-permission-checker/">planning permission checker</Link>, then confirm with the council or a designer.</li>
        <li>Get drawings, and a structural engineer if walls or the roof are changing.</li>
        <li>Apply for planning permission, prior approval or a Lawful Development Certificate as needed, and allow 6 to 8 weeks after validation.</li>
        <li>Serve any <Link href="/guides/party-wall-agreements/">party wall notices</Link> at least one or two months before that work starts.</li>
        <li>Send the same <Link href="/project-brief/">project brief</Link> to at least three builders and compare written quotes.</li>
      </ol>
      <p>This guide covers England and is general information, not planning or legal advice. The council's decision is the one that counts.</p>
    </section>

    <div className="content-page-cta">
      <Link className="button" href="/guides/extension-costs-hampshire/">Extension costs in Hampshire <ArrowRight size={16} aria-hidden="true" /></Link>
      <Link className="button button-outline" href="/services/extensions/southampton/">House extension builders in Southampton <ArrowRight size={16} aria-hidden="true" /></Link>
    </div>
  </GuideArticleLayout>;
}
