import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Link } from "wouter";
import GuideArticleLayout from "@/components/GuideArticleLayout";
import { FaqSection } from "@/components/HomeownerGuidance";
import type { Faq } from "@/data/serviceGuidance";
import { SITE_ORIGIN } from "@/lib/seo";

const pagePath = "/guides/hmo-rules-southampton";

const external = (href: string, label: string) => <a href={href} target="_blank" rel="noopener noreferrer">{label} <ArrowUpRight size={13} aria-hidden="true" /></a>;

/**
 * Sources checked 17 December 2026:
 * - Southampton City Council "Planning and HMOs" page and HMO SPD (adopted 4 May 2016): Article 4 direction
 *   in force across the whole city from 23 March 2012 (C3 to C4); large HMOs for 7+ need permission; single
 *   10% threshold within 40 m of the main door (or the 10 nearest homes); sandwiching rule and its two
 *   exceptions; exceptional circumstances only where 80%+ of the 40 m area is already HMOs and the house has
 *   been marketed for at least six months; maximum parking by bedroom count; bins out of sight of the road.
 * - Statutory notice (Public Notice Portal) for the Southampton additional HMO licensing designation:
 *   approved 17 June 2025, in force 1 October 2025 to 30 September 2030, wards Banister & Polygon, Bargate,
 *   Bassett, Bevois, Freemantle, Millbrook, Portswood, Shirley and Swaythling.
 * - Southampton City Council HMO licence criteria page: mandatory licensing for 5+ people in 2+ households
 *   since 1 October 2018; licences normally run five years; operating a licensable HMO without one is a
 *   criminal offence. Fee page lists a £60 pre-application advisory visit (fees deliberately not quoted
 *   otherwise, because the table may change).
 * - The Licensing of HMOs (Mandatory Conditions of Licences) (England) Regulations 2018: minimum bedroom
 *   sizes 6.51 m² (one person over 10), 10.22 m² (two people over 10), 4.64 m² (child under 10).
 * - GOV.UK guidance: gas safety check every 12 months; electrical installation check (EICR) at least every
 *   five years for privately rented homes.
 */
export const hmoFaqs: Faq[] = [
  { question: "Do I need planning permission for an HMO in Southampton?", answer: "Yes. Southampton City Council's Article 4 direction has covered the whole city since 23 March 2012, so changing a family home (class C3) into a small HMO for 3 to 6 unrelated people (class C4) needs planning permission. A large HMO for 7 or more people always needs permission anywhere in England." },
  { question: "What is the 10% HMO rule in Southampton?", answer: "The council's 2016 HMO planning document says permission will normally be refused if more than 10% of the homes within 40 metres of the property's main door would be HMOs. If fewer than 10 homes fall within that circle, the 10 nearest homes are counted instead." },
  { question: "What is the HMO sandwiching rule?", answer: "The council will refuse an HMO that would leave a family home with an HMO on both sides. It does not apply where a road runs between the properties, or where they back onto each other from different streets." },
  { question: "Which Southampton wards need an additional HMO licence?", answer: "An additional licensing scheme runs from 1 October 2025 to 30 September 2030 in Banister & Polygon, Bargate, Bassett, Bevois, Freemantle, Millbrook, Portswood, Shirley and Swaythling. It covers smaller HMOs that fall below the mandatory licensing size. Check the property's ward with the council before letting." },
  { question: "Do I need both planning permission and an HMO licence?", answer: "Often, yes. Planning permission decides whether the house may be used as an HMO at all. A licence, from the council's HMO licensing team, covers how it is run: room sizes, fire safety, kitchens, bathrooms and management. Having one does not give you the other." },
  { question: "How big must an HMO bedroom be?", answer: "On a licensed HMO, national rules set minimum bedroom sizes of 6.51 square metres for one person over 10, 10.22 square metres for two people over 10, and 4.64 square metres for a child under 10. Areas under 1.5 metres of ceiling height do not count. The council's own standards also cover kitchens and bathrooms." },
];

