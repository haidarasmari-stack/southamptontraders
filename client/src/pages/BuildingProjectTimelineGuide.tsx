import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Link } from "wouter";
import GuideArticleLayout from "@/components/GuideArticleLayout";
import { FaqSection } from "@/components/HomeownerGuidance";
import type { Faq } from "@/data/serviceGuidance";
import { SITE_ORIGIN } from "@/lib/seo";

const pagePath = "/guides/building-project-timeline";

const external = (href: string, label: string) => <a href={href} target="_blank" rel="noopener noreferrer">{label} <ArrowUpRight size={13} aria-hidden="true" /></a>;

/**
 * Only fixed, published waiting periods are given as numbers. Build durations vary too much
 * between projects to quote honestly, so the guide tells readers to get a written programme.
 * Sources checked 14 December 2026:
 * - Planning Portal FAQ 46: most applications decided within 8 weeks, 13 for large or complex ones.
 * - Planning Portal "When does work need to start": generally three years from the grant of permission.
 * - Southampton City Council prior approval page and Rushmoor BC: 42 days, 21 days for neighbour comments.
 * - GOV.UK party wall guidance (as in our party wall guide): 2 months' notice for party structure work,
 *   1 month for line of junction and adjacent excavation; neighbour has 14 days to respond.
 * - GOV.UK building regulations approval: full plans within 5 weeks or 2 months with consent; building notice
 *   2 days; completion certificate usually within 8 weeks of completion.
 * - GOV.UK "Appeal a householder planning decision": 12 weeks from the decision.
 */
export const timelineFaqs: Faq[] = [
  { question: "How long does it take to get planning permission for an extension?", answer: "Councils aim to decide most householder applications within 8 weeks of a valid application, and 13 weeks for unusually large or complex ones. Allow extra time before that to prepare drawings, and for the council to validate the application." },
  { question: "How soon can building work start after planning permission?", answer: "As soon as any pre-commencement conditions are discharged and building regulations are in place. Planning permission generally lasts three years from the date it is granted, so work must begin within that time unless the permission says otherwise." },
  { question: "What is the quickest legal route to start an extension?", answer: "If the extension is permitted development, you do not need to wait for a planning decision, although a Lawful Development Certificate is worth having. You still need building regulations approval, and any party wall notices must be served 1 or 2 months before that work begins." },
  { question: "How long do I have to wait for a party wall agreement?", answer: "Notice must be served at least 2 months before work to a shared wall, and 1 month before building a new boundary wall or digging nearby foundations. Your neighbour has 14 days to respond. Written consent avoids surveyors and can speed things up." },
  { question: "How long does building control take to approve plans?", answer: "With a full plans application, GOV.UK says to expect a decision within 5 weeks, or 2 months if you agree. With a building notice, work can start 2 days after submission. You should get a completion certificate within about 8 weeks of finishing." },
];

