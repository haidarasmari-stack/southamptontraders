import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Link } from "wouter";
import GuideArticleLayout from "@/components/GuideArticleLayout";

const pagePath = "/guides/loft-conversions-southampton";

const external = (href: string, label: string) => <a href={href} target="_blank" rel="noopener noreferrer">{label} <ArrowUpRight size={13} aria-hidden="true" /></a>;

export default function LoftConversionsSouthamptonGuide() {
  return <GuideArticleLayout path={pagePath} headline="Loft conversions in Southampton: planning, approvals and finding a builder" section="Local guides" publishedDate="2026-12-04">
    <section aria-labelledby="why-lofts">
      <h2 id="why-lofts">Why lofts suit many Southampton homes</h2>
      <p>Much of Southampton's housing is terraced and semi-detached, from the Victorian and Edwardian streets of Shirley, Freemantle and Portswood to inter-war semis further out. Where the garden is small, a loft conversion can add a bedroom or study without losing outdoor space. Whether it works depends on the roof: the tallest point of the loft, the roof shape and how the roof is framed all decide which kind of conversion is realistic.</p>
      <ul>
        <li><strong>Rooflight conversion:</strong> the roof shape stays the same and windows are set into the slope. Usually the simplest option where there is already enough head height.</li>
        <li><strong>Rear dormer:</strong> a box-shaped extension on the back slope that adds head height and floor area. Very common on terraces.</li>
        <li><strong>Hip-to-gable:</strong> the sloping side of a hipped roof is built up into a vertical gable wall, often combined with a rear dormer on semis and end-of-terrace houses.</li>
        <li><strong>Mansard:</strong> the back slope is rebuilt almost vertically. This nearly always needs planning permission.</li>
      </ul>
      <p>Our <Link href="/guides/loft-conversion/">general loft conversion guide</Link> explains these types in more detail.</p>
    </section>

    <section aria-labelledby="planning">
      <h2 id="planning">Do you need planning permission in Southampton?</h2>
      <p>Many loft conversions on houses can go ahead under <strong>permitted development</strong>, without a planning application. The national rules (as published on the Planning Portal in December 2026) include:</p>
      <ul>
        <li>The extra roof space, including any earlier roof extensions, must not exceed <strong>40 cubic metres for a terraced house</strong> or <strong>50 cubic metres for a semi-detached or detached house</strong>.</li>
        <li>Nothing can be higher than the existing roof, and a dormer cannot sit on the roof slope facing the road at the front.</li>
        <li>Materials must look similar to the existing house, and there can be no balconies or raised platforms.</li>
        <li>Side-facing windows must be obscure-glazed and, if they open, the opening part must be at least 1.7 metres above the floor.</li>
        <li>Dormers should be set back at least 20 centimetres from the original eaves, as far as practicable.</li>
      </ul>
      <p>These rights do not apply to flats or maisonettes, or to houses in a <strong>conservation area</strong>. Southampton has a number of conservation areas, so check whether your street is in one before relying on permitted development. If your project goes beyond the limits, you will need a householder planning application to Southampton City Council. A typical householder application costs £575 from 8 December 2026; check the current fee before you apply.</p>
      <p>If you plan to let rooms to unrelated sharers, note that Southampton City Council made an Article 4 direction in 2012 that removed permitted development rights to change a family home into a small house in multiple occupation (HMO). That change of use needs planning permission, whether or not the loft conversion itself does. Our <Link href="/guides/hmo-rules-southampton/">HMO rules guide</Link> covers the 10% rule and licensing.</p>
      <p>{external("https://www.planningportal.co.uk/permission/common-projects/loft-conversion/planning-permission", "Loft conversion rules on the Planning Portal")} · {external("https://www.southampton.gov.uk/planning/planning-policy/supplementary-planning/planning-hmo", "Southampton City Council: planning and HMOs")}</p>
    </section>

    <section aria-labelledby="certainty">
      <h2 id="certainty">Get certainty before work starts</h2>
      <p>If you are relying on permitted development, you can apply to the council for a <strong>Lawful Development Certificate</strong>. It is optional, but it gives you a formal record that the conversion was lawful, which a buyer's solicitor may ask for when you sell.</p>
    </section>

    <section aria-labelledby="building-regs">
      <h2 id="building-regs">Building regulations always apply</h2>
      <p>Turning a loft into a habitable room needs building regulations approval even when no planning application is needed. Inspectors check the new floor structure, a safe escape route in case of fire, the staircase, insulation and ventilation. Approval can come from Southampton City Council's building control service or a registered building control approver. Ask each builder who will arrange this and who books the inspections, and keep the completion certificate with your house documents.</p>
      <p>If the dormer or new beams are built on or into a wall you share with a neighbour, you may need to serve a party wall notice. See our <Link href="/guides/party-wall-agreements/">party wall guide</Link>.</p>
    </section>

    <section aria-labelledby="quotes">
      <h2 id="quotes">Comparing loft conversion quotes</h2>
      <p>Prices vary a lot with the roof type, the size of the dormer, the staircase position and the finish, so ask at least three builders to quote from the same brief. Check whether each quote includes drawings, structural calculations, building control fees, scaffolding, the staircase, electrics, heating, plastering and decoration. Our <Link href="/guides/checking-a-builder/">builder checks</Link> explain how to confirm a company's details before you sign.</p>
    </section>

    <section aria-labelledby="find">
      <h2 id="find">Find loft conversion builders in Southampton</h2>
      <p>Southampton Traders lists businesses that include loft conversions among their services. Listings come from public company and trade sources; we do not endorse or rate them, so confirm details directly with each company.</p>
      <p className="inline-link-list">
        <Link href="/services/loft-conversions/southampton/">Loft conversions in Southampton <ArrowRight size={14} aria-hidden="true" /></Link>
        <Link href="/services/loft-conversions/eastleigh/">Loft conversions in Eastleigh <ArrowRight size={14} aria-hidden="true" /></Link>
        <Link href="/locations/southampton/">All builders in Southampton <ArrowRight size={14} aria-hidden="true" /></Link>
      </p>
      <p>This guide covers England and is general information, not planning or legal advice. The council's decision is the one that counts.</p>
    </section>
  </GuideArticleLayout>;
}