export default function HmoRulesSouthamptonGuide() {
  return <GuideArticleLayout findBuilders="loft-conversions"
    path={pagePath}
    headline="HMO rules in Southampton: Article 4, the 10% rule and licensing (2026)"
    section="Local guides"
    publishedDate="2026-12-17"
    after={<FaqSection faqs={hmoFaqs} title="HMOs in Southampton: common questions" pageUrl={`${SITE_ORIGIN}${pagePath}/`} />}>
    <section aria-labelledby="summary">
      <h2 id="summary">The short answer</h2>
      <p>Turning a house in Southampton into a shared house for 3 or more unrelated people involves two separate council checks. <strong>Planning permission</strong> decides whether the house may become a house in multiple occupation (HMO) at all, and in Southampton that is needed for every HMO because of a citywide Article 4 direction. An <strong>HMO licence</strong> covers how the house is run and is needed for larger HMOs everywhere in the city, and for smaller ones in nine wards. This guide explains both, with links to the council's own pages, so you can check before you buy, convert or book a builder.</p>
      <div className="table-scroll">
        <table className="data-table guide-table">
          <thead><tr><th>What you plan</th><th>Planning permission?</th><th>Licence?</th></tr></thead>
          <tbody>
            <tr><td>Family home (C3) to small HMO for 3 to 6 people (C4)</td><td>Yes, anywhere in Southampton (Article 4, since 23 March 2012)</td><td>Yes if 5 or more people; also for 3 or 4 people in the nine additional licensing wards</td></tr>
            <tr><td>Large HMO for 7 or more people</td><td>Yes, anywhere</td><td>Yes (mandatory licence)</td></tr>
            <tr><td>Adding bedrooms to an existing lawful HMO</td><td>Often, if it takes a C4 HMO to 7 or more people, or the building work itself needs it</td><td>Ask the HMO team to vary the licence before more people move in</td></tr>
            <tr><td>Loft conversion or extension for your own family</td><td>Not for the HMO rules (normal householder rules apply)</td><td>No</td></tr>
          </tbody>
        </table>
      </div>
    </section>

    <section aria-labelledby="article4">
      <h2 id="article4">Planning: the Article 4 direction</h2>
      <p>Elsewhere in England, a house can usually become a small HMO without a planning application. Southampton City Council removed that right across the whole city with an Article 4 direction that came into force on 23 March 2012. Since then, changing a family home (use class C3) into a small HMO for 3 to 6 unrelated people (class C4) needs planning permission. A large HMO for 7 or more people is a separate use (sui generis) and needs permission anywhere.</p>
      <p>The council judges applications against its Houses in Multiple Occupation Supplementary Planning Document, adopted on 4 May 2016. It applies the same rules across the whole city.</p>
      <p>{external("https://southampton.gov.uk/planning/planning-policy/supplementary-planning/planning-hmo", "Southampton City Council: planning and HMOs")} · {external("https://www.southampton.gov.uk/media/rgkf2lms/160420-final-hmo-spd-v2_tcm63-383554.docx", "HMO supplementary planning document (2016)")}</p>
    </section>

    <section aria-labelledby="threshold">
      <h2 id="threshold">The 10% rule, the 40 metre circle and sandwiching</h2>
      <ul>
        <li><strong>10% threshold.</strong> Permission will normally be refused if more than 10% of the homes within 40 metres of the property's main front door would be HMOs. If fewer than 10 homes fall in the circle, the council counts the 10 nearest instead.</li>
        <li><strong>No sandwiching.</strong> An HMO that would leave a family home with HMOs on both sides is refused. This does not apply where a road separates the properties, or where they back onto each other from different streets.</li>
        <li><strong>Exceptional circumstances.</strong> Only where the area is already dominated by HMOs: if 80% or more of the homes in the 40 metre circle are HMOs, an applicant can argue there is no demand for family use, backed by at least six months of marketing at a reasonable price or rent, confirmed in writing by a qualified person.</li>
        <li><strong>Parking, bikes and bins.</strong> The document sets maximum car parking by number of bedrooms (for example, no more than 3 spaces for 4 to 6 bedrooms in most areas), asks for secure cycle parking before anyone moves in, and expects bins to be stored out of sight of the road.</li>
      </ul>
      <p>The council's planning register shows which nearby homes already have HMO permission or a licence. Ask a planning consultant or architect to run the 40 metre count before you commit to a purchase.</p>
    </section>

    <section aria-labelledby="licensing">
      <h2 id="licensing">Licensing: mandatory and additional</h2>
      <ul>
        <li><strong>Mandatory licence, citywide.</strong> Since 1 October 2018, any HMO with 5 or more people forming more than one household and sharing a kitchen, bathroom or toilet needs a licence.</li>
        <li><strong>Additional licence, nine wards.</strong> From 1 October 2025 to 30 September 2030, smaller HMOs also need a licence in Banister & Polygon, Bargate, Bassett, Bevois, Freemantle, Millbrook, Portswood, Shirley and Swaythling.</li>
        <li><strong>How long a licence lasts.</strong> Normally five years, or less if the council has concerns about the property or its management.</li>
        <li><strong>Without a licence.</strong> Running a licensable HMO without one is a criminal offence.</li>
      </ul>
      <p>The council's fees are on its licence fees page, and it offers a pre-application advisory visit for £60. Contact the HMO team before you finalise a layout: changing room sizes on paper is far cheaper than moving walls later.</p>
      <p>{external("https://www.southampton.gov.uk/housing/landlords/houses-multiple-occupation/licences", "Southampton City Council: HMO licence criteria")} · {external("https://southampton.gov.uk/housing/landlords/houses-multiple-occupation/licence-fees", "HMO licence fees")} · {external("https://publicnoticeportal.uk/notice/statutory/68909586ce503d1bc0cab625", "Additional licensing designation notice (2025)")}</p>
    </section>

    <section aria-labelledby="standards">
      <h2 id="standards">Standards the building work has to meet</h2>
      <ul>
        <li><strong>Bedroom sizes</strong> on a licensed HMO: at least 6.51 m² for one person over 10, 10.22 m² for two, and 4.64 m² for a child under 10. Floor under 1.5 m ceiling height does not count.</li>
        <li><strong>Fire safety:</strong> fire doors, alarms and escape routes to the standard the council asks for. Building regulations apply to the conversion work as well.</li>
        <li><strong>Gas:</strong> a Gas Safe engineer's safety check every 12 months.</li>
        <li><strong>Electrics:</strong> an electrical installation condition report (EICR) at least every five years.</li>
        <li><strong>Kitchens and bathrooms</strong> sized for the number of occupiers, under the council's approved HMO standards.</li>
      </ul>
      <p>{external("https://www.legislation.gov.uk/uksi/2018/616/contents/made", "HMO licence conditions regulations 2018")} · {external("https://www.gov.uk/government/publications/electrical-safety-standards-in-the-private-rented-sector-guidance-for-landlords-tenants-and-local-authorities", "GOV.UK: electrical safety standards for landlords")}</p>
    </section>

    <section aria-labelledby="trades">
      <h2 id="trades">Who you will need</h2>
      <p>A typical conversion uses a builder for layout changes and fire doors, an electrician for the alarm system and EICR, and a Gas Safe heating engineer for the annual safety check. Our listings link to each firm's public registrations, so you can check them yourself.</p>
      <ul>
        <li><Link href="/locations/southampton/">Builders in Southampton</Link>, with pages for <Link href="/locations/southampton/portswood/">Portswood</Link>, <Link href="/locations/southampton/shirley/">Shirley</Link> and <Link href="/locations/southampton/bassett/">Bassett</Link></li>
        <li><Link href="/electricians/">Electricians</Link> and <Link href="/heating-engineers/">heating engineers</Link></li>
        <li><Link href="/guides/building-regulations-southampton/">Building regulations in Southampton</Link> and <Link href="/guides/planning-permission-southampton/">planning permission in Southampton</Link></li>
      </ul>
      <p>This guide is general information about rules in Southampton City Council's area, not planning or legal advice. Eastleigh, Test Valley, Winchester, Fareham and the New Forest have their own policies.</p>
    </section>

    <div className="content-page-cta">
      <Link className="button" href="/locations/southampton/">Find builders in Southampton <ArrowRight size={16} aria-hidden="true" /></Link>
      <Link className="button button-outline" href="/project-brief/">Build a project brief <ArrowRight size={16} aria-hidden="true" /></Link>
    </div>
  </GuideArticleLayout>;
}
