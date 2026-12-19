import { ArrowRight, BookmarkCheck, ChevronDown, HardHat, Menu, MessageSquareText, X } from "lucide-react";
import { useShortlist } from "@/contexts/ShortlistContext";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Link, useLocation } from "wouter";
import { buildBreadcrumbJsonLd, serializeJsonLd } from "@/data/jsonld";
import { SITE_ORIGIN } from "@/lib/seo";
import { services } from "@/data/catalog";
import { tradeNavGroups } from "@/data/tradeNav";
import { tradeIcon } from "@/components/tradeIcons";

export function BrandMark({ compact = false }: { compact?: boolean }) {
  return (
    <Link href="/" className={`brand-mark${compact ? " brand-mark-compact" : ""}`} aria-label="Southampton Traders home">
      <svg className="brand-symbol" viewBox="0 0 44 44" aria-hidden="true">
        <path d="M5 21.5 22 7l17 14.5" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M11 20.5v16h22v-16M18 36.5V25h8v11.5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M15 16.5h14" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" opacity=".65" />
      </svg>
      {!compact && <span className="brand-wordmark"><strong>Southampton</strong><span>Traders</span></span>}
    </Link>
  );
}

/**
 * Visible breadcrumb trail plus matching BreadcrumbList JSON-LD (server-rendered).
 * Pages that already output their own BreadcrumbList pass schema={false}.
 */
export function Breadcrumbs({ items, schema = true }: { items: Array<{ label: string; href?: string }>; schema?: boolean }) {
  const [location] = useLocation();
  const currentPath = location.endsWith("/") ? location : `${location}/`;
  const breadcrumbData = schema ? buildBreadcrumbJsonLd(items.map((item, index) => ({
    name: item.label,
    url: new URL(item.href && index !== items.length - 1 ? item.href : currentPath, SITE_ORIGIN).toString(),
  }))) : null;
  return (<>
    {breadcrumbData && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbData) }} />}
    <nav className="breadcrumbs" aria-label="Breadcrumb">
      <ol>{items.map((item, index) => <li key={`${item.label}-${index}`}>
        {index > 0 && <ArrowRight size={13} aria-hidden="true" />}
        {item.href && index !== items.length - 1 ? <Link href={item.href}>{item.label}</Link> : <span aria-current="page">{item.label}</span>}
      </li>)}</ol>
    </nav>
  </>);
}

const builderLinks = [
  { href: "/locations/southampton/", label: "All Southampton builders" },
  ...services.map((service) => ({ href: `/services/${service.slug}/`, label: service.name })),
];

function useCloseOnRouteChange(close: () => void) {
  const [location] = useLocation();
  useEffect(() => { close(); }, [location]); // eslint-disable-line react-hooks/exhaustive-deps
}

function TradesMenu() {
  const [open, setOpen] = useState(false);
  const wrapper = useRef<HTMLDivElement>(null);
  const groups = tradeNavGroups();
  useCloseOnRouteChange(() => setOpen(false));
  useEffect(() => {
    if (!open) return;
    const onPointer = (event: PointerEvent) => { if (wrapper.current && !wrapper.current.contains(event.target as Node)) setOpen(false); };
    const onKey = (event: KeyboardEvent) => { if (event.key === "Escape") setOpen(false); };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("pointerdown", onPointer); document.removeEventListener("keydown", onKey); };
  }, [open]);
  return (
    <div className="nav-menu" ref={wrapper}>
      <button type="button" className={`nav-menu-trigger${open ? " is-open" : ""}`} aria-expanded={open} aria-controls="trades-menu-panel" onClick={() => setOpen((value) => !value)}>
        Trades <ChevronDown size={15} aria-hidden="true" />
      </button>
      <div id="trades-menu-panel" className="mega-panel" hidden={!open}>
        <div className="mega-grid">
          <div className="mega-group mega-group-builders">
            <p className="mega-title">Building work</p>
            {builderLinks.map((link) => <Link key={link.href} href={link.href} onClick={() => setOpen(false)}>{link.label}</Link>)}
          </div>
          {groups.map((group) => (
            <div className="mega-group" key={group.title}>
              <p className="mega-title">{group.title}</p>
              {group.items.map((item) => {
                const Icon = tradeIcon(item.slug);
                return <Link key={item.slug} href={item.href} onClick={() => setOpen(false)}><Icon size={16} strokeWidth={1.8} aria-hidden="true" />{item.label}</Link>;
              })}
            </div>
          ))}
        </div>
        <div className="mega-footer">
          <span>Not sure who you need? Describe the job and we'll point you to the right trade.</span>
          <Link className="text-link" href="/project-brief/" onClick={() => setOpen(false)}>Prepare a project brief <ArrowRight size={15} aria-hidden="true" /></Link>
        </div>
      </div>
    </div>
  );
}

