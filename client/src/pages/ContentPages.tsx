import { ArrowRight, CheckCircle2, Home, ClipboardList, LockKeyhole, Mail, SearchCheck, Send, ShieldCheck } from "lucide-react";
import { FormEvent, useState } from "react";
import { Link, useParams } from "wouter";
import { Breadcrumbs } from "@/components/SiteFrame";
import { LAST_LISTING_SWEEP } from "@/components/ProfileFitCheck";
import { builders, locations, services } from "@/data/catalog";
import { directoryProfileTotal } from "@/data/trades";
import { sendSiteMessage } from "@/lib/siteMessage";
import { usePageMeta } from "@/lib/seo";
import NotFound from "@/pages/NotFound";

const pages = {
  about: {
    label: "About",
    eyebrow: "Who runs Southampton Traders",
    title: "A local directory, made in Southampton.",
    description: "Southampton Traders is run by a Southampton local who grew up in the city and wanted one place where people can find a builder, plumber or other trade without wading through lead-generation sites.",
    icon: "about",
  },
  "how-it-works": {
    label: "How it works",
    eyebrow: "A clearer way to start",
    title: "Start with the work. Compare with care.",
    description: "Find researched builders, plumbers, electricians and locksmiths across Southampton and Hampshire. Filter by service and area, check the public records we found, read their reviews, then contact the business directly.",
    icon: "steps",
  },
  reviews: {
    label: "How we check listings",
    eyebrow: "Checks and reviews",
    title: "What we check before a business is listed.",
    description: "Every Southampton Traders profile is researched from public records such as Companies House and the Gas Safe, NICEIC and Master Locksmiths registers, and links to the business's customer reviews.",
    icon: "checks",
  },
  privacy: {
    label: "Privacy policy",
    eyebrow: "Privacy policy",
    title: "How we handle your information.",
    description: "What Southampton Traders collects, how forms are handled, how Google AdSense uses cookies to show ads on this site, and the choices you have.",
    icon: "privacy",
  },
  cookies: {
    label: "Cookies",
    eyebrow: "Cookies and advertising",
    title: "Cookies used on this site.",
    description: "Southampton Traders is free to use and is supported by advertising from Google AdSense. This page explains the cookies Google may set, the browser storage the site itself uses, and how to change your choices.",
    icon: "cookies",
  },
  terms: {
    label: "Terms of use",
    eyebrow: "Terms of use",
    title: "Using Southampton Traders.",
    description: "The rules for using this free directory of Southampton and Hampshire trades, what the listings are and are not, and how to report a problem.",
    icon: "steps",
  },
  contact: {
    label: "Contact",
    eyebrow: "Questions & feedback",
    title: "Get in touch.",
    description: "Questions, corrections or a business we should add? Send a message and it comes straight to the person who runs Southampton Traders.",
    icon: "contact",
  },
} as const;

type PageKey = keyof typeof pages;
const icons = { about: Home, steps: ClipboardList, checks: SearchCheck, privacy: LockKeyhole, cookies: ShieldCheck, contact: Mail };

