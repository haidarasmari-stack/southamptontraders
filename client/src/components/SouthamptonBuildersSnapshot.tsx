import { Link } from "wouter";
import { formatCheckedDate, TRADE_BODIES } from "@/data/profileDetails";
import { southamptonBuilderSnapshot } from "@/data/southamptonSnapshot";

/**
 * "Southampton builders in numbers": figures counted from our own Southampton profiles, a table of
 * builders by postcode district linking to the neighbourhood pages, and the work they list. It gives
 * the main "builders in Southampton" page facts no other directory page has, and links every part of
 * the city from one place.
 */
export default function SouthamptonBuildersSnapshot() {
  const data = southamptonBuilderSnapshot();
  const schemeLine = data.schemes.filter((scheme) => scheme.count > 0).map((scheme) => `${scheme.count} ${TRADE_BODIES[scheme.key].name}`);
  return <section className="section-block southampton-answer-section" aria-labelledby="southampton-glance-title">
    <p className="eyebrow">Counted from our own listings{data.lastUpdated ? ` · updated ${formatCheckedDate(data.lastUpdated)}` : ""}</p>
    <h2 id="southampton-glance-title">Southampton builders in numbers</h2>
    <p>Of the {data.total} builders we list for Southampton, {data.withPhone} publish a phone number, {data.withWebsite} have their own website and {data.limited} trade as limited companies, so you can look them up on Companies House before you call.</p>
    <div className="snapshot-stats" role="list">
      <div role="listitem"><strong>{data.total}</strong><span>builders listed</span></div>
      <div role="listitem"><strong>{data.inCity}</strong><span>based in SO14–SO19</span></div>
      <div role="listitem"><strong>{data.withPhone}</strong><span>with a phone number</span></div>
      <div role="listitem"><strong>{data.limited}</strong><span>limited companies</span></div>
    </div>
    <h3>Builders by part of Southampton</h3>
    <div className="table-scroll"><table className="data-table guide-table">
      <thead><tr><th scope="col">Postcode</th><th scope="col">Areas</th><th scope="col">Builders based there</th></tr></thead>
      <tbody>{data.districts.map((district) => <tr key={district.outcode}>
        <th scope="row">{district.outcode}</th>
        <td>{district.places}{district.href && <><br /><Link href={district.href}>Builders in {district.hoodName} ({district.outcode})</Link></>}</td>
        <td>{district.count}</td>
      </tr>)}</tbody>
    </table></div>
    <p>A further {data.nearbySo} are based just outside the city in nearby SO postcodes, such as Hamble, Hedge End, Eastleigh and Chandler's Ford, and {data.noPostcode} do not publish a postcode. Builders in every district usually travel across the city, so check each firm's own service area.</p>
    {data.detailedCount > 0 && schemeLine.length > 0 && <p>We have read the websites of {data.detailedCount} of these firms in detail. Membership stated in words on the firm's own site: {schemeLine.join(", ").replace(/, ([^,]*)$/, " and $1")}. A logo is not enough, so always check the scheme's own register: <a href={TRADE_BODIES.fmb.href} rel="noopener" target="_blank">FMB</a>, <a href={TRADE_BODIES.trustmark.href} rel="noopener" target="_blank">TrustMark</a>.</p>}
    <div className="southampton-answer-grid">
      <article><h3>How do I choose a builder in Southampton?</h3><p>Shortlist three firms that list your kind of work and are based near you, send each the same written brief, and compare itemised quotes. Ask whether the price includes building control fees, skips and making good, and who handles party wall notices on a terrace.</p><p><Link href="/guides/checking-a-builder/">How to check a builder before you hire</Link></p></article>
      <article><h3>Does the directory list every Southampton builder?</h3><p>No. These are the builders we have researched from public records so far, not a full register. We add firms as each one is checked, and builders can <Link href="/builder-area/">ask to be listed</Link>.</p></article>
      <article><h3>Does Southampton Traders recommend builders?</h3><p>No. We do not rate firms or invent reviews. Any paid placement is labelled Sponsored, and after that, profiles with a phone number and website come first so you can get in touch straight away. Confirm services, insurance and availability with each company.</p></article>
    </div>
  </section>;
}
