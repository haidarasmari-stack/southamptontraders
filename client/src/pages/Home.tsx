import { ArrowRight, ArrowUpRight, Bath, BookOpen, BrickWall, Check, Compass, Construction, Hammer, Home as HomeIcon, House, MapPin, MessageSquareText, PaintRoller, Shovel, ShieldCheck, Sofa, Warehouse, Wrench, Zap, type LucideIcon } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Link } from "wouter";
import { FaqSection } from "@/components/HomeownerGuidance";
import SearchPanel from "@/components/SearchPanel";
import { builders, getBuildersForLocation, getBuildersForService, locations, services } from "@/data/catalog";
import { buildHomePageJsonLd, buildSiteJsonLd, serializeJsonLd } from "@/data/jsonld";
import { directoryProfileTotal, tradeTotal, trades } from "@/data/trades";
import { homePageMeta, SITE_ORIGIN, usePageMeta } from "@/lib/seo";
import { popularTrades } from "@/data/tradeNav";
import { tradeIcon } from "@/components/tradeIcons";

const photo = "/images/projects/roof-tiling-in-progress.webp";
const serviceIcons: Record<string, LucideIcon> = {
  extensions: House,
  renovations: Sofa,
  "loft-conversions": Warehouse,
  "new-builds": Construction,
  brickwork: BrickWall,
  roofing: HomeIcon,
  plastering: PaintRoller,
  groundworks: Shovel,
  "kitchens-and-bathrooms": Bath,
  "electrical-services": Zap,
  "carpentry-and-joinery": Hammer,
  plumbing: Wrench,
};


const featuredGuides = [
  { href: "/guides/checking-a-builder/", tag: "Before you hire", title: "How to check a builder or tradesperson", summary: "Company records, insurance, written quotes and the questions worth asking first." },
  { href: "/guides/planning-permission/", tag: "Planning", title: "Do I need planning permission?", summary: "Permitted development, local councils and when to ask before you build." },
  { href: "/guides/extension-costs-hampshire/", tag: "Costs", title: "Extension costs in Hampshire", summary: "2026 price ranges for extensions, lofts and garage conversions, plus the costs people forget." },
  { href: "/guides/planning-permission-southampton/", tag: "Southampton", title: "Planning permission in Southampton", summary: "How long the city council takes, the fees from December 2026 and the local rules to check." },
  { href: "/guides/boiler-replacement-cost-southampton/", tag: "Costs", title: "New boiler cost in Southampton", summary: "What a combi, system or regular boiler costs to fit, and what to ask a Gas Safe engineer." },
  { href: "/guides/rewiring-cost-southampton/", tag: "Costs", title: "House rewiring cost in Southampton", summary: "Prices by house size, how long a rewire takes and the Part P paperwork you need." },
];

const areaListingTotal = locations.reduce((total, location) => total + getBuildersForLocation(location.slug).length, 0);
const profileTotal = directoryProfileTotal();
const tradeCount = trades.length + 1;

const homeFaqs = [
  { question: "Is Southampton Traders free to use?", answer: "Yes. You can search, compare and contact businesses for free, without an account. You deal with each business directly, and there is no middleman fee." },
  { question: "How are businesses checked before they are listed?", answer: "Each profile is researched from public sources, such as the business's own website, Companies House and trade registers. That is not the same as vetting the business or its work, so confirm insurance, registrations and prices before you hire." },
  { question: "Which areas does the directory cover?", answer: `${locations.slice(0, -1).map((location) => location.name).join(", ")} and ${locations[locations.length - 1].name}. Some businesses also work beyond the area they are listed under.` },
  { question: "Does Southampton Traders recommend or rate businesses?", answer: "No. There are no star ratings of our own and no invented reviews. Any paid placement is labelled Sponsored, and it is not a recommendation." },
  { question: "How does a business get listed or correct its details?", answer: "Listings are free. A business can request a listing from the For businesses page or claim an existing profile. Requests are checked before anything is published." },
];

const homeJsonLd = buildHomePageJsonLd(SITE_ORIGIN, { name: homePageMeta().title, description: homePageMeta().description }, {
  areas: locations.map((location) => location.name),
  categories: [
    ...services.map((service) => ({ name: service.name, path: `/services/${service.slug}/` })),
    ...trades.map((trade) => ({ name: trade.plural, path: `/${trade.slug}/` })),
  ],
  guides: featuredGuides,
});

