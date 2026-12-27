import { ArrowRight, CheckCircle2, Info, Search, Wand2, XCircle } from "lucide-react";
import { useMemo, useState } from "react";
import { Link } from "wouter";
import CopyButton from "@/components/CopyButton";
import { FaqSection } from "@/components/HomeownerGuidance";
import { Breadcrumbs } from "@/components/SiteFrame";
import ToolJsonLd from "@/components/ToolJsonLd";
import type { Faq } from "@/data/serviceGuidance";
import { metaForPath, SITE_ORIGIN, usePageMeta } from "@/lib/seo";
import { checkSnippet, DESCRIPTION_MAX, displayUrl, type SnippetInput, snippetScore, suggestDescription, suggestTitle, TITLE_MAX, truncateForPreview } from "@/lib/snippetCheck";
import "./FreeTools.css";

const PATH = "/google-search-preview-tool/";

const faqs: Faq[] = [
  { question: "Where do I change my page title and description?", answer: "In your website builder's SEO or page settings. In WordPress it is usually in the SEO plugin box under the page editor; in Wix, Squarespace and GoDaddy look for \"SEO\" or \"Search engine listing\" in the page settings. On a Google Business Profile, the equivalent is your business name, category and description." },
  { question: "Why does Google show a different title from mine?", answer: "Google rewrites titles and descriptions when it thinks another wording fits the search better, often when the original is too long, vague or stuffed with keywords. A clear, accurate title of 60 characters or fewer is the one most likely to be shown as written." },
  { question: "How long until Google shows my new title?", answer: "Usually a few days to a few weeks, once Google next crawls the page. You can ask Google to recrawl it sooner with the URL Inspection tool in Google Search Console." },
  { question: "Is my information sent anywhere?", answer: "No. The checks run in your browser and nothing you type is sent or saved." },
];

const empty: SnippetInput = { title: "", description: "", url: "", businessName: "", town: "", trade: "" };

