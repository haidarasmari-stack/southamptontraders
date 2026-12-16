import { ArrowRight } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { Link } from "wouter";
import BusinessUpdateForm from "@/components/BusinessUpdateForm";
import CopyButton from "@/components/CopyButton";
import { Breadcrumbs } from "@/components/SiteFrame";
import { builders } from "@/data/catalog";
import { getTrade, traderPath, traders } from "@/data/trades";
import { metaForPath, readableBusinessName, SITE_ORIGIN, usePageMeta } from "@/lib/seo";

export const BADGE_PATH = "/badge/listed-on-southampton-traders.svg";

type ListingOption = { path: string; label: string };

/** Every public profile, sorted by name, so a business can find its own page. */
export function listingOptions(): ListingOption[] {
  return [
    ...builders.map((builder) => ({ path: `/builder/${builder.slug}/`, label: `${readableBusinessName(builder.Business_Name)} (builder, ${builder.Primary_Location})` })),
    ...traders.map((trader) => ({ path: traderPath(trader), label: `${readableBusinessName(trader.name)} (${getTrade(trader.trade)?.singular.toLowerCase()})` })),
  ].sort((left, right) => left.label.localeCompare(right.label));
}

/** The HTML a business pastes into its own website: a plain followed link to its profile, with the badge image. */
export function badgeSnippet(profilePath: string) {
  const profileUrl = new URL(profilePath, SITE_ORIGIN).toString();
  return `<a href="${profileUrl}" title="Find us on Southampton Traders"><img src="${SITE_ORIGIN}${BADGE_PATH}" width="224" height="64" alt="Listed on Southampton Traders" loading="lazy"></a>`;
}

function initialProfile(options: ListingOption[]) {
  if (typeof window === "undefined") return "";
  const requested = new URLSearchParams(window.location.search).get("profile") ?? "";
  return options.some((option) => option.path === requested) ? requested : "";
}

export default function ClaimListing() {
  usePageMeta(metaForPath("/claim-your-listing/"));
  const options = useMemo(listingOptions, []);
  const [profile, setProfile] = useState("");
  // Read ?profile= after hydration, so the server HTML and the first client render match.
  useEffect(() => { const requested = initialProfile(options); if (requested) setProfile(requested); }, [options]);
  const snippet = badgeSnippet(profile || "/");

  return <div className="page wrap narrow-page">
    <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Claim your listing" }]} />
    <header className="page-heading content-page-heading">
      <p className="eyebrow">For listed businesses</p>
      <h1>Claim your listing and add your badge</h1>
      <p className="section-intro">Southampton Traders lists local builders and trades from public sources. If your business is listed, you can ask for your details to be corrected or added to, and show a free "Listed on Southampton Traders" badge on your own website. There is no charge and no account.</p>
    </header>

    <section className="content-panel">
      <p className="eyebrow">Step 1</p>
      <h2>Find your profile</h2>
      <label className="form-field"><span>Your business</span>
        <select value={profile} onChange={(event) => setProfile(event.target.value)}>
          <option value="">Choose your business…</option>
          {options.map((option) => <option key={option.path} value={option.path}>{option.label}</option>)}
        </select>
        <small>Not listed yet? <Link href="/builder-area/">Ask to be added</Link>.</small>
      </label>
      {profile && <p><Link className="text-link" href={profile}>View your profile <ArrowRight size={16} aria-hidden="true" /></Link></p>}
    </section>

    <section className="content-panel">
      <p className="eyebrow">Step 2</p>
      <h2>Add the badge to your website</h2>
      <p>Paste this code into your website's footer or "About us" page. It shows the badge below and links to {profile ? "your profile" : "Southampton Traders"}, so customers can see your listing and the other details we hold. Most website builders (Wix, Squarespace, WordPress) have an "embed HTML" or "custom code" block for this.</p>
      <p><img src={BADGE_PATH} width={224} height={64} alt="Listed on Southampton Traders" /></p>
      <label className="form-field"><span>Badge code</span><textarea readOnly rows={4} value={snippet} onFocus={(event) => event.currentTarget.select()} /></label>
      <CopyButton text={snippet} label="Copy badge code" className="button" />
      {!profile && <p><small>Choose your business above first, so the badge links to your own profile.</small></p>}
    </section>

    <section className="content-panel">
      <p className="eyebrow">Step 3</p>
      <h2>Correct or add to your details</h2>
      <p>Send us your current phone number, website, services and areas you cover using the <Link href="/builder-area/#listing-request">business details form</Link>. Put your profile address{profile ? ` (${new URL(profile, SITE_ORIGIN).toString()})` : ""} in the description so we can match it. Every change is checked by hand before it is published, and we never add ratings, reviews or badges we cannot verify.</p>
      <p><Link className="button button-outline" href="/builder-area/#listing-request">Send your details <ArrowRight size={16} aria-hidden="true" /></Link></p>
    </section>

    <section className="content-panel" id="reviews-and-jobs">
      <p className="eyebrow">Step 4</p>
      <h2>Show where customers review you and what you finished recently</h2>
      <p>Homeowners trust a profile more when they can read real customer reviews and see that a business is busy now. Send us the links to your review pages and up to three recent jobs. Once we have checked them, your profile shows the review links in "Read customer reviews" and the jobs under "Recent jobs it reported", with the month each was finished.</p>
      <ul className="guidance-list">
        <li><strong>Links, not scores.</strong> We never copy star ratings or review text onto the site, because they change every day. Homeowners click through and read them on Google, Trustpilot or wherever you are reviewed.</li>
        <li><strong>Checked by hand.</strong> We confirm you speak for the business before anything goes live, and we label jobs as reported by you.</li>
        <li><strong>Keep it fresh.</strong> Send new jobs whenever you like. We show the four most recent.</li>
      </ul>
      {profile ? <BusinessUpdateForm profilePath={profile} /> : <p><small>Choose your business in step 1 to open this form.</small></p>}
    </section>

    <section className="content-panel">
      <p className="eyebrow">Why it helps</p>
      <h2>Why add the badge?</h2>
      <ul className="guidance-list">
        <li><strong>Customers can check you.</strong> The badge links to a page that shows your contact details, services and areas in one place.</li>
        <li><strong>It helps people find you on Google.</strong> Links between your website and your listing help search engines connect your business with the local searches it appears for.</li>
        <li><strong>It is free and stays free.</strong> The badge does not mean an endorsement or a paid placement, and you can remove it at any time.</li>
      </ul>
    </section>
  </div>;
}