export default function Home() {
  const [photoFailed, setPhotoFailed] = useState(false);
  const photoRef = useRef<HTMLImageElement>(null);
  useEffect(() => {
    // The image can fail before React hydrates, so check its state once on mount too.
    const image = photoRef.current;
    if (image && image.complete && image.naturalWidth === 0) setPhotoFailed(true);
  }, []);
  usePageMeta(homePageMeta());

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(buildSiteJsonLd(SITE_ORIGIN)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(homeJsonLd) }} />
      <section className="hero wrap">
        <div className="hero-copy">
          <p className="eyebrow"><span className="eyebrow-rule" />Southampton & nearby Hampshire</p>
          <h1>Find builders and local trades in Southampton.</h1>
          <p className="hero-focus"><Link href="/locations/southampton/">Builders in Southampton</Link> for extensions, lofts and renovations, plus <Link href="/plumbers/">plumbers</Link>, <Link href="/electricians/">electricians</Link>, <Link href="/roofers/">roofers</Link>, <Link href="/locksmiths/">locksmiths</Link> and <a href="#other-trades">more local trades</a>, with the checks that matter for each one.</p>
          <p className="hero-lede">Search {profileTotal} researched profiles by trade and area. Profiles with a phone number and website are shown first, so you can get in touch straight away.</p>
          <SearchPanel />
          <div className="quick-trades" aria-label="Popular trades">
            <span className="quick-trades-label">Popular:</span>
            {popularTrades().map((item) => { const Icon = tradeIcon(item.slug); return <Link className="quick-trade-chip" href={item.href} key={item.slug}><Icon size={15} strokeWidth={1.8} aria-hidden="true" />{item.label}</Link>; })}
          </div>
          <div className="hero-proof"><span><Check size={15} aria-hidden="true" /> {profileTotal} local businesses</span><span><Check size={15} aria-hidden="true" /> {tradeCount} trades, {locations.length} areas</span><span><Check size={15} aria-hidden="true" /> No invented ratings</span></div>
        </div>
        <div className={photoFailed ? "hero-visual hero-visual-fallback" : "hero-visual"}>
          {photoFailed ? <div className="hero-fallback-art" aria-hidden="true"><House size={88} strokeWidth={1.1} /></div> : <img ref={photoRef} onError={() => setPhotoFailed(true)} src={photo} alt="Red roof tiles being fitted across a residential roof with scaffolding visible below" fetchPriority="high" />}
          {!photoFailed && <div className="hero-photo-caption"><span className="photo-mark" aria-hidden="true">ST</span><span><strong>Roof tiling in progress</strong><small>Owner-supplied photo · not attributed to a listed business</small></span></div>}
          <div className="hero-index">01 <span> / LOCAL WORK</span></div>
        </div>
      </section>

      <section className="intro-band">
        <div className="wrap intro-band-inner"><p><span className="intro-mark">ST</span> Every profile is researched from public company and trade sources, such as Companies House and each business's own website. No paid-for reviews, no invented ratings.</p><Link className="text-link" href="/how-it-works/">How the directory works <ArrowUpRight size={16} aria-hidden="true" /></Link></div>
      </section>

      <section className="section wrap" id="services">
        <div className="section-heading"><div><p className="eyebrow">Start with the work</p><h2>What are you building?</h2></div><Link className="text-link" href="/locations/southampton/">See all builders in Southampton <ArrowRight size={17} aria-hidden="true" /></Link></div>
        <div className="service-grid">
          {services.map((service, index) => {
            const Icon = serviceIcons[service.slug] ?? Hammer;
            const count = getBuildersForService(service.slug).length;
            return (
            <Link className="service-tile" href={`/services/${service.slug}/`} key={service.slug}>
              <span className="service-tile-icon" aria-hidden="true"><Icon size={21} strokeWidth={1.7} /></span>
              <span className="service-tile-text"><strong>{service.name}</strong><small>{count} {count === 1 ? "business" : "businesses"} listed</small></span>
              <span className="service-tile-arrow"><ArrowUpRight size={17} aria-hidden="true" /></span>
            </Link>
            );
          })}
        </div>
        <p className="results-disclaimer">Roofing and Kitchens &amp; bathrooms list building firms that take on that work as part of a project. For a roof repair or a single fitter, see <Link href="/roofers/">specialist roofers</Link>, <Link href="/kitchen-fitters/">kitchen fitters</Link> and <Link href="/bathroom-fitters/">bathroom fitters</Link>.</p>
      </section>

      <section className="section wrap" id="other-trades" aria-labelledby="other-trades-title">
        <div className="section-heading"><div><p className="eyebrow">Local trades</p><h2 id="other-trades-title">Plumbers, electricians, roofers and more</h2><p className="section-intro">Researched local profiles for {trades.length} more trades, with the checks that matter for each one: Gas Safe for gas work, NICEIC or NAPIT for electricians, the Master Locksmiths Association for locksmiths and tree preservation orders before tree work.</p></div></div>
        <div className="service-grid">
          {trades.map((trade, index) => {
            const Icon = tradeIcon(trade.slug);
            const count = tradeTotal(trade.slug);
            return (
            <Link className="service-tile" href={`/${trade.slug}/`} key={trade.slug}>
              <span className="service-tile-icon" aria-hidden="true"><Icon size={21} strokeWidth={1.7} /></span>
              <span className="service-tile-text"><strong>{trade.plural}</strong><small>{trade.listingInvite ? "Listed on request" : `${count} ${count === 1 ? "business" : "businesses"} listed`}</small></span>
              <span className="service-tile-arrow"><ArrowUpRight size={17} aria-hidden="true" /></span>
            </Link>
            );
          })}
        </div>
      </section>

      <section className="section wrap homeowner-guides-promo">
        <div className="section-heading"><div><p className="eyebrow">Plan before you call</p><h2>Choosing a tradesperson and planning your project</h2><p className="section-intro">Read practical guidance on checking a business, comparing quotes, what common jobs cost locally, and the questions to ask before work starts.</p></div><Link className="text-link" href="/homeowner-guides/">All homeowner guides <ArrowRight size={17} aria-hidden="true" /></Link></div>
        <div className="guide-card-grid">
          {featuredGuides.map((guide) => (
            <Link className="guide-card" href={guide.href} key={guide.href}>
              <span className="guide-card-tag"><BookOpen size={14} aria-hidden="true" />{guide.tag}</span>
              <strong>{guide.title}</strong>
              <span className="guide-card-summary">{guide.summary}</span>
              <span className="guide-card-cta">Read guide <ArrowRight size={15} aria-hidden="true" /></span>
            </Link>
          ))}
        </div>
      </section>

      <section className="feature-strip">
        <div className="wrap feature-strip-inner">
          <div className="feature-strip-title"><p className="eyebrow eyebrow-light">A better starting point</p><h2>Clarity comes before the first call.</h2><p>Filter by trade, service, registration and location. Profiles with a phone number and website come first, and every profile without them points to other ways to check the business.</p><Link className="button button-light" href="/locations/southampton/">Browse current profiles <ArrowRight size={17} aria-hidden="true" /></Link><Link className="button button-light project-brief-home-link" href="/project-brief/">Prepare a project brief <ArrowRight size={17} aria-hidden="true" /></Link></div>
          <div className="feature-list">
            <div><span className="feature-icon"><Compass size={20} aria-hidden="true" /></span><p><strong>Search by project</strong><small>Choose a trade and a place before you compare.</small></p></div>
            <div><span className="feature-icon"><ShieldCheck size={20} aria-hidden="true" /></span><p><strong>Trust, clearly labelled</strong><small>No invented ratings, badges or credentials.</small></p></div>
            <div><span className="feature-icon"><MessageSquareText size={20} aria-hidden="true" /></span><p><strong>Save while you browse</strong><small>Keep a shortlist in this browser and compare profiles later. No account needed.</small></p></div>
          </div>
        </div>
      </section>

      <section className="section wrap nearby-section">
        <div className="section-heading"><div><p className="eyebrow">{locations.length} areas covered</p><h2>Builders by area: Southampton, then outwards.</h2><p className="section-intro">Each area shows the number of building firms listed there today; plumbers, electricians and other trades have their own area pages.{areaListingTotal > builders.length ? ` Some businesses cover more than one area, so the area counts add up to ${areaListingTotal} listings for ${builders.length} businesses.` : ""}</p></div><span className="location-count">{locations.length} places</span></div>
        <div className="location-list">
          {locations.map((location) => <Link href={`/locations/${location.slug}/`} key={location.slug}><MapPin size={16} aria-hidden="true" />{location.name}<span className="area-link-count">{getBuildersForLocation(location.slug).length} listed</span><ArrowUpRight size={15} aria-hidden="true" /></Link>)}
        </div>
      </section>

      <div className="wrap"><FaqSection faqs={homeFaqs} title="Using the directory: common questions" pageUrl={`${SITE_ORIGIN}/`} /></div>

      <section className="closing-cta wrap"><div><p className="eyebrow">For local businesses</p><h2>Make your business easier to find.</h2><p>Send your business details to Southampton Traders for consideration in the directory. Each request is reviewed before any listing is added.</p></div><Link className="button" href="/builder-area/">Request a business listing <ArrowRight size={17} aria-hidden="true" /></Link></section>

      <section className="sr-only" aria-label="Directory coverage"><h2>Current directory coverage</h2><p>{profileTotal} local business profiles are listed across {tradeCount} trades and {locations.length} areas: {builders.length} building and renovation firms, plus plumbers, electricians, roofers, locksmiths and other trades.</p></section>
    </>
  );
}
