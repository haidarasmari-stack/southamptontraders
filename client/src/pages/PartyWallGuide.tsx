import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Link } from "wouter";
import GuideArticleLayout from "@/components/GuideArticleLayout";
import { FaqSection } from "@/components/HomeownerGuidance";
import type { Faq } from "@/data/serviceGuidance";
import { SITE_ORIGIN } from "@/lib/seo";

const pagePath = "/guides/party-wall-agreements";

/**
 * Searchers for "party wall agreement" mostly want three answers: do I need one, how long does it take,
 * and what does it cost. The guide answers each near the top, then gives the detail.
 */
export const partyWallFaqs: Faq[] = [
  { question: "Do I need a party wall agreement for an extension?", answer: "You need to give notice under the Party Wall etc. Act 1996 if the extension involves building a new wall on or up against the boundary, or digging foundations within 3 metres of a neighbour's building and deeper than its foundations (6 metres in some cases). A single-storey extension set well away from the boundary on shallow foundations may not need notice. Your designer or engineer can tell you from the drawings." },
  { question: "Do I need a party wall agreement for a loft conversion?", answer: "Usually yes in a terraced or semi-detached house, because steel beams are normally set into the shared wall, and the chimney breast or wall may be cut or raised. That is work to a party wall, which needs at least 2 months' notice to the neighbour." },
  { question: "How much does a party wall agreement cost?", answer: "Serving the notice yourself costs nothing, and if your neighbour agrees in writing there are no surveyor fees. If they dissent, the building owner normally pays. Published UK cost guides put one agreed surveyor at roughly £900 to £1,500 per neighbour for a typical loft conversion or extension, and roughly double that where each side appoints their own surveyor. Complex work, more neighbours or a third surveyor cost more." },
  { question: "How long does a party wall agreement take?", answer: "Allow at least 2 months for work to a shared wall, and 1 month for a new boundary wall or nearby excavation, from serving notice to starting work. If your neighbour consents within 14 days it can be quicker. If surveyors are needed, an award typically takes a further few weeks, so serving notice as soon as the design is settled avoids delaying the builder." },
  { question: "Can my neighbour stop my extension under the Party Wall Act?", answer: "No. The Act sets out how notifiable work is done, not whether it is allowed. A neighbour can dissent, which means surveyors agree the method, timing and protection in an award, but they cannot use the Act to block work that has planning permission or does not need it. Either side can appeal an award to the county court within 14 days." },
  { question: "Can I serve a party wall notice myself?", answer: "Yes. There is no requirement to use a surveyor to serve notice. The GOV.UK guidance includes template notices and acknowledgement letters. Make sure the notice names every owner, describes the work clearly, includes drawings where useful and gives the planned start date." },
];

