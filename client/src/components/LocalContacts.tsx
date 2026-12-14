import { ArrowUpRight } from "lucide-react";
import { Link } from "wouter";
import { getLocation } from "@/data/catalog";
import { localCouncils } from "@/data/serviceGuidance";
import { BUY_WITH_CONFIDENCE, buildingControlBodies, CITIZENS_ADVICE_CONSUMER, tradeBuildingRegsNotes, tradingStandardsFor } from "@/data/localContacts";

const external = (href: string, label: string) => <a className="text-link" href={href} target="_blank" rel="noopener noreferrer">{label} <ArrowUpRight size={13} aria-hidden="true" /></a>;

/**
 * Area-specific contacts for a town page: the council, the building control body, trading
 * standards and the consumer helpline. Facts and sources live in data/localContacts.ts.
 */
export default function LocalContactsSection({ locationSlug, tradeSlug, tradeLabel }: { locationSlug: string; tradeSlug?: string; tradeLabel: string }) {
  const place = getLocation(locationSlug);
  const council = localCouncils[locationSlug]?.council;
  const buildingControl = buildingControlBodies[locationSlug];
  if (!place || !council || !buildingControl) return null;
  const standards = tradingStandardsFor(locationSlug);
  const regsNote = tradeSlug ? tradeBuildingRegsNotes[tradeSlug] : undefined;

  return <section className="section-block local-planning-context" aria-labelledby={`local-contacts-${locationSlug}`}>
    <p className="eyebrow">Local contacts</p>
    <h2 id={`local-contacts-${locationSlug}`}>Who to contact in {place.name} when you hire {tradeLabel}</h2>
    <ul className="local-contacts-list">
      <li><strong>Council:</strong> {council} covers most addresses listed under {place.name} ({place.postcodeCoverage}). Near a boundary, check your address on {external("https://www.gov.uk/find-local-council", "GOV.UK")}.</li>
      <li><strong>Building regulations:</strong> {buildingControl.name}, {buildingControl.detail}. {external(buildingControl.href, "Building control website")}{regsNote ? <> {regsNote}</> : null}</li>
      <li><strong>Approved trader scheme:</strong> Buy With Confidence is the Trading Standards approved trader scheme. Members have passed checks including a basic criminal record check. {external(BUY_WITH_CONFIDENCE, "Search Buy With Confidence")}</li>
      <li><strong>If something goes wrong:</strong> complaints about traders in {place.name} go to {standards.name} through the Citizens Advice consumer helpline on <a href={`tel:${CITIZENS_ADVICE_CONSUMER.phone.replaceAll(" ", "")}`}>{CITIZENS_ADVICE_CONSUMER.phone}</a> ({CITIZENS_ADVICE_CONSUMER.hours}). Advisers can pass your report to Trading Standards. {external(CITIZENS_ADVICE_CONSUMER.href, "Citizens Advice consumer service")}</li>
    </ul>
    <p>Read our guides to <Link className="text-link" href="/guides/building-regulations-southampton/">building regulations and building control</Link> and <Link className="text-link" href="/guides/building-project-timeline/">how long building work takes</Link>.</p>
  </section>;
}
