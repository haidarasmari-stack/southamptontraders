import { ArrowRight } from "lucide-react";
import { Link } from "wouter";
import { getBuildersForLocation, getBuildersForService, getBuildersForServiceInLocation, getLocation, hasServiceAreaPage, locations, serviceHeading } from "@/data/catalog";
import { localGuides } from "@/data/serviceGuidance";
import { getTrade, tradeTotal, type TradeSlug } from "@/data/trades";

export type FindBuildersFocus = "extensions" | "loft-conversions";

/** Specialist trades homeowners usually need alongside the main builder for each kind of project. */
const projectTrades: Record<FindBuildersFocus, TradeSlug[]> = {
  extensions: ["electricians", "plumbers", "roofers", "plasterers", "carpenters", "window-and-door-fitters", "kitchen-fitters", "skip-hire"],
  "loft-conversions": ["electricians", "plumbers", "roofers", "carpenters", "plasterers", "heating-engineers", "scaffolders", "skip-hire"],
};

/**
 * "Find a builder" links at the end of a cost or planning guide. Homeowners usually read a price or
 * planning guide before they look for a builder, so these guides point straight at the two main
 * directory pages (builders in Southampton, and extension builders) with descriptive link text.
 */
export function FindBuildersPanel({ focus = "extensions", showTrades = false }: { focus?: FindBuildersFocus; showTrades?: boolean }) {
  const southamptonCount = getBuildersForLocation("southampton").length;
  const focusHeading = serviceHeading(focus);
  const focusLabel = focusHeading.charAt(0).toLowerCase() + focusHeading.slice(1);
  const focusSouthampton = getBuildersForServiceInLocation(focus, "southampton").length;
  const focusTotal = getBuildersForService(focus).length;
  const areaPages = locations.filter((location) => location.slug !== "southampton" && hasServiceAreaPage(focus, location.slug));
  return <section className="find-builders-panel" aria-labelledby="find-builders-title">
    <h2 id="find-builders-title">Find a builder for your project</h2>
    <p>When you have a budget and know which approvals you need, compare local firms. We list <Link href="/locations/southampton/">{southamptonCount} builders in Southampton</Link>{hasServiceAreaPage(focus, "southampton") ? <>, including <Link href={`/services/${focus}/southampton/`}>{focusSouthampton} {focusLabel} in Southampton</Link></> : null}, and <Link href={`/services/${focus}/`}>{focusTotal} {focusLabel} across Hampshire</Link>. Each profile shows the company's contact details, services and areas from public sources. Being listed is not an endorsement.</p>
    {areaPages.length > 0 && <div className="inline-link-list">{areaPages.map((location) => <Link key={location.slug} href={`/services/${focus}/${location.slug}/`}>{focusHeading} in {location.name}<ArrowRight size={14} aria-hidden="true" /></Link>)}</div>}
    {showTrades && <>
      <h3>Specialist trades for the same job</h3>
      <p>Most {focus === "loft-conversions" ? "loft conversions" : "extensions"} also need some of these trades. Each list shows local firms with the registrations to check.</p>
      <div className="inline-link-list">{projectTrades[focus].map((slug) => { const trade = getTrade(slug); return trade ? <Link key={slug} href={`/${slug}/`}>{trade.plural} ({tradeTotal(slug)})<ArrowRight size={14} aria-hidden="true" /></Link> : null; })}</div>
    </>}
  </section>;
}

/**
 * The cost and planning guides, listed on the main directory pages, so a homeowner who lands on a
 * listings page can price and plan the job, and so those guides get links from the pages that rank.
 */
export function PlanYourProjectSection({ locationSlug = "southampton", focus = "extensions" }: { locationSlug?: string; focus?: FindBuildersFocus }) {
  const place = getLocation(locationSlug)?.name ?? "Southampton";
  const localGuide = localGuides[locationSlug];
  const links: Array<{ href: string; label: string }> = [
    focus === "loft-conversions"
      ? { href: "/loft-conversion-cost-calculator/", label: "Loft conversion cost calculator" }
      : { href: "/guides/extension-costs-hampshire/", label: "Extension costs in Hampshire (2026 prices)" },
    { href: "/extension-cost-calculator/", label: "Extension cost calculator" },
    focus === "loft-conversions"
      ? { href: "/guides/loft-conversion/", label: "Loft conversion planning guide" }
      : { href: "/guides/home-extension-planning/", label: "House extension planning guide" },
    locationSlug === "southampton" || !localGuide
      ? { href: "/guides/planning-permission-southampton/", label: "Planning permission in Southampton: fees and timelines" }
      : localGuide,
    { href: "/planning-permission-checker/", label: "Do I need planning permission?" },
    { href: "/guides/party-wall-agreements/", label: "Party wall notices explained" },
    { href: "/guides/checking-a-builder/", label: "How to check a builder before you hire" },
    { href: "/project-brief/", label: "Write a project brief for quotes" },
  ];
  const unique = links.filter((link, index) => links.findIndex((other) => other.href === link.href) === index);
  return <section className="section-block southampton-answer-section" aria-labelledby="plan-project-title">
    <p className="eyebrow">Before you call a builder</p>
    <h2 id="plan-project-title">Price and plan your project in {place}</h2>
    <p>Most homeowners start with two questions: roughly what will it cost, and does it need planning permission? These free guides and tools answer both for {place} and the rest of South Hampshire, so you can give every builder the same brief and compare like-for-like quotes.</p>
    <div className="inline-link-list">{unique.map((link) => <Link key={link.href} href={link.href}>{link.label}<ArrowRight size={14} aria-hidden="true" /></Link>)}</div>
  </section>;
}