export default function PartyWallGuide() {
  return <GuideArticleLayout findBuilders="extensions"
    path={pagePath}
    headline="Party wall agreements: notices, costs and timescales"
    section="Planning and approvals"
    publishedDate="2026-11-27"
    updatedDate="2026-12-28"
    after={<FaqSection faqs={partyWallFaqs} title="Party wall agreements: common questions" pageUrl={`${SITE_ORIGIN}${pagePath}/`} />}
  >
    <section aria-labelledby="short-answer">
      <h2 id="short-answer">The short answer</h2>
      <ul>
        <li><strong>You need one</strong> if you will cut into or alter a shared wall (most loft conversions in terraces and semis), build a wall on the boundary, or dig foundations close to a neighbour's building (many extensions).</li>
        <li><strong>Notice periods</strong> are 2 months for work to a shared wall and 1 month for a new boundary wall or nearby excavation.</li>
        <li><strong>If your neighbour agrees in writing</strong>, there is nothing more to sign and no surveyor fees. For shared wall and excavation notices, if they dissent or do not reply within 14 days, surveyors make a <strong>party wall award</strong>, usually paid for by you. A new wall wholly on your own land needs notice but not consent.</li>
        <li><strong>Typical surveyor fees</strong> are roughly £900 to £1,500 per neighbour with one agreed surveyor, and about double if each side has their own.</li>
      </ul>
    </section>

    <section aria-labelledby="what-is-it">
      <h2 id="what-is-it">What the Party Wall Act is for</h2>
      <p>The Party Wall etc. Act 1996 applies in England and Wales. If you plan certain building work on or near a wall, boundary or foundations you share with a neighbour, it says you must tell them in writing before you start. It gives both sides a set way to agree the work or settle disagreements. People often call the end result a "party wall agreement", although the formal document is a <strong>party wall award</strong>, and if the neighbour simply consents there is no award at all.</p>
      <p>The Act is separate from planning permission and building regulations. Having one does not replace the others, and it does not decide where a boundary is.</p>
    </section>

    <section aria-labelledby="what-work">
      <h2 id="what-work">The three kinds of notice</h2>
      <ul>
        <li><strong>Party structure notice (2 months).</strong> For work to a shared wall or floor: cutting into it to take steel beams for a loft conversion, removing a chimney breast attached to it, raising it, underpinning it, or demolishing and rebuilding it.</li>
        <li><strong>Line of junction notice (1 month).</strong> For building a new wall on or right up against the boundary line, for example the side wall of a rear or side-return extension.</li>
        <li><strong>Notice of adjacent excavation (1 month).</strong> For digging foundations within 3 metres of a neighbour's building and deeper than its foundations, or within 6 metres if the dig would go below a 45-degree line down from the bottom of its foundations. Most extension foundations next to a neighbouring house fall into this.</li>
      </ul>
      <p>One project can need more than one notice, and a notice to each affected owner. Minor work, such as putting up shelves, fixing kitchen units, rewiring or replastering, does not normally need notice. If in doubt, ask your designer or a party wall surveyor.</p>
    </section>

    <section aria-labelledby="notice">
      <h2 id="notice">How to serve notice</h2>
      <p>The person doing the work, called the building owner, must serve written notice on each affected neighbour. That includes leaseholders with more than a year left on their lease, as well as freeholders, so a house next to flats can mean several notices. The notice should give your name and address, describe the work (drawings help), and say when it will start.</p>
      <p>A neighbour can agree to a shorter notice period in writing. A notice lapses if the work does not start within a year. Templates for the notices are in the government's guidance, or you can fill in our free <Link href="/party-wall-notice-generator/">party wall notice generator</Link>, which works out the dates and adds a reply slip.</p>
      <p><a href="https://www.gov.uk/party-walls-building-works" target="_blank" rel="noopener noreferrer">Read the GOV.UK guide to party walls <ArrowUpRight size={13} aria-hidden="true" /></a></p>
    </section>

    <section aria-labelledby="timeline">
      <h2 id="timeline">Timescale, step by step</h2>
      <ol>
        <li><strong>Talk to your neighbours</strong> and show them the drawings before anything formal arrives.</li>
        <li><strong>Serve notice</strong> once the design is settled: 1 or 2 months before work, depending on the type.</li>
        <li><strong>Neighbour replies within 14 days.</strong> Written consent ends the process. For a shared wall or excavation notice, dissent or no reply means surveyors are appointed. For a new wall wholly on your own land, you can start after the one month notice unless your neighbour objects.</li>
        <li><strong>Surveyors are appointed.</strong> If a neighbour does not appoint one within 10 days of a written request, you can appoint one on their behalf.</li>
        <li><strong>Schedule of condition.</strong> The surveyor records the neighbour's side with notes and photos, so any later damage claim can be judged fairly.</li>
        <li><strong>Award is served.</strong> It sets out the work, working hours, protection, access and who pays. Either side can appeal to the county court within 14 days.</li>
        <li><strong>Work starts</strong>, and the surveyor checks the neighbour's property again at the end.</li>
      </ol>
    </section>

    <section aria-labelledby="costs">
      <h2 id="costs">What it costs</h2>
      <p>Serving notice yourself is free. If your neighbour consents, many people still pay for a schedule of condition for peace of mind. Where surveyors are needed, the building owner normally pays both surveyors' reasonable fees. Published UK cost guides give roughly:</p>
      <ul>
        <li><strong>One agreed surveyor:</strong> about £900 to £1,200 per neighbour for a loft conversion and £1,200 to £1,500 for an extension.</li>
        <li><strong>A surveyor for each side:</strong> about double those figures.</li>
        <li><strong>Hourly rates:</strong> from about £90 to £450 an hour, depending on the surveyor and how complex the work is.</li>
      </ul>
      <p>Prices in Southampton and South Hampshire are usually in the middle of these ranges. Ask two or three surveyors for a fixed fee, and include it in your project budget alongside design and building control fees. Our <Link href="/extension-cost-calculator/">extension cost calculator</Link> covers the build itself.</p>
    </section>

    <section aria-labelledby="responses">
      <h2 id="responses">What your neighbour can do</h2>
      <p>Received a notice yourself? Write your answer with our free <Link href="/party-wall-notice-reply/">party wall notice reply letter</Link>, which also works out your deadline.</p>
      <p>Your neighbour can consent in writing, or dissent. A dispute here does not mean an argument. It simply starts the formal process: the two of you either appoint one <strong>agreed surveyor</strong> to act for both, or each appoint your own, who then select a third surveyor in case they cannot agree.</p>
      <p>For work to a shared wall, the neighbour can also serve a counter-notice within a month asking for extra work that benefits them, such as deeper foundations or chimney supports, usually at their own cost. Once an award is made, they must give access for the work if you give 14 days' notice.</p>
      <p>Talking to your neighbours before the notice arrives, and showing them the drawings, often makes the process quicker and friendlier.</p>
    </section>

    <section aria-labelledby="ignore">
      <h2 id="ignore">If notice is not given</h2>
      <p>There is no criminal penalty, but a neighbour can seek a court injunction to stop the work until the proper process is followed. A missing notice also makes it harder to defend claims for damage later. The delay and legal costs are usually far greater than serving notice properly at the start.</p>
    </section>

    <section aria-labelledby="local">
      <h2 id="local">Party walls in Southampton and Hampshire</h2>
      <p>Party wall notices are especially common in Southampton's Victorian and Edwardian terraces in Shirley, Freemantle, Portswood and Polygon, where loft conversions put steel into the shared wall and side-return extensions are built on the boundary. On 1930s and post-war semis across Bitterne, Sholing, Eastleigh, Totton and Hedge End, hip-to-gable loft conversions and two-storey side extensions usually need notice too. The Act works the same way whichever council covers your address.</p>
      <p>See the local guides for <Link href="/locations/southampton/">building work in Southampton</Link>, <Link href="/locations/winchester/">Winchester</Link> and <Link href="/locations/totton/">Totton</Link>.</p>
    </section>

    <section aria-labelledby="party-wall-questions">
      <h2 id="party-wall-questions">Questions to ask your builder or designer</h2>
      <ul>
        <li>Does any part of this job need party wall notices, and which neighbours are affected?</li>
        <li>Who will prepare and serve the notices, and has that been allowed for in the timetable?</li>
        <li>Is the quoted start date realistic given the notice periods?</li>
        <li>How will the neighbour's side of the wall and garden be protected during the work?</li>
      </ul>
      <p>Party wall notices are often needed for <Link href="/services/loft-conversions/">loft conversions</Link> in terraced and semi-detached houses and for <Link href="/services/extensions/">extensions</Link> built close to the boundary. For permission questions, read <Link href="/guides/planning-permission/">do I need planning permission?</Link></p>
    </section>

    <div className="content-page-cta">
      <Link className="button" href="/services/extensions/">Compare extension builders <ArrowRight size={16} aria-hidden="true" /></Link>
      <Link className="button button-outline" href="/guides/loft-conversion/">Read the loft conversion guide <ArrowRight size={16} aria-hidden="true" /></Link>
    </div>
  </GuideArticleLayout>;
}