function MobileMenu({ shortlistCount }: { shortlistCount: number }) {
  const [open, setOpen] = useState(false);
  const groups = tradeNavGroups();
  const close = () => setOpen(false);
  useCloseOnRouteChange(close);
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => { if (event.key === "Escape") setOpen(false); };
    document.addEventListener("keydown", onKey);
    document.body.classList.add("menu-open");
    return () => { document.removeEventListener("keydown", onKey); document.body.classList.remove("menu-open"); };
  }, [open]);
  return (
    <div className="mobile-nav">
      <button type="button" className="mobile-nav-toggle" aria-expanded={open} aria-controls="mobile-menu-drawer" onClick={() => setOpen(true)}>
        <Menu size={22} aria-hidden="true" /><span className="sr-only">Open navigation menu</span>
      </button>
      <div className={`mobile-drawer-backdrop${open ? " is-open" : ""}`} onClick={close} aria-hidden="true" />
      <div id="mobile-menu-drawer" className={`mobile-drawer${open ? " is-open" : ""}`} role="dialog" aria-modal="true" aria-label="Site menu" hidden={!open}>
        <div className="mobile-drawer-head">
          <BrandMark />
          <button type="button" className="mobile-nav-toggle" onClick={close}><X size={22} aria-hidden="true" /><span className="sr-only">Close menu</span></button>
        </div>
        <nav aria-label="Mobile navigation" className="mobile-drawer-body">
          <div className="mobile-quick">
            <Link href="/locations/southampton/" onClick={close}><HardHat size={20} aria-hidden="true" />Find a builder</Link>
            <Link href="/request-quote/" onClick={close}><MessageSquareText size={20} aria-hidden="true" />Get quotes</Link>
            <Link href="/shortlist/" onClick={close}><BookmarkCheck size={20} aria-hidden="true" />Shortlist ({shortlistCount})</Link>
          </div>
          <span className="mobile-nav-group">Trades</span>
          {groups.map((group) => (
            <details className="mobile-trade-group" key={group.title}>
              <summary>{group.title}<ChevronDown size={17} aria-hidden="true" /></summary>
              <div className="mobile-trade-links">
                {group.items.map((item) => {
                  const Icon = tradeIcon(item.slug);
                  return <Link key={item.slug} href={item.href} onClick={close}><Icon size={16} strokeWidth={1.8} aria-hidden="true" />{item.label}</Link>;
                })}
              </div>
            </details>
          ))}
          <a href="/#other-trades" onClick={close}>See all trades</a>
          <span className="mobile-nav-group">Plan</span>
          <Link href="/free-tools/" onClick={close}>Free tools and calculators</Link>
          <Link href="/homeowner-guides/" onClick={close}>Guides and blog</Link>
          <Link href="/project-brief/" onClick={close}>Prepare a project brief</Link>
          <span className="mobile-nav-group">About</span>
          <Link href="/how-it-works/" onClick={close}>How it works</Link>
          <Link href="/builder-area/" onClick={close}>For businesses</Link>
          <Link href="/contact/" onClick={close}>Contact</Link>
        </nav>
      </div>
    </div>
  );
}

