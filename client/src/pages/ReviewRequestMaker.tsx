import { ArrowRight, Info, Mail, MessageCircle, MessageSquare, Star } from "lucide-react";
import { useMemo, useState } from "react";
import { Link } from "wouter";
import CopyButton from "@/components/CopyButton";
import { FaqSection } from "@/components/HomeownerGuidance";
import { Breadcrumbs } from "@/components/SiteFrame";
import ToolJsonLd from "@/components/ToolJsonLd";
import type { Faq } from "@/data/serviceGuidance";
import { buildMessages, emptyReviewInput, mailtoLink, normaliseReviewLink, type ReviewInput, smsLink, type Tone, whatsappLink } from "@/lib/reviewRequest";
import { metaForPath, SITE_ORIGIN, usePageMeta } from "@/lib/seo";
import "./FreeTools.css";

const PATH = "/review-request-message-maker/";

const faqs: Faq[] = [
  { question: "How do I get my Google review link?", answer: "Sign in to your Google Business Profile (search for your business name on Google while signed in, or use Google Maps). Choose \"Ask for reviews\" or \"Get more reviews\", then copy the short link it gives you. Paste it into this tool." },
  { question: "When is the best time to ask for a review?", answer: "Within a day or two of finishing the job, while the customer is pleased and the work is fresh in their mind. A text usually gets a quicker reply than an email. If they do not respond, one polite reminder after about a week is plenty." },
  { question: "Can I offer a discount for a review?", answer: "No. Google's policies do not allow offering incentives for reviews, or asking only happy customers in a way that filters out others. UK consumer law also prohibits fake reviews. Ask every customer and let them say what they think." },
  { question: "Does this tool send the messages?", answer: "No. It writes the message, and the buttons open your own texting, WhatsApp or email app with the message filled in. Nothing is sent or saved by Southampton Traders." },
];

export default function ReviewRequestMaker() {
  const [input, setInput] = useState<ReviewInput>(emptyReviewInput);
  usePageMeta(metaForPath(PATH));
  const set = <K extends keyof ReviewInput>(key: K, value: ReviewInput[K]) => setInput((current) => ({ ...current, [key]: value }));
  const messages = useMemo(() => buildMessages(input), [input]);
  const linkOk = Boolean(normaliseReviewLink(input.reviewLink));

  return (
    <div className="page wrap tool-page">
      <ToolJsonLd path={PATH} />
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Free tools", href: "/free-tools/" }, { label: "Review request message maker" }]} />
      <div className="page-heading">
        <p className="eyebrow">Free tool · For builders and trades</p>
        <h1>Get more Google reviews: free review request messages.</h1>
        <p className="section-intro">Write a polite text, WhatsApp or email asking a customer for a review, with your review link in it, then send it from your own phone in one tap. Nothing is sent or saved by this site.</p>
      </div>

      <div className="tool-layout">
        <form className="form-card tool-form" onSubmit={(event) => event.preventDefault()} aria-label="Message details">
          <div className="tool-form-row">
            <label className="form-field"><span>Business name</span><input value={input.businessName} onChange={(event) => set("businessName", event.target.value)} /></label>
            <label className="form-field"><span>Your first name <small>(optional)</small></span><input value={input.senderName} onChange={(event) => set("senderName", event.target.value)} /></label>
            <label className="form-field"><span>Customer's first name</span><input value={input.customerName} onChange={(event) => set("customerName", event.target.value)} autoComplete="off" /></label>
            <label className="form-field"><span>The job <small>(optional)</small></span><input value={input.job} onChange={(event) => set("job", event.target.value)} placeholder="e.g. new kitchen" /></label>
          </div>
          <label className="form-field"><span>Your review link</span>
            <input value={input.reviewLink} onChange={(event) => set("reviewLink", event.target.value)} placeholder="https://g.page/r/..." inputMode="url" />
            <small>{input.reviewLink && !linkOk ? "That does not look like a web address. Copy the full link from your Google Business Profile." : "From your Google Business Profile: \"Ask for reviews\". See the questions below if you are not sure."}</small>
          </label>
          <fieldset>
            <legend>Tone</legend>
            <div className="tool-segmented" role="radiogroup" aria-label="Tone">
              {(["friendly", "formal"] as Tone[]).map((tone) => <button key={tone} type="button" role="radio" aria-checked={input.tone === tone} className={`service-pill${input.tone === tone ? " is-active" : ""}`} onClick={() => set("tone", tone)}>{tone === "friendly" ? "Friendly" : "Formal"}</button>)}
            </div>
          </fieldset>
        </form>

        <section className="tool-result" aria-labelledby="rr-result-title" aria-live="polite">
          <p className="eyebrow"><Star size={14} aria-hidden="true" /> Your messages</p>
          <h2 id="rr-result-title">Text or WhatsApp</h2>
          <pre className="tool-document">{messages.sms}</pre>
          <div className="tool-actions">
            <a className="button button-full" href={smsLink(messages.sms)}><MessageSquare size={16} aria-hidden="true" /> Open in Messages</a>
            <a className="button button-outline button-full" href={whatsappLink(messages.sms)} target="_blank" rel="noopener"><MessageCircle size={16} aria-hidden="true" /> Open in WhatsApp</a>
            <CopyButton text={messages.sms} label="Copy the text" />
          </div>
          <h3>Email</h3>
          <p><strong>{messages.emailSubject}</strong></p>
          <pre className="tool-document">{messages.emailBody}</pre>
          <div className="tool-actions">
            <a className="button button-outline button-full" href={mailtoLink(messages.emailSubject, messages.emailBody)}><Mail size={16} aria-hidden="true" /> Open in email</a>
            <CopyButton text={messages.emailBody} label="Copy the email" />
          </div>
          <h3>Reminder, about a week later</h3>
          <pre className="tool-document">{messages.reminder}</pre>
          <CopyButton text={messages.reminder} label="Copy the reminder" />
          <div className="form-warning" role="note"><Info size={18} aria-hidden="true" /><p><strong>Ask every customer, and never offer a reward.</strong> Google does not allow incentives for reviews, and fake reviews are illegal in the UK.</p></div>
        </section>
      </div>

      <section className="tool-info" aria-labelledby="rr-more">
        <h2 id="rr-more">Why reviews matter for a trades business</h2>
        <p>Homeowners choosing a builder look at reviews before they call, and Google takes the number and quality of reviews into account when it ranks local businesses in the map results. A steady habit of asking every customer at the end of each job builds up reviews faster than any one-off push.</p>
        <ul>
          <li>Ask within a day or two of finishing, by text if you can.</li>
          <li>Reply to every review, good or bad, politely and briefly.</li>
          <li>Make the most of your other free tools: send a tidy <Link href="/quote-and-invoice-maker/">quote or invoice</Link>, and check your listing with the <Link href="/google-search-preview-tool/">Google search preview tool</Link>.</li>
        </ul>
        <p><Link className="button button-outline" href="/free-tools/">See all free tools <ArrowRight size={16} aria-hidden="true" /></Link></p>
      </section>
      <div className="tool-info tool-no-print"><FaqSection faqs={faqs} title="Review request questions" pageUrl={new URL(PATH, SITE_ORIGIN).toString()} /></div>
    </div>
  );
}