export default function ContentPages() {
  const { slug } = useParams<{ slug: string }>();
  const page = pages[slug as PageKey];
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [sendError, setSendError] = useState("");
  usePageMeta({ title: `${page?.label ?? "Information"} | Southampton Traders`, description: page?.description ?? "Information about Southampton Traders and its directory.", path: `/${slug ?? "information"}/`, noindex: !page });
  if (!page) return <NotFound />;

  const Icon = icons[page.icon];
  const isPrivacy = slug === "privacy";
  const isReviews = slug === "reviews";
  const isContact = slug === "contact";
  const isHow = slug === "how-it-works";
  const isCookies = slug === "cookies";
  const isAbout = slug === "about";
  const isTerms = slug === "terms";
  const profileCount = directoryProfileTotal();
  const sendFeedback = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const text = (name: string) => String(data.get(name) ?? "").trim();
    setSendError("");
    setSending(true);
    try {
      await sendSiteMessage({ kind: "contact", name: text("name"), email: text("email"), subject: text("subject"), message: text("message"), honeypot: text("companyFax") });
      form.reset();
      setSubmitted(true);
    } catch (error) {
      setSendError(error instanceof Error ? error.message : "Your message could not be sent. Please try again later.");
    } finally {
      setSending(false);
    }
  };

  return <div className="page wrap narrow-page">
    <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: page.label }]} />
    <div className="page-heading content-page-heading">
      <span className="browse-icon"><Icon size={21} aria-hidden="true" /></span>
      <p className="eyebrow">{page.eyebrow}</p>
      <h1>{page.title}</h1>
      <p className="section-intro">{page.description}</p>
    </div>

    {isHow && <div className="step-list">
      <article><span>01</span><div><h2>Choose the work</h2><p>Filter across {services.length} listed categories: {services.map((service, index) => <span key={service.slug}>{index > 0 ? (index === services.length - 1 ? ", and " : ", ") : ""}{service.name}</span>)}.</p></div></article>
      <article><span>02</span><div><h2>Choose an area</h2><p>Explore {locations.length} launch areas: {locations.map((location, index) => <span key={location.slug}>{index > 0 ? (index === locations.length - 1 ? ", and " : ", ") : ""}{location.name}</span>)}. Each area has its own current listing count.</p></div></article>
      <article><span>03</span><div><h2>Compare the details</h2><p>Southampton Traders lists {profileCount} researched profiles, and we add more as each one is checked. Every profile is built from public sources, such as the business's own website, Companies House and trade registers, and shows short "at a glance" facts like Companies House status or Gas Safe, NICEIC or Master Locksmiths Association registration where a public record supports them. <Link href="/reviews/">See what we check</Link>.</p></div></article>
      <article><span>04</span><div><h2>Read their reviews</h2><p>Each profile links to the business's customer reviews on Google Maps and on review sites such as Which? Trusted Traders or Checkatrade where it has a page, so you read real reviews at the source.</p></div></article>
      <article><span>05</span><div><h2>Save profiles to compare</h2><p>Use “Save to shortlist” on a profile to collect a few options in this browser. No account is needed, and only the saved public profile IDs are stored locally.</p></div></article>
      <article><span>06</span><div><h2>Contact a business directly</h2><p>Call the number or visit the website on the profile. You deal with the business yourself: there is no middleman fee, and we never pass your details on. Spotted a mistake? Use "Report a profile detail" on the profile and it comes straight to us. Businesses can ask to be listed from the <Link href="/builder-area/">for builders page</Link>; every request is checked before anything is published.</p></div></article>
      <article><span>07</span><div><h2>Spot sponsored placements</h2><p>Some service searches show a clearly labelled Sponsored listing. This is a promotional placement, not a recommendation or verification badge. Payment for sponsored placement is not currently processed by this website.</p></div></article>
      <article><span>08</span><div><h2>Prepare a project brief</h2><p>Use the project brief tool to create a draft for your own use. It stays in page memory and is not submitted, sent or stored. Copy or print it only if you choose, then contact businesses yourself.</p></div></article>
      <div className="content-page-cta"><Link className="button" href="/locations/southampton/">Browse current profiles <ArrowRight size={16} /></Link><Link className="button button-outline" href="/project-brief/">Prepare a project brief <ArrowRight size={16} /></Link><Link className="text-link" href="/request-quote/">How to get quotes</Link></div>
    </div>}

    {isAbout && <section className="policy-content">
      <h2>Why this site exists</h2>
      <p>I grew up in Southampton and still live here. Finding a trusted tradesperson in the city usually means sorting through national lead-generation sites, paid placements and star ratings you can't check. I wanted a directory that helps people here find things easily: local businesses, their own contact details, and the public records you can check for yourself.</p>
      <h2>How it is run</h2>
      <ul className="guidance-list">
        <li><strong>Local, not national.</strong> The directory covers Southampton and nearby Hampshire towns only: Eastleigh, Hedge End, Winchester, Romsey, Totton, Fareham and the neighbourhoods in between.</li>
        <li><strong>Public records, not ratings.</strong> Every profile of the {profileCount} listed is built from public sources such as Companies House and the Gas Safe, NICEIC and Master Locksmiths registers. See <Link href="/reviews/">how we check listings</Link>.</li>
        <li><strong>No middleman.</strong> You contact businesses directly. We don't take a fee on jobs and never pass your details on.</li>
        <li><strong>Free for businesses.</strong> Listings are free. Any sponsored placement is clearly labelled and is not a recommendation.</li>
      </ul>
      <h2>Corrections and suggestions</h2>
      <p>Spotted something out of date, or know a good local business we've missed? <Link href="/contact/">Send a message</Link> and it comes straight to me. Businesses can <Link href="/claim-your-listing/">claim their listing</Link> to update details.</p>
      <div className="content-page-cta"><Link className="button" href="/locations/southampton/">Browse the directory <ArrowRight size={16} /></Link><Link className="button button-outline" href="/how-it-works/">How it works <ArrowRight size={16} /></Link></div>
    </section>}

    {isReviews && <section className="policy-content">
      <h2>What we check for every profile</h2>
      <ul className="guidance-list">
        <li><strong>The business is real and local.</strong> Its name, address or postcode district and the areas it covers come from its own website or a public directory, and each profile shows when it was researched.</li>
        <li><strong>Contact details are its own.</strong> Phone numbers and websites are taken from the business's own published sources, not from lead-generation sites that pass enquiries on for a fee.</li>
        <li><strong>Companies House.</strong> For limited companies we look up the company record and show "Companies House: active" and the incorporation year where the record supports it.</li>
        <li><strong>Every month.</strong> We re-check each listing for dead websites, invalid phone numbers and dissolved companies (last run {LAST_LISTING_SWEEP}).</li>
      </ul>
      <h2>Trade registers we check</h2>
      <ul className="guidance-list">
        <li><strong>Locksmiths:</strong> every locksmith listed was an approved company in the Master Locksmiths Association directory when we researched it, and the profile gives its MLA details.</li>
        <li><strong>Plumbers and heating engineers:</strong> Gas Safe registration, with the registration number where a public source gives one.</li>
        <li><strong>Electricians:</strong> NICEIC or NAPIT registration, which you can confirm on the Electrical Competent Person register.</li>
        <li><strong>Builders:</strong> Federation of Master Builders directory profiles, where the business has one.</li>
      </ul>
      <p>Registrations can lapse, so each profile links to the official register for you to confirm before work starts.</p>
      <h2>Customer reviews</h2><p>Every profile links to the business's customer reviews on Google Maps, and to its Which? Trusted Traders, Checkatrade or TrustATrader page where it has one. We don't copy star scores onto our pages: they change every day, and a score we can't check could mislead you. Read the newest and the lowest reviews, and how the business replied.</p>
      <h2>What we don't check</h2><p>We don't inspect work, check insurance certificates, hold payments or set prices, and a membership may have lapsed since we looked. Ask whether the business covers your postcode, takes jobs of your size and charges for travel or call-outs, and search the scheme's own register. Then get at least three written quotes, agree a written contract and confirm insurance before work starts. Our <Link href="/guides/checking-a-builder/">guide to checking a builder</Link> walks through each step.</p>
      <h2>Corrections and removals</h2><p>Every profile has a "Report a profile detail" button. Reports come straight to us, and we check them against public records before changing or removing a profile. Businesses can also <Link href="/claim-your-listing/">claim their listing</Link>.</p>
      <h2>Sponsored listings</h2><p>Sponsored listings are clearly labelled promotional placements. They are not a recommendation and do not mean extra checks were made.</p>
      <Link className="button" href="/locations/southampton/">Browse the directory <ArrowRight size={16} /></Link>
    </section>}

    {isPrivacy && <section className="policy-content">
      <div className="privacy-callout"><ShieldCheck size={20} aria-hidden="true" /><p><strong>Forms go to the site owner by email.</strong> The listing request form, the contact form and the "Report a profile detail" form send what you type to the website server, which emails it to the site owner through the Resend email service. Nothing is published, sent to listed businesses or saved in a database by this site. Email handling and retention by Resend are governed by Resend's own terms.</p></div>
      <h2>Information included in a listing request</h2><p>The form asks for your business name, contact name and email, an optional phone number and website, services and areas, a short business description, and your confirmation that you are authorized to submit it and may be contacted about the request. Do not include passwords, identity documents, customer details or confidential information. The owner reviews submissions; a request is not verification, endorsement or guaranteed inclusion.</p>
      <h2>Contact messages and profile reports</h2><p>The contact form sends your name, email, subject and message. A profile report sends the profile address, the reason you chose, any details you add and your email if you give one. The owner uses them only to reply and to correct the directory.</p>
      <h2>Saved shortlist</h2><p>If you save profiles for comparison, the site stores only their public business-profile IDs in local storage in your current browser. This shortlist is not sent to the server.</p>
      <h2>Project brief builder and free tools</h2><p>The project brief and the free calculators and generators work in page memory only; they are not saved or sent anywhere. Copying places text on your device clipboard only when you choose that button.</p>
      <h2>Advertising and Google AdSense</h2><p>Southampton Traders is free to use and shows ads served by Google AdSense. Third-party vendors, including Google, use cookies to serve ads based on a user's prior visits to this website or other websites. Google's use of advertising cookies enables it and its partners to serve ads to you based on your visit to this site and/or other sites on the Internet.</p>
      <p>You may opt out of personalised advertising by visiting Google's <a href="https://www.google.com/settings/ads" target="_blank" rel="noreferrer">Ads Settings</a>. You can also opt out of some third-party vendors' use of cookies for personalised advertising at <a href="https://www.aboutads.info/choices/" target="_blank" rel="noreferrer">www.aboutads.info</a> or <a href="https://www.youronlinechoices.eu/" target="_blank" rel="noreferrer">www.youronlinechoices.eu</a>. Read how Google uses information from sites that use its services at <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noreferrer">policies.google.com/technologies/partner-sites</a>.</p>
      <p>Visitors in the UK, the EEA and Switzerland are asked for consent through Google's consent message before personalised ads or advertising cookies are used. If you decline, Google may still show non-personalised or limited ads, which use cookies only for purposes such as frequency capping, aggregated reporting and fraud prevention. You can change your choice at any time from the privacy and cookie settings link that Google shows on the page. See the <Link href="/cookies/">cookies page</Link> for more detail.</p>
      <h2>Security and server logs</h2><p>To limit automated messages, the server temporarily uses the connecting IP address in an in-memory rate limit; it is not stored with what you send. The site does not currently run its own analytics. Our hosting and content-delivery provider (Cloudflare) processes standard technical request data, such as IP address, browser type and the page requested, to deliver and protect the site.</p>
      <h2>Directory decisions</h2><p>Submitting a request does not guarantee that a business will be listed. The site owner reviews the information before making any directory change.</p>
      <h2>Your rights and contact</h2><p>Under UK data protection law you can ask what personal information we hold about you, ask us to correct or delete it, or object to how it is used. Southampton Traders is run by an individual based in Southampton. To make a request or ask a question about this policy, use the <Link href="/contact/">contact page</Link>. You can also complain to the Information Commissioner's Office at <a href="https://ico.org.uk/" target="_blank" rel="noreferrer">ico.org.uk</a>.</p>
      <p>This policy was last updated on 19 December 2026.</p>
    </section>}

    {isCookies && <section className="policy-content">
      <h2>Advertising cookies (Google AdSense)</h2><p>This site uses Google AdSense to show ads, which pays for running the directory. Google and its partners may use cookies and similar technologies to show ads, limit how often you see the same ad, measure ad performance and detect fraud. Where you agree, they may also use them to show ads based on your visits to this and other websites.</p>
      <p>Visitors in the UK, the EEA and Switzerland see Google's consent message on their first visit and can accept, decline or manage options. Personalised advertising cookies are only used if you consent. You can change your choice later from the privacy and cookie settings link that Google shows on the page.</p>
      <p>To learn more or opt out of personalised ads, visit <a href="https://www.google.com/settings/ads" target="_blank" rel="noreferrer">Google Ads Settings</a>, read <a href="https://policies.google.com/technologies/ads" target="_blank" rel="noreferrer">how Google uses cookies in advertising</a> and <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noreferrer">how Google uses information from sites that use its services</a>, or use <a href="https://www.youronlinechoices.eu/" target="_blank" rel="noreferrer">www.youronlinechoices.eu</a>.</p>
      <h2>Storage the site itself uses</h2><p>If you use "Save to shortlist", the site keeps the IDs of the public profiles you saved in your browser's local storage so the shortlist works when you come back. It is never sent to our server, and you can clear it by emptying the shortlist or your browser storage. The site sets no cookies of its own and does not currently run any analytics.</p>
      <h2>Managing cookies in your browser</h2><p>Most browsers let you block or delete cookies in their settings. Blocking all cookies may stop some parts of websites working, but this directory, its search and its free tools work without them.</p>
      <p>See the <Link href="/privacy/">privacy policy</Link> for how forms and personal information are handled. Last updated 19 December 2026.</p>
    </section>}

    {isTerms && <section className="policy-content">
      <h2>What this site is</h2><p>Southampton Traders is a free directory of builders and other trades working in Southampton and South Hampshire. Profiles are compiled from public sources, such as each business's own website, Companies House and trade registers. A listing is not a recommendation, endorsement, guarantee or verification of insurance, quality or price.</p>
      <h2>Your own checks</h2><p>You choose and contract with a business yourself. Before hiring anyone, confirm their details, insurance and memberships, get written quotes and agree a written contract. Our <Link href="/guides/checking-a-builder/">guide to checking a builder</Link> explains how. We are not a party to any agreement between you and a business and are not responsible for work they carry out.</p>
      <h2>Accuracy</h2><p>We re-check listings each month, but public details change. If something is wrong, use "Report a profile detail" on the profile or the <Link href="/contact/">contact page</Link> and we will check and correct it. Businesses can <Link href="/claim-your-listing/">claim their listing</Link> or ask to be removed.</p>
      <h2>Free tools and guides</h2><p>Cost calculators and guides give general information for planning only. Prices are estimates, not quotes, and guides are not legal, planning or financial advice.</p>
      <h2>Advertising and sponsored listings</h2><p>The site shows ads from Google AdSense and may show clearly labelled sponsored listings. Ads and sponsored placements are not recommendations. See the <Link href="/privacy/">privacy policy</Link> and <Link href="/cookies/">cookies page</Link>.</p>
      <h2>Acceptable use</h2><p>Do not copy the directory in bulk, submit false information, or use the forms to send spam. We may decline or remove any listing or submission.</p>
      <h2>Changes</h2><p>We may update these terms. The current version is always on this page. Last updated 19 December 2026.</p>
    </section>}

    {isContact && <section className="policy-content">
      <div className="privacy-callout"><Mail size={20} aria-hidden="true" /><p><strong>Your message is emailed to the site owner.</strong> We reply to the email you give. To correct a listing, the "Report a profile detail" button on that profile is quickest. Businesses wanting a listing can use the <Link href="/builder-area/">listing request form</Link>.</p></div>
      {submitted ? <div className="confirmation-card" role="status"><CheckCircle2 size={25} aria-hidden="true" /><div><h2>Message sent</h2><p>Thanks for getting in touch. We'll reply to the email address you gave.</p></div></div> : <form className="form-card" onSubmit={sendFeedback}>
        <div className="form-row"><label className="form-field"><span>Your name <b>*</b></span><input name="name" required minLength={2} maxLength={100} autoComplete="name" /></label><label className="form-field"><span>Your email <b>*</b></span><input name="email" type="email" required maxLength={254} autoComplete="email" /></label></div>
        <label className="form-field"><span>Subject <b>*</b></span><input name="subject" required minLength={2} maxLength={120} /></label>
        <label className="form-field"><span>Message <b>*</b></span><textarea name="message" required minLength={10} maxLength={2000} rows={5} /></label>
        <div className="honeypot" aria-hidden="true"><label htmlFor="contact-company-fax">Leave this field blank</label><input id="contact-company-fax" name="companyFax" tabIndex={-1} autoComplete="off" /></div>
        {sendError && <p className="form-error" role="alert">{sendError}</p>}
        <button className="button" type="submit" disabled={sending}>{sending ? "Sending…" : "Send message"} <Send size={16} aria-hidden="true" /></button>
        <p className="form-privacy-note">Handled as described in the <Link href="/privacy/">privacy information</Link>.</p>
      </form>}
    </section>}
  </div>;
}
