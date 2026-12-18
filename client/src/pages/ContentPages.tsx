import { ArrowRight, CheckCircle2, Home, ClipboardList, LockKeyhole, Mail, SearchCheck, Send, ShieldCheck } from "lucide-react";
import { FormEvent, useState } from "react";
import { Link, useParams } from "wouter";
import { Breadcrumbs } from "@/components/SiteFrame";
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
    label: "Privacy information",
    eyebrow: "Privacy information",
    title: "How directory requests are handled.",
    description: "Listing requests, contact messages and profile reports are emailed to the site owner. Nothing you type into a form is published or passed to a listed business.",
    icon: "privacy",
  },
  cookies: {
    label: "Cookies",
    eyebrow: "Analytics and storage",
    title: "Page analytics may be active; forms stay private.",
    description: "The hosting platform currently enables Umami and Plausible analytics, including a contact-click event that records only whether a phone or company-website link was clicked.",
    icon: "cookies",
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
  usePageMeta({ title: `${page?.label ?? "Information"} | Southampton Traders`, description: page?.description ?? "Information about Southampton Traders and its directory.", path: `/${slug ?? "information"}/`, noindex: slug !== "how-it-works" && slug !== "reviews" && slug !== "about" });
  if (!page) return <NotFound />;

  const Icon = icons[page.icon];
  const isPrivacy = slug === "privacy";
  const isReviews = slug === "reviews";
  const isContact = slug === "contact";
  const isHow = slug === "how-it-works";
  const isCookies = slug === "cookies";
  const isAbout = slug === "about";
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
      <h2>What stays with you</h2><p>We don't inspect work, hold payments or set prices, so get at least three written quotes, agree a written contract and confirm insurance before work starts. Our <Link href="/guides/checking-a-builder/">guide to checking a builder</Link> walks through each step.</p>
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
      <h2>Security and analytics</h2><p>To limit automated messages, the server temporarily uses the connecting IP address in an in-memory rate limit; it is not stored with what you send. Form values are not sent to the configured Umami or Plausible analytics. The site records a contact-click event when a listed phone or company-website link is clicked; it sends only the click type, not a business name, phone number or form value. Standard hosting or CDN request logs may also process technical request data, including network information. See the <Link href="/cookies/">cookie information page</Link> for analytics-provider details.</p>
      <h2>Directory decisions</h2><p>Submitting a request does not guarantee that a business will be listed. The site owner reviews the information before making any directory change.</p>
    </section>}

    {isCookies && <section className="policy-content">
      <h2>Platform analytics</h2><p>This project currently has platform site analytics enabled. The hosting platform injects Umami and Plausible scripts to report site usage. These services may process page paths, referrals, browser or device categories, approximate region and engagement. Their network requests carry IP addresses; provider privacy notices describe how those are handled. The site also sends a “Contact Click” event to Plausible with one property indicating whether a listed phone link or company-website link was clicked. It does not include a builder name, phone number, email address, project description, credentials or other form values in that event. Clicks indicate an attempted contact hand-off, not a completed call, visit or lead. The site has no custom search, profile-view or quote-submission analytics events.</p>
      <p>Read the providers’ notices: <a href="https://umami.is/privacy" target="_blank" rel="noreferrer">Umami privacy notice</a> and <a href="https://plausible.io/data-policy" target="_blank" rel="noreferrer">Plausible data policy</a>. The owner can change the platform analytics setting. Hosting and CDN logs may still process standard technical request information.</p>
      <h2>Cookies and advertising</h2><p>The directory does not configure advertising pixels. Sponsored listings are on-site promotional placements; this website does not currently process payment for them. The analytics providers describe cookieless analytics, but this notice does not claim that all platform or CDN technical storage or request processing is disabled. Review the provider notices and current platform setting before changing analytics or adding new tracking.</p>
      <h2>Future changes</h2><p>If additional analytics, non-essential cookies or tracking are added later, the owner should review the purpose, provider, consent requirements, retention, privacy notice and cookie controls before launch.</p>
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