export default function BuildingProjectTimelineGuide() {
  return <GuideArticleLayout findBuilders="extensions"
    path={pagePath}
    headline="How long does building work take? A step-by-step timeline for Hampshire homeowners"
    section="Planning and approvals"
    publishedDate="2026-12-14"
    after={<FaqSection faqs={timelineFaqs} title="Project timelines: common questions" pageUrl={`${SITE_ORIGIN}${pagePath}/`} />}>
    <section aria-labelledby="summary">
      <h2 id="summary">Why projects take longer than the build</h2>
      <p>Most of the waiting on an extension or loft conversion happens before a builder arrives. Drawings, planning, building regulations, party wall notices and booking a good builder all take time, and some of those waits are fixed by law. The table below gives the published periods, so you can plan around them. Build times themselves vary with the size of the job, the weather and the builder's diary, so always ask for a written programme with your quote.</p>
    </section>

    <section aria-labelledby="fixed">
      <h2 id="fixed">The fixed waiting periods</h2>
      <div className="table-scroll">
        <table className="data-table guide-table">
          <thead><tr><th>Step</th><th>Published period</th><th>Applies when</th></tr></thead>
          <tbody>
            <tr><td>Householder planning application</td><td>8 weeks from a valid application (13 for large or complex ones)</td><td>The work is not permitted development</td></tr>
            <tr><td>Prior approval for a larger rear extension</td><td>42 days, including 21 days for neighbour comments</td><td>Single-storey rear extensions of 3 to 6 m (4 to 8 m on a detached house)</td></tr>
            <tr><td>Lawful Development Certificate</td><td>Usually 8 weeks</td><td>You want formal proof that work is permitted development</td></tr>
            <tr><td>Planning appeal deadline</td><td>Lodge within 12 weeks of a householder refusal</td><td>Permission was refused</td></tr>
            <tr><td>Party wall notice</td><td>2 months (shared wall) or 1 month (new boundary wall or nearby excavation) before that work; neighbour has 14 days to reply</td><td>Most loft conversions and extensions on terraced or semi-detached houses</td></tr>
            <tr><td>Building regulations: full plans</td><td>Decision within 5 weeks, or 2 months with your consent</td><td>Extensions, lofts and structural work</td></tr>
            <tr><td>Building regulations: building notice</td><td>Work can start 2 days after submission</td><td>Smaller projects only</td></tr>
            <tr><td>Completion certificate</td><td>Usually within 8 weeks of the work finishing</td><td>Every job that needed building regulations approval</td></tr>
            <tr><td>Planning permission lifespan</td><td>Generally 3 years from the decision to start work</td><td>Work that needed planning permission</td></tr>
          </tbody>
        </table>
      </div>
      <p>{external("https://www.planningportal.co.uk/faqs/faq/46/how_long_does_it_take_to_get_a_decision_on_an_application", "Planning Portal: decision times")} · {external("https://www.planningportal.co.uk/services/help/faq/planning/when-does-work-need-to-start-after-planning-permission-is-granted", "Planning Portal: when work must start")} · {external("https://www.gov.uk/building-regulations-approval/how-to-apply", "GOV.UK: building regulations approval")} · {external("https://www.gov.uk/party-walls-building-works", "GOV.UK: party walls")}</p>
    </section>

    <section aria-labelledby="order">
      <h2 id="order">The order that saves the most time</h2>
      <ol>
        <li><strong>Decide what you need.</strong> Write down the problem the project should solve and a budget range. Our <Link href="/extension-cost-calculator/">extension cost calculator</Link> and <Link href="/loft-conversion-cost-calculator/">loft conversion cost calculator</Link> give a starting figure.</li>
        <li><strong>Check the planning route.</strong> Use the <Link href="/planning-permission-checker/">planning permission checker</Link>, then confirm with the council. Conservation areas, listed buildings, the New Forest and South Downs National Parks and estates with removed permitted development rights all change the answer.</li>
        <li><strong>Get drawings and structural calculations.</strong> A designer or architect draws the scheme; a structural engineer is needed for steels, removed walls and loft floors. Book them early, because good designers often have waiting lists.</li>
        <li><strong>Apply for planning, prior approval or a certificate</strong> if needed, and while you wait, prepare the building regulations drawings.</li>
        <li><strong>Serve party wall notices</strong> as soon as the design is settled. Use our <Link href="/party-wall-notice-generator/">party wall notice generator</Link> to work out the earliest start date.</li>
        <li><strong>Get at least three quotes</strong> on the same drawings and specification. Our <Link href="/project-brief/">project brief tool</Link> helps you send every builder the same information. Ask each for a start date and a written programme.</li>
        <li><strong>Submit building regulations</strong> by full plans, or agree that the builder will. See our <Link href="/guides/building-regulations-southampton/">building regulations guide</Link> for who handles it in your area.</li>
        <li><strong>Build, with inspections</strong> at the stages building control asks for.</li>
        <li><strong>Collect the certificates:</strong> the completion certificate, plus gas, electrical and window certificates from registered installers. Keep them with the deeds.</li>
      </ol>
    </section>

    <section aria-labelledby="overlap">
      <h2 id="overlap">What can run at the same time</h2>
      <ul>
        <li>Building regulations drawings can be prepared while the planning application is being decided.</li>
        <li>Party wall notices can be served before planning permission is granted, as long as the design will not change.</li>
        <li>Getting quotes can start as soon as you have drawings, so you can book a builder's start date to follow the approvals.</li>
        <li>Prior approval cannot be used once work has started, and Southampton City Council says it cannot be granted retrospectively, so wait for the written answer.</li>
      </ul>
    </section>

    <section aria-labelledby="delays">
      <h2 id="delays">The most common causes of delay</h2>
      <ul>
        <li><strong>An invalid application.</strong> The planning clock only starts once the council has everything it needs. Check the council's validation checklist first.</li>
        <li><strong>Pre-commencement conditions.</strong> Some permissions require details, such as materials, to be approved before work starts. Read the decision notice as soon as it arrives.</li>
        <li><strong>A dissenting neighbour.</strong> If a neighbour dissents or does not reply within 14 days, surveyors must agree a party wall award before that work starts.</li>
        <li><strong>Changes during the build.</strong> Changing the design part-way through can mean new drawings, a new building regulations check and sometimes a new planning application.</li>
      </ul>
      <p>This guide covers England and is general information, not planning or legal advice.</p>
    </section>

    <div className="content-page-cta">
      <Link className="button" href="/guides/building-regulations-southampton/">Building regulations: who signs off your work <ArrowRight size={16} aria-hidden="true" /></Link>
      <Link className="button button-outline" href="/services/extensions/">Find extension builders <ArrowRight size={16} aria-hidden="true" /></Link>
    </div>
  </GuideArticleLayout>;
}
