import { ArrowRight, CalendarClock, ClipboardList, FileText, Info, Printer } from "lucide-react";
import { FindBuildersPanel } from "@/components/MoneyPageLinks";
import { useMemo, useState } from "react";
import { Link } from "wouter";
import CopyButton from "@/components/CopyButton";
import { FaqSection } from "@/components/HomeownerGuidance";
import { Breadcrumbs } from "@/components/SiteFrame";
import ToolJsonLd from "@/components/ToolJsonLd";
import type { Faq } from "@/data/serviceGuidance";
import {
  buildAcknowledgement,
  buildNotices,
  emptyNoticeInput,
  formatLongDate,
  getNoticeType,
  noticeMonths,
  noticeProblems,
  noticeTimeline,
  noticeTypes,
  type NoticeInput,
  type NoticeTypeId,
  parseDateInput,
  toDateInput,
} from "@/lib/partyWall";
import { metaForPath, SITE_ORIGIN, usePageMeta } from "@/lib/seo";
import { projectBriefHref } from "@/lib/projectBrief";
import "./FreeTools.css";

const PATH = "/party-wall-notice-generator/";

const faqs: Faq[] = [
  { question: "Is a party wall notice I write myself valid?", answer: "Yes. The Party Wall etc. Act 1996 does not require a surveyor to serve notice. A notice is valid if it is in writing, names the owners, describes the work clearly, gives the planned start date and is served on every affected owner. This generator follows the contents described in the GOV.UK guidance." },
  { question: "How do I serve a party wall notice?", answer: "Hand it to your neighbour in person, post it to their address, or send it by email if they have agreed in writing to receive notices that way. Keep a copy and a record of how and when you served it, and include the acknowledgement slip so they can reply." },
  { question: "Who do I need to serve notice on?", answer: "Every owner of the neighbouring property: freeholders, and leaseholders with more than a year left on their lease. A house next to flats can mean several notices. Each affected property gets its own notice." },
  { question: "What happens if my neighbour does not reply?", answer: "If they do not consent in writing within 14 days, a dispute is treated as having arisen. That does not mean an argument: surveyors are appointed to agree a party wall award setting out how the work is done. You can write again asking them to appoint a surveyor within 10 days, after which you can appoint one on their behalf." },
];