function SiteHeader() {
  const { savedBuilderSlugs } = useShortlist();
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <header className={`site-header${scrolled ? " is-scrolled" : ""}`}>
      <div className="header-inner wrap">
        <BrandMark />
        <nav className="desktop-nav" aria-label="Main navigation">
          <Link href="/locations/southampton/">Find a builder</Link>
          <TradesMenu />
          <Link href="/free-tools/">Free tools</Link>
          <Link href="/homeowner-guides/">Guides</Link>
          <Link href="/builder-area/">For businesses</Link>
        </nav>
        <Link className="button button-small header-cta" href="/shortlist/" aria-label={`Open shortlist with ${savedBuilderSlugs.length} saved ${savedBuilderSlugs.length === 1 ? "profile" : "profiles"}`}><BookmarkCheck size={16} aria-hidden="true" /> Shortlist <span className="shortlist-count">{savedBuilderSlugs.length}</span></Link>
        <MobileMenu shortlistCount={savedBuilderSlugs.length} />
      </div>
    </header>
  );
}

function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-main">
        <div className="footer-brand-block"><BrandMark /><p>Builders, plumbers, electricians and locksmiths across Southampton and seven nearby Hampshire areas.</p></div>
        <div className="footer-links">
          <div><strong>Explore</strong><Link href="/locations/southampton/">Find a builder</Link><Link href="/extension-cost-calculator/">Extension cost calculator</Link><Link href="/free-tools/">Free tools</Link><Link href="/planning-permission-checker/">Planning permission checker</Link><Link href="/party-wall-notice-generator/">Party wall notice generator</Link><Link href="/project-brief/">Prepare a project brief</Link><Link href="/shortlist/">Your shortlist</Link><Link href="/how-it-works/">How it works</Link><Link href="/homeowner-guides/">Homeowner guides</Link><Link href="/guides/checking-a-builder/">How to check a builder</Link><Link href="/blog/">Blog</Link><Link href="/claim-your-listing/">Claim your listing</Link><Link href="/reviews/">How we check listings</Link></div>
          <div><strong>Popular</strong><Link href="/locations/southampton/">Builders in Southampton</Link><Link href="/locations/winchester/">Builders in Winchester</Link><Link href="/locations/totton/">Builders in Totton</Link><Link href="/services/extensions/">House extension builders</Link><Link href="/services/loft-conversions/southampton/">Loft conversions in Southampton</Link><Link href="/services/new-builds/">New build builders</Link><Link href="/guides/party-wall-agreements/">Party wall agreements</Link><Link href="/plumbers/">Plumbers</Link><Link href="/electricians/">Electricians</Link><Link href="/locksmiths/">Locksmiths</Link><Link href="/roofers/">Roofers</Link><Link href="/damp-proofing-specialists/">Damp proofing</Link><Link href="/garage-door-specialists/">Garage doors</Link></div>
          <div><strong>Information</strong><Link href="/about/">About</Link><Link href="/privacy/">Privacy</Link><Link href="/cookies/">Cookies</Link><Link href="/terms/">Terms</Link><Link href="/contact/">Contact</Link></div>
          <div><strong>For businesses</strong><Link href="/builder-area/">Request a listing</Link><Link href="/quote-and-invoice-maker/">Quote and invoice maker</Link><Link href="/google-search-preview-tool/">Google search preview tool</Link><Link href="/review-request-message-maker/">Review request messages</Link></div>
        </div>
      </div>
      <div className="wrap footer-bottom"><span>Southampton Traders · Every profile is researched from public records, and we add more businesses as each one is checked.</span><span>Illustrative images are not evidence of work by a listed business.</span></div>
    </footer>
  );
}

export default function SiteFrame({ children }: { children: ReactNode }) {
  return <div className="site-shell"><a className="skip-link" href="#main">Skip to content</a><SiteHeader /><main id="main">{children}</main><SiteFooter /></div>;
}
