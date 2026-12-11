import { ArrowLeft, ArrowRight, ArrowUpRight, Globe2, Phone } from "lucide-react";
import { Link } from "wouter";
import { Breadcrumbs } from "@/components/SiteFrame";
import { getBuilder, phoneHref } from "@/data/catalog";
import { trackContactClick } from "@/lib/analytics";
import { metaForPath, usePageMeta } from "@/lib/seo";

/**
 * How to get quotes: homeowners contact businesses directly, so this page
 * explains the steps and, when opened from a profile, shows that business's
 * own phone number and website.
 */
export default function QuoteRequest() {
  const params = new URLSearchParams(typeof window === "undefined" ? "" : window.location.search);
  const selectedBuilder = getBuilder(params.get("builder") ?? undefined);
  usePageMeta(metaForPath("/request-quote/"));

  return (
    <div className="page wrap narrow-page">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Get quotes" }]} />
      <Link className="back-link" href={selectedBuilder ? `/builder/${selectedBuilder.slug}/` : "/locations/southampton/"}><ArrowLeft size={15} aria-hidden="true" /> Back</Link>
      <div className="page-heading"><p className="eyebrow">Get quotes</p><h1>Get quotes straight from local businesses.</h1><p className="section-intro">You contact each business yourself, using the phone number or website on its profile. There is no middleman fee, and your details are never sold or passed on.</p></div>
      {selectedBuilder && (selectedBuilder.Phone_Number || selectedBuilder.Website_URL) && <div className="sidebar-card"><p className="eyebrow">Contact {selectedBuilder.Business_Name}</p>
        {selectedBuilder.Phone_Number && <a className="button button-full" href={phoneHref(selectedBuilder.Phone_Number)} onClick={() => trackContactClick("phone")}><Phone size={17} aria-hidden="true" />Call {selectedBuilder.Phone_Number}</a>}
        {selectedBuilder.Website_URL && <a className="button button-outline button-full contact-secondary" href={selectedBuilder.Website_URL} target="_blank" rel="noreferrer" onClick={() => trackContactClick("company_website")}><Globe2 size={17} aria-hidden="true" />Visit company website <ArrowUpRight size={15} aria-hidden="true" /></a>}
      </div>}
      <div className="step-list">
        <article><span>01</span><div><h2>Pick three businesses</h2><p>Browse by <Link href="/locations/southampton/">area</Link> or by trade (<Link href="/plumbers/">plumbers</Link>, <Link href="/electricians/">electricians</Link>, <Link href="/locksmiths/">locksmiths</Link>) and save a few to your <Link href="/shortlist/">shortlist</Link>. Check the registrations on each profile and read their customer reviews.</p></div></article>
        <article><span>02</span><div><h2>Write one brief</h2><p>Use the <Link href="/project-brief/">project brief tool</Link> so every business prices the same job. For extensions and lofts, the <Link href="/extension-cost-calculator/">cost calculator</Link> gives you a rough budget first.</p></div></article>
        <article><span>03</span><div><h2>Ask each business for a written quote</h2><p>Call or email them with your brief and ask for an itemised, written quote that includes VAT, what is excluded, start and finish dates, and the payment schedule.</p></div></article>
        <article><span>04</span><div><h2>Compare and check before you sign</h2><p>Compare quotes line by line, confirm insurance and registrations on the official register, and agree a written contract. Our <Link href="/guides/checking-a-builder/">guide to checking a builder</Link> covers each step.</p></div></article>
      </div>
      <div className="content-page-cta"><Link className="button" href="/locations/southampton/">Find a business <ArrowRight size={16} /></Link><Link className="button button-outline" href="/project-brief/">Write your project brief <ArrowRight size={16} /></Link></div>
    </div>
  );
}