export default function PartyWallNoticeGenerator() {
  const [input, setInput] = useState<NoticeInput>(emptyNoticeInput);
  usePageMeta(metaForPath(PATH));

  const set = <K extends keyof NoticeInput>(key: K, value: NoticeInput[K]) => setInput((current) => ({ ...current, [key]: value }));
  const toggleType = (id: NoticeTypeId) => set("types", input.types.includes(id) ? input.types.filter((type) => type !== id) : [...input.types, id]);

  const serve = parseDateInput(input.serveDate);
  const timeline = serve ? noticeTimeline(serve, input.types) : undefined;
  const problems = useMemo(() => noticeProblems(input), [input]);
  const notices = useMemo(() => buildNotices(input), [input]);
  const acknowledgement = useMemo(() => buildAcknowledgement(input), [input]);
  const allText = [...notices.map((notice) => notice.text), acknowledgement].join("\n\n------------------------------\n\n");

  return (
    <div className="page wrap tool-page">
      <ToolJsonLd path={PATH} />
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Free tools", href: "/free-tools/" }, { label: "Party wall notice generator" }]} />
      <div className="page-heading">
        <p className="eyebrow">Free tool · England and Wales</p>
        <h1>Party wall notice generator.</h1>
        <p className="section-intro">Create the notice for your neighbour, with the right notice period and a reply slip, ready to print and sign. It takes about five minutes. Nothing you type leaves this page.</p>
      </div>

      <div className="tool-layout">
        <form className="form-card tool-form" onSubmit={(event) => event.preventDefault()} aria-label="Notice details">
          <fieldset>
            <legend>1. What work are you doing? Tick all that apply.</legend>
            <div className="tool-choice-list">
              {noticeTypes.map((type) => <label key={type.id} className={`tool-choice${input.types.includes(type.id) ? " is-selected" : ""}`}>
                <input type="checkbox" checked={input.types.includes(type.id)} onChange={() => toggleType(type.id)} />
                <strong>{type.label} <span className="tool-help">({type.months === 2 ? "2 months" : "1 month"} notice)</span></strong>
                <small>{type.hint}</small>
              </label>)}
            </div>
          </fieldset>

          <label className="form-field"><span>2. Describe the work</span>
            <textarea value={input.workDescription} onChange={(event) => set("workDescription", event.target.value)} placeholder="e.g. a single-storey rear extension, with a new side wall built up to our shared boundary and strip foundations about 1 metre deep" />
            <small>Plain words are fine. Say what is being built and which wall or boundary it affects.</small>
          </label>
          {input.types.includes("adjacent-excavation") && <div className="tool-form-row">
            <label className="form-field"><span>Foundation depth</span>
              <input value={input.excavationDepth} onChange={(event) => set("excavationDepth", event.target.value)} placeholder="e.g. 1.2 metres" />
            </label>
            <label className="check-row"><input type="checkbox" checked={input.underpin} onChange={(event) => set("underpin", event.target.checked)} /> <span>We plan to underpin or strengthen the neighbour's foundations</span></label>
          </div>}

          <fieldset>
            <legend>3. You (the building owner)</legend>
            <div className="tool-choice-list">
              <label className="form-field"><span>Full name of every owner</span><input value={input.ownerNames} onChange={(event) => set("ownerNames", event.target.value)} autoComplete="off" /></label>
              <label className="form-field"><span>Your address</span><input value={input.ownerAddress} onChange={(event) => set("ownerAddress", event.target.value)} autoComplete="off" /></label>
              <label className="form-field"><span>Address where the work is done <small>(if different)</small></span><input value={input.worksAddress} onChange={(event) => set("worksAddress", event.target.value)} autoComplete="off" /></label>
              <label className="form-field"><span>Phone or email for replies <small>(optional)</small></span><input value={input.ownerContact} onChange={(event) => set("ownerContact", event.target.value)} autoComplete="off" /></label>
            </div>
          </fieldset>

          <fieldset>
            <legend>4. Your neighbour</legend>
            <div className="tool-choice-list">
              <label className="form-field"><span>Full name of every owner</span><input value={input.neighbourNames} onChange={(event) => set("neighbourNames", event.target.value)} autoComplete="off" /><small>Check the Land Registry title if you are not sure. Serve a separate notice on each neighbouring property.</small></label>
              <label className="form-field"><span>Their address</span><input value={input.neighbourAddress} onChange={(event) => set("neighbourAddress", event.target.value)} autoComplete="off" /></label>
            </div>
          </fieldset>

          <fieldset>
            <legend>5. Dates</legend>
            <div className="tool-form-row">
              <label className="form-field"><span>Date you will serve the notice</span><input type="date" value={input.serveDate} onChange={(event) => set("serveDate", event.target.value)} /></label>
              <label className="form-field"><span>Date work will start</span><input type="date" value={input.startDate} min={timeline ? toDateInput(timeline.earliestStart) : undefined} onChange={(event) => set("startDate", event.target.value)} /></label>
            </div>
            <div className="tool-segmented">
              <button type="button" className="service-pill" onClick={() => set("serveDate", toDateInput(new Date()))}>Serve today</button>
              {timeline && <button type="button" className="service-pill" onClick={() => set("startDate", toDateInput(timeline.earliestStart))}>Start on the earliest date</button>}
            </div>
            <label className="check-row"><input type="checkbox" checked={input.drawingsEnclosed} onChange={(event) => set("drawingsEnclosed", event.target.checked)} /> <span>I will enclose drawings of the work (recommended)</span></label>
          </fieldset>
        </form>

        <section className="tool-result tool-no-print" aria-labelledby="pw-result-title" aria-live="polite">
          <p className="eyebrow"><CalendarClock size={14} aria-hidden="true" /> Your timetable</p>
          <h2 id="pw-result-title">{input.types.length ? `${input.types.length === 1 ? "1 notice" : `${input.types.length} notices`}, ${noticeMonths(input.types) === 2 ? "2 months'" : "1 month's"} notice` : "Tick the work you are doing"}</h2>
          {timeline ? <dl className="tool-dates">
            <div><dt>Notice served</dt><dd>{formatLongDate(timeline.serve)}</dd></div>
            <div><dt>Neighbour should reply by</dt><dd>{formatLongDate(timeline.replyBy)}</dd></div>
            <div><dt>Earliest start without their written agreement</dt><dd>{formatLongDate(timeline.earliestStart)}</dd></div>
            <div><dt>Notice lapses if work has not started</dt><dd>{formatLongDate(timeline.lapses)}</dd></div>
          </dl> : <p className="tool-help">Add the work and the date you will serve notice to see the key dates.</p>}
          {problems.length > 0 ? <ul className="tool-problems">{problems.map((problem) => <li key={problem}>{problem}</li>)}</ul> : <p><strong>Your notice is complete.</strong> Print it, sign it and serve it, keeping a copy.</p>}
          <div className="tool-actions">
            <button className="button button-full" type="button" onClick={() => window.print()} disabled={!notices.length}><Printer size={16} aria-hidden="true" /> Print or save as PDF</button>
            {notices.length > 0 && <CopyButton text={allText} label="Copy the notice text" />}
          </div>
          {timeline && <div className="tool-actions tool-next-step">
            <p className="eyebrow">Next step</p>
            <Link className="button button-outline button-full" href={projectBriefHref({ service: "extensions", scope: `Work next to a shared wall or boundary that needs party wall notice (${input.types.map((id) => getNoticeType(id)?.label.toLowerCase()).filter(Boolean).join(", ")}). Notice served ${formatLongDate(timeline.serve)}; earliest start without written agreement ${formatLongDate(timeline.earliestStart)}.` })}><ClipboardList size={16} aria-hidden="true" /> Turn this into a project brief</Link>
            <Link className="button button-outline button-full" href="/services/extensions/">See local extension builders <ArrowRight size={16} aria-hidden="true" /></Link>
          </div>}
          <div className="form-warning" role="note"><Info size={18} aria-hidden="true" /><p><strong>Not legal advice.</strong> This follows the GOV.UK guidance on the Party Wall etc. Act 1996. For complex work, or if your neighbour dissents, use a party wall surveyor.</p></div>
        </section>
      </div>

      {notices.length > 0 && <section aria-labelledby="pw-documents-title">
        <h2 id="pw-documents-title" className="tool-output-title tool-no-print"><FileText size={20} aria-hidden="true" /> Your notice{notices.length > 1 ? "s" : ""} and reply slip</h2>
        {notices.map((notice) => <pre key={notice.id} className="tool-document">{notice.text}</pre>)}
        <pre className="tool-document">{acknowledgement}</pre>
      </section>}

      <section className="tool-info" aria-labelledby="pw-how">
        <h2 id="pw-how">How to use your notice</h2>
        <ol>
          <li>Talk to your neighbour first and show them the drawings. A friendly conversation makes consent far more likely.</li>
          <li>Print the notice, sign it and attach the drawings. Make a copy for your records.</li>
          <li>Serve it on every owner of the neighbouring property, by hand or by post, together with the reply slip.</li>
          <li>Wait 14 days for a reply. Written consent ends the process. If they dissent or do not reply, appoint a party wall surveyor.</li>
          <li>Start work no earlier than the date on the notice, unless your neighbour agrees in writing to an earlier start.</li>
        </ol>
        <p>Read the full <Link href="/guides/party-wall-agreements/">party wall agreement guide</Link> for costs, timescales and what your neighbour can do, or the official <a href="https://www.gov.uk/guidance/party-wall-etc-act-1996-guidance" target="_blank" rel="noopener">GOV.UK party wall guidance</a>.</p>
      </section>
      <div className="tool-no-print"><FindBuildersPanel focus="extensions" showTrades /></div>
      <div className="tool-info tool-no-print"><FaqSection faqs={faqs} title="Party wall notice questions" pageUrl={new URL(PATH, SITE_ORIGIN).toString()} /></div>
    </div>
  );
}
