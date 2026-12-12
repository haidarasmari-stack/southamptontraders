import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Link } from "wouter";
import GuideArticleLayout from "@/components/GuideArticleLayout";
import { addOns, estimateCost, formatRange, getProjectType, type ProjectTypeId } from "@/lib/extensionCost";

const pagePath = "/guides/extension-costs-hampshire";

const external = (href: string, label: string) => <a href={href} target="_blank" rel="noopener noreferrer">{label} <ArrowUpRight size={13} aria-hidden="true" /></a>;

/** Worked examples, priced with the extension cost calculator's own 2026 rates (standard finish, design and approval fees in, VAT out). */
const examples: Array<{ projectType: ProjectTypeId; area: number; note: string }> = [
  { projectType: "single-storey", area: 15, note: "A kitchen-diner extension on a semi or terrace." },
  { projectType: "single-storey", area: 25, note: "A larger open-plan room, which may need prior approval or planning permission, depending on its depth." },
  { projectType: "side-return", area: 12, note: "Common on Victorian terraces in Shirley, Freemantle and Portswood." },
  { projectType: "double-storey", area: 40, note: "About 20 m² on each floor, such as a kitchen below and a bedroom above." },
  { projectType: "loft-dormer", area: 25, note: "A rear dormer with a bedroom, before adding a shower room." },
  { projectType: "garage", area: 15, note: "An integral or attached single garage turned into a room." },
];

const price = (projectType: ProjectTypeId, area: number, locationSlug: string) =>
  formatRange(estimateCost({ projectType, area, locationSlug, finish: "standard", kitchen: false, bathroom: false, fees: true, includeVat: false }).total);

export default function ExtensionCostsHampshireGuide() {
  return <GuideArticleLayout findBuilders="extensions" path={pagePath} headline="How much does an extension cost in Hampshire? 2026 prices" section="Costs and budgets" publishedDate="2026-12-09">
    <section aria-labelledby="short-answer">
      <h2 id="short-answer">The short answer</h2>
      <p>Using our <Link href="/extension-cost-calculator/">cost calculator's</Link> 2026 rates, a 15 m² single-storey rear extension with a standard finish works out at roughly <strong>{price("single-storey", 15, "southampton")}</strong> in Southampton and most of South Hampshire, including design and approval fees but not VAT. These are estimates for planning a budget, not quotes from any listed business. Real prices depend on the house, the ground, the design and the finish, so compare written quotes from the same brief. When you are ready, our directory lists <Link href="/services/extensions/southampton/">house extension builders in Southampton</Link> and <Link href="/locations/southampton/">all builders in Southampton</Link>, with each firm's contact details and services.</p>
    </section>

    <section aria-labelledby="examples">
      <h2 id="examples">Typical projects at 2026 rates</h2>
      <p>Standard finish means plastered, wired, heated and ready to decorate, with standard flooring and lighting. Winchester and the New Forest are shown separately because conservation-area and National Park rules there tend to push up the specification; the calculator adds 5% for those areas.</p>
      <div className="table-scroll">
        <table className="data-table guide-table">
          <thead><tr><th>Project</th><th>Size</th><th>Southampton, Eastleigh, Fareham, Totton, Hedge End, Romsey</th><th>Winchester and the New Forest</th></tr></thead>
          <tbody>{examples.map((example) => <tr key={`${example.projectType}-${example.area}`}>
            <td><strong>{getProjectType(example.projectType)?.label}</strong><br /><small>{example.note}</small></td>
            <td style={{ whiteSpace: "nowrap" }}>{example.area} m²</td>
            <td>{price(example.projectType, example.area, "southampton")}</td>
            <td>{price(example.projectType, example.area, "winchester")}</td>
          </tr>)}</tbody>
        </table>
      </div>
      <p className="results-disclaimer">All figures include design, engineering and approval fees and exclude VAT at 20%. Add about 10% as a contingency.</p>
    </section>

    <section aria-labelledby="extras">
      <h2 id="extras">Costs that are easy to forget</h2>
      <ul>
        <li><strong>VAT:</strong> most builders registered for VAT add 20% to the quote. Check whether a price includes it.</li>
        <li><strong>Kitchen or bathroom:</strong> a new kitchen fitted in the extension adds roughly {formatRange(addOns.kitchen.range)}, and a bathroom, en-suite or WC roughly {formatRange(addOns.bathroom.range)}, on our calculator's rates.</li>
        <li><strong>Planning fee:</strong> a householder planning application in England costs £575 from 8 December 2026, and prior approval for a larger single-storey rear extension costs £310. See our <Link href="/guides/planning-permission-southampton/">Southampton planning guide</Link> for timelines.</li>
        <li><strong>Building control:</strong> fees are set by the council or the registered building control approver you choose. Ask for a written fee before applying.</li>
        <li><strong>Party wall surveyors:</strong> if your neighbour does not consent to a party wall notice, you normally pay for the surveyors. Our <Link href="/guides/party-wall-agreements/">party wall guide</Link> explains when notice is needed.</li>
        <li><strong>Moving out, storage and finishing:</strong> decoration, furniture and blinds are rarely in a builder's price.</li>
      </ul>
    </section>

    <section aria-labelledby="method">
      <h2 id="method">Where these numbers come from</h2>
      <p>The rates are per square metre of new floor area. They were set in December 2026 from public UK cost guides published by Homebuilding &amp; Renovating, Checkatrade, BestBuilders and Which? in 2025 and 2026. Those guides quote UK averages and say London and the South East run about 25 to 35% higher, so Hampshire is placed at or slightly above the top of the UK averages. Design and approval fees are taken as 10 to 15% of the build cost. We review the rates at least once a year.</p>
      <p>No listed business supplied or endorsed these figures, and we do not publish builders' prices or ratings.</p>
      <p>{external("https://www.planningportal.co.uk/", "Planning Portal: current application fees")}</p>
    </section>

    <section aria-labelledby="quotes">
      <h2 id="quotes">Getting comparable quotes</h2>
      <ol>
        <li>Work out a rough budget in the <Link href="/extension-cost-calculator/">extension cost calculator</Link> or the <Link href="/loft-conversion-cost-calculator/">loft conversion cost calculator</Link>.</li>
        <li>Write a <Link href="/project-brief/">project brief</Link> so every builder prices the same scope.</li>
        <li>Ask at least three builders for a written, itemised quote that lists what is included and excluded, including VAT.</li>
        <li>Run the checks in our <Link href="/guides/checking-a-builder/">guide to checking a builder</Link> before you sign.</li>
      </ol>
      <p>Prices on this page are a rough budget guide for 2026, not a quote or financial advice.</p>
    </section>

    <div className="content-page-cta">
      <Link className="button" href="/services/extensions/southampton/">Extension builders in Southampton <ArrowRight size={16} aria-hidden="true" /></Link>
      <Link className="button button-outline" href="/services/extensions/">Extension builders across Hampshire <ArrowRight size={16} aria-hidden="true" /></Link>
      <Link className="button button-outline" href="/guides/home-extension-planning/">Plan your extension <ArrowRight size={16} aria-hidden="true" /></Link>
    </div>
  </GuideArticleLayout>;
}