export default function GoogleSearchPreviewTool() {
  const [input, setInput] = useState<SnippetInput>(empty);
  const [phone, setPhone] = useState("");
  usePageMeta(metaForPath(PATH));
  const set = <K extends keyof SnippetInput>(key: K, value: SnippetInput[K]) => setInput((current) => ({ ...current, [key]: value }));

  const checks = useMemo(() => checkSnippet(input), [input]);
  const score = snippetScore(checks);
  const started = Boolean(input.title.trim() || input.description.trim());
  const titleSuggestion = suggestTitle(input);
  const descriptionSuggestion = suggestDescription(input, phone);
  const failing = checks.filter((check) => !check.pass);

  return (
    <div className="page wrap tool-page">
      <ToolJsonLd path={PATH} />
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Free tools", href: "/free-tools/" }, { label: "Google search preview tool" }]} />
      <div className="page-heading">
        <p className="eyebrow">Free tool · For builders and trades</p>
        <h1>See how your business looks in Google.</h1>
        <p className="section-intro">Paste your website's page title and description to preview your Google search result, get a score and see exactly what to fix to win more clicks. Nothing is sent or saved.</p>
      </div>

      <div className="tool-layout">
        <form className="form-card tool-form" onSubmit={(event) => event.preventDefault()} aria-label="Your search listing">
          <fieldset>
            <legend>1. About your business</legend>
            <div className="tool-form-row">
              <label className="form-field"><span>Business name</span><input value={input.businessName} onChange={(event) => set("businessName", event.target.value)} /></label>
              <label className="form-field"><span>Your trade</span><input value={input.trade} onChange={(event) => set("trade", event.target.value)} placeholder="e.g. roofer" /></label>
              <label className="form-field"><span>Main town you work in</span><input value={input.town} onChange={(event) => set("town", event.target.value)} placeholder="e.g. Eastleigh" /></label>
              <label className="form-field"><span>Phone <small>(for suggestions)</small></span><input value={phone} onChange={(event) => setPhone(event.target.value)} inputMode="tel" /></label>
            </div>
          </fieldset>
          <fieldset>
            <legend>2. Your page as it is now</legend>
            <div className="tool-choice-list">
              <label className="form-field"><span>Page title <span className={`tool-counter${input.title.length > TITLE_MAX ? " is-over" : ""}`}>{input.title.length}/{TITLE_MAX}</span></span><input value={input.title} onChange={(event) => set("title", event.target.value)} placeholder="The text in your browser tab, e.g. Home | Smith Roofing" /></label>
              <label className="form-field"><span>Meta description <span className={`tool-counter${input.description.length > DESCRIPTION_MAX ? " is-over" : ""}`}>{input.description.length}/{DESCRIPTION_MAX}</span></span><textarea value={input.description} onChange={(event) => set("description", event.target.value)} placeholder="The grey text under your link in Google" /></label>
              <label className="form-field"><span>Page address <small>(optional)</small></span><input value={input.url} onChange={(event) => set("url", event.target.value)} placeholder="smithroofing.co.uk" inputMode="url" /></label>
            </div>
            <small className="tool-help">Not sure what yours are? Search Google for your business name and copy the blue title and grey text, or look in your website builder's SEO settings.</small>
          </fieldset>
        </form>

        <section className="tool-result" aria-labelledby="gs-result-title" aria-live="polite">
          <p className="eyebrow"><Search size={14} aria-hidden="true" /> Google preview</p>
          <div className="tool-serp">
            <span className="tool-serp-site">{input.businessName || "Your business"}</span>
            <span className="tool-serp-url">{displayUrl(input.url)}</span>
            <span className="tool-serp-title">{truncateForPreview(input.title || titleSuggestion, TITLE_MAX)}</span>
            <span className="tool-serp-desc">{truncateForPreview(input.description || descriptionSuggestion, DESCRIPTION_MAX)}</span>
          </div>
          {started ? <>
            <h2 id="gs-result-title"><span className="tool-score">{score}</span> / 100</h2>
            <p>{score >= 85 ? "A strong listing. Keep it accurate and up to date." : score >= 60 ? "A decent start. Fix the points below to stand out." : "There is a lot to gain here. Start with the first fixes below."}</p>
            <ul className="tool-checks">{checks.map((check) => <li key={check.id} className={check.pass ? "is-pass" : "is-warn"}>
              {check.pass ? <CheckCircle2 size={16} aria-label="Pass" /> : <XCircle size={16} aria-label="Fix" />}
              <span>{check.label}{!check.pass && check.fix ? <><br /><span className="tool-help">{check.fix}</span></> : null}</span>
            </li>)}</ul>
          </> : <p id="gs-result-title" className="tool-help">Enter your title and description to get a score. Until then, the preview shows a suggested listing.</p>}

          <h3><Wand2 size={16} aria-hidden="true" /> Suggested listing</h3>
          <p className="tool-help">A starting point. Edit it so every word is true for your business.</p>
          <p><strong>{titleSuggestion}</strong></p>
          <p>{descriptionSuggestion}</p>
          <div className="tool-actions">
            <CopyButton text={titleSuggestion} label="Copy suggested title" />
            <CopyButton text={descriptionSuggestion} label="Copy suggested description" />
          </div>
          {started && failing.length === 0 && <p className="tool-copy-done">Everything checks out.</p>}
          <div className="form-warning" role="note"><Info size={18} aria-hidden="true" /><p><strong>Google decides what it shows.</strong> It can rewrite titles and descriptions. These checks cover what you control.</p></div>
        </section>
      </div>

      <section className="tool-info" aria-labelledby="gs-more">
        <h2 id="gs-more">What makes a trades business get clicked in Google</h2>
        <ul>
          <li><strong>Trade and town first.</strong> Most people search for something like "roofer Eastleigh". When your title matches, Google shows those words in bold.</li>
          <li><strong>A reason to click.</strong> Free quotes, a phone number, years in business or the areas you cover. Only claim what is true.</li>
          <li><strong>One page per service.</strong> A separate page for each main service, such as extensions or loft conversions, can rank for each search instead of one page trying to rank for everything.</li>
          <li><strong>Be listed where homeowners look.</strong> Directory profiles, such as a Southampton Traders listing, give you another chance to appear for your business name.</li>
        </ul>
        <p><Link className="button button-outline" href="/builder-area/">Request a listing <ArrowRight size={16} aria-hidden="true" /></Link></p>
      </section>
      <div className="tool-info tool-no-print"><FaqSection faqs={faqs} title="Google listing questions" pageUrl={new URL(PATH, SITE_ORIGIN).toString()} /></div>
    </div>
  );
}
