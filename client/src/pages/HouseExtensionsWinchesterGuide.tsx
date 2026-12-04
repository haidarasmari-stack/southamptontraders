import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Link } from "wouter";
import GuideArticleLayout from "@/components/GuideArticleLayout";

const pagePath = "/guides/house-extensions-winchester";

const external = (href: string, label: string) => <a href={href} target="_blank" rel="noopener noreferrer">{label} <ArrowUpRight size={13} aria-hidden="true" /></a>;

export default function HouseExtensionsWinchesterGuide() {
  return <GuideArticleLayout path={pagePath} headline="House extensions in Winchester: conservation areas, the South Downs and planning" section="Local guides" publishedDate="2026-12-04">
    <section aria-labelledby="why-different">
      <h2 id="why-different">Why Winchester needs extra checks</h2>
      <p>Extending a home in and around Winchester often involves more planning questions than in a typical suburb. The city has a large historic centre with many listed buildings and conservation areas, and a big share of the wider district lies in the <strong>South Downs National Park</strong>. Both reduce what you can build without a planning application, so it pays to check your address before paying for detailed drawings.</p>
    </section>

    <section aria-labelledby="who-decides">
      <h2 id="who-decides">Who decides your application</h2>
      <ul>
        <li><strong>Most of the city and district:</strong> Winchester City Council is the planning authority.</li>
        <li><strong>Inside the South Downs National Park:</strong> the South Downs National Park Authority is the planning authority. It covers about 40% of the Winchester district, and Winchester City Council handles most of those applications on its behalf. You can check whether your home is inside the park on the National Park Authority's website.</li>
      </ul>
      <p>{external("https://www.winchester.gov.uk/planning/south-downs-national-park", "Winchester City Council: South Downs National Park planning")}</p>
    </section>

    <section aria-labelledby="pd">
      <h2 id="pd">What you may build without planning permission</h2>
      <p>Outside designated areas, houses have <strong>permitted development</strong> rights for some extensions. The headline national limits for a single-storey rear extension are 3 metres deep for a semi-detached or terraced house and 4 metres for a detached house, with a maximum height of 4 metres. Larger single-storey rear extensions can sometimes go through the council's prior approval process instead. Side extensions, two-storey extensions and roof extensions each have their own conditions.</p>
      <p>Conservation areas and National Parks are "Article 2(3) land", where these rights are cut back. For example, side extensions and loft conversions that enlarge the roof are not permitted development there, and rear extensions of more than one storey need permission. Listed buildings need listed building consent for work that affects their character, inside or out, whether or not planning permission is needed.</p>
      <p>{external("https://www.planningportal.co.uk/permission/common-projects/extensions", "Extension rules on the Planning Portal")}</p>
    </section>

    <section aria-labelledby="application">
      <h2 id="application">If you need a planning application</h2>
      <p>Most extensions to a single house go in as a householder application. A typical householder application costs £548 at the time of writing; check the current fee before applying. In a conservation area or near a listed building, expect the design, materials and the effect on the street to be looked at closely. Many homeowners use an architect or planning consultant to prepare drawings, and some councils offer pre-application advice for a fee.</p>
    </section>

    <section aria-labelledby="regs">
      <h2 id="regs">Building regulations and neighbours</h2>
      <p>Extensions need building regulations approval for structure, foundations, insulation, drainage and fire safety, from the council or a registered building control approver. If you dig foundations near a neighbour's building or build on a shared wall, the Party Wall Act may apply; see our <Link href="/guides/party-wall-agreements/">party wall guide</Link>. Our <Link href="/guides/home-extension-planning/">extension planning guide</Link> covers the steps from brief to quotes.</p>
    </section>

    <section aria-labelledby="find">
      <h2 id="find">Find house extension builders in Winchester</h2>
      <p>Southampton Traders lists businesses in the Winchester area (SO21 to SO23) that include extensions among their services. Listings come from public company and trade sources; we do not endorse or rate them. Ask builders whether they have worked in conservation areas or on listed buildings if that applies to your home.</p>
      <p className="inline-link-list">
        <Link href="/services/extensions/winchester/">House extension builders in Winchester <ArrowRight size={14} aria-hidden="true" /></Link>
        <Link href="/services/loft-conversions/winchester/">Loft conversions in Winchester <ArrowRight size={14} aria-hidden="true" /></Link>
        <Link href="/locations/winchester/">All builders in Winchester <ArrowRight size={14} aria-hidden="true" /></Link>
      </p>
      <p>This guide covers England and is general information, not planning or legal advice. The planning authority's decision is the one that counts.</p>
    </section>
  </GuideArticleLayout>;
}
