import { ArrowRight, CalendarClock, ClipboardList, FileText, Info, MailWarning, Printer } from "lucide-react";
import { FindBuildersPanel } from "@/components/MoneyPageLinks";
import { useEffect, useMemo, useState } from "react";
import { flushSync } from "react-dom";
import { Link } from "wouter";
import CopyButton from "@/components/CopyButton";
import { FaqSection } from "@/components/HomeownerGuidance";
import { Breadcrumbs } from "@/components/SiteFrame";
import ToolJsonLd from "@/components/ToolJsonLd";
import type { Faq } from "@/data/serviceGuidance";
import {
  buildAcknowledgement,
  buildFollowUp,
  buildNotices,
  emptyFollowUp,
  emptyNoticeInput,
  followUpDates,
  type FollowUpInput,
  followUpProblems,
  formatLongDate,
  getNoticeType,
  needsConsent,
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
  { question: "What happens if my neighbour does not reply?", answer: "It depends on the notice. For work to a shared wall, or digging near their building, no written consent within 14 days means a dispute is treated as having arisen. That does not mean an argument: surveyors are appointed to agree a party wall award setting out how the work is done. You can write again asking them to appoint a surveyor within 10 days, after which you can appoint one on their behalf. For a new wall built wholly on your own land, you do not need their consent, so you can start once the one month notice has passed unless they object." },
];

export default function PartyWallNoticeGenerator() {
  const [input, setInput] = useState<NoticeInput>(emptyNoticeInput);
  const [followUp, setFollowUp] = useState<FollowUpInput>(emptyFollowUp);
  const [printing, setPrinting] = useState<"notice" | "follow-up">("notice");
  usePageMeta(metaForPath(PATH));

  // The page holds two sets of documents. Print only the one asked for, then go back to the notice.
  useEffect(() => {
    const reset = () => setPrinting("notice");
    window.addEventListener("afterprint", reset);
    return () => window.removeEventListener("afterprint", reset);
  }, []);
  const print = (what: "notice" | "follow-up") => {
    flushSync(() => setPrinting(what));
    window.print();
  };

  const set = <K extends keyof NoticeInput>(key: K, value: NoticeInput[K]) => setInput((current) => ({ ...current, [key]: value }));
  const toggleType = (id: NoticeTypeId) => set("types", input.types.includes(id) ? input.types.filter((type) => type !== id) : [...input.types, id]);

  const serve = parseDateInput(input.serveDate);
  const timeline = serve ? noticeTimeline(serve, input.types) : undefined;
  const problems = useMemo(() => noticeProblems(input), [input]);
  const notices = useMemo(() => buildNotices(input), [input]);
  const acknowledgement = useMemo(() => buildAcknowledgement(input), [input]);
  const consentNeeded = input.types.some(needsConsent);
  const wallOnly = input.types.length > 0 && !consentNeeded;
  const followUpText = useMemo(() => buildFollowUp(input, followUp), [input, followUp]);
  const followUpIssues = useMemo(() => followUpProblems(input, followUp), [input, followUp]);
  const { earliest: followUpFrom, appointBy } = followUpDates(input, followUp);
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
            <label className="check-row"><input type="checkbox" checked={input.drawingsEnclosed} onChange={(event) => set("drawingsEnclosed", event.target.checked)} /> <span>I will enclose drawings of the work ({input.types.includes("adjacent-excavation") ? "plans and sections are required for an excavation notice" : "recommended"})</span></label>
          </fieldset>
        </form>

        <section className="tool-result tool-no-print" aria-labelledby="pw-result-title" aria-live="polite">
          <p className="eyebrow"><CalendarClock size={14} aria-hidden="true" /> Your timetable</p>
          <h2 id="pw-result-title">{input.types.length ? `${input.types.length === 1 ? "1 notice" : `${input.types.length} notices`}, ${noticeMonths(input.types) === 2 ? "2 months'" : "1 month's"} notice` : "Tick the work you are doing"}</h2>
          {timeline ? <dl className="tool-dates">
            <div><dt>Notice served</dt><dd>{formatLongDate(timeline.serve)}</dd></div>
            <div><dt>{wallOnly ? "Ask your neighbour to reply by" : "Neighbour should reply by"}</dt><dd>{formatLongDate(timeline.replyBy)}</dd></div>
            <div><dt>Notice period ends</dt><dd>{formatLongDate(timeline.earliestStart)}</dd></div>
            <div><dt>Notice lapses if work has not started</dt><dd>{formatLongDate(timeline.lapses)}</dd></div>
          </dl> : <p className="tool-help">Add the work and the date you will serve notice to see the key dates.</p>}
          {problems.length > 0 ? <ul className="tool-problems">{problems.map((problem) => <li key={problem}>{problem}</li>)}</ul> : <p><strong>Your notice is complete.</strong> Print it, sign it and serve it, keeping a copy.</p>}
          <div className="tool-actions">
            <button className="button button-full" type="button" onClick={() => print("notice")} disabled={!notices.length}><Printer size={16} aria-hidden="true" /> Print or save as PDF</button>
            {notices.length > 0 && <CopyButton text={allText} label="Copy the notice text" />}
          </div>
          {timeline && <div className="tool-actions tool-next-step">
            <p className="eyebrow">Next step</p>
            <Link className="button button-outline button-full" href={projectBriefHref({ service: "extensions", scope: `Work next to a shared wall or boundary that needs party wall notice (${input.types.map((id) => getNoticeType(id)?.label.toLowerCase()).filter(Boolean).join(", ")}). Notice served ${formatLongDate(timeline.serve)}; notice period ends ${formatLongDate(timeline.earliestStart)}.` })}><ClipboardList size={16} aria-hidden="true" /> Turn this into a project brief</Link>
            <Link className="button button-outline button-full" href="/services/extensions/">See local extension builders <ArrowRight size={16} aria-hidden="true" /></Link>
          </div>}
          <div className="form-warning" role="note"><Info size={18} aria-hidden="true" /><p><strong>Not legal advice.</strong> This follows the GOV.UK guidance on the Party Wall etc. Act 1996. For complex work, or if your neighbour dissents, use a party wall surveyor.</p></div>
        </section>
      </div>

      {notices.length > 0 && <section aria-labelledby="pw-documents-title" className={printing === "notice" ? undefined : "tool-no-print"}>
        <h2 id="pw-documents-title" className="tool-output-title tool-no-print"><FileText size={20} aria-hidden="true" /> Your notice{notices.length > 1 ? "s" : ""} and reply slip</h2>
        {notices.map((notice) => <pre key={notice.id} className="tool-document">{notice.text}</pre>)}
        <pre className="tool-document">{acknowledgement}</pre>
      </section>}

      {consentNeeded && <section aria-labelledby="pw-follow-up-title" className={printing === "follow-up" ? undefined : "tool-no-print"}>
        <h2 id="pw-follow-up-title" className="tool-output-title tool-no-print"><MailWarning size={20} aria-hidden="true" /> No reply after 14 days?</h2>
        <p className="section-intro tool-no-print">Use this follow-up letter to ask your neighbour to appoint a surveyor within 10 days.{followUpFrom ? ` For a notice served on the date above, the first day you can send it is ${formatLongDate(followUpFrom)}.` : ""} It uses the names, addresses and notice date you entered above.</p>
        <div className="form-card tool-form tool-no-print">
          <fieldset>
            <legend>Which surveyor?</legend>
            <div className="tool-choice-list">
              {([["agreed", "One surveyor for both of us", "Usually quicker and cheaper. Your neighbour has to agree."], ["own", "My own surveyor", "Your neighbour then appoints theirs."]] as const).map(([id, label, hint]) => <label key={id} className={`tool-choice${followUp.surveyorRole === id ? " is-selected" : ""}`}>
                <input type="radio" name="pw-surveyor-role" checked={followUp.surveyorRole === id} onChange={() => setFollowUp({ ...followUp, surveyorRole: id })} />
                <strong>{label}</strong>
                <small>{hint}</small>
              </label>)}
            </div>
          </fieldset>
          <div className="tool-form-row">
            <label className="form-field"><span>Surveyor's name and address</span><input value={followUp.surveyor} onChange={(event) => setFollowUp({ ...followUp, surveyor: event.target.value })} autoComplete="off" /></label>
            <label className="form-field"><span>Date you will send this letter</span><input type="date" value={followUp.date} min={followUpFrom ? toDateInput(followUpFrom) : undefined} onChange={(event) => setFollowUp({ ...followUp, date: event.target.value })} /></label>
          </div>
          {followUpIssues.length > 0 ? <ul className="tool-problems">{followUpIssues.map((problem) => <li key={problem}>{problem}</li>)}</ul> : appointBy && <p><strong>Your letter is complete.</strong> Your neighbour has until {formatLongDate(appointBy)} to appoint a surveyor.</p>}
          <div className="tool-actions">
            <button className="button button-full" type="button" onClick={() => print("follow-up")}><Printer size={16} aria-hidden="true" /> Print the follow-up letter</button>
            <CopyButton text={followUpText} label="Copy the follow-up letter" />
          </div>
        </div>
        <pre className="tool-document tool-follow-up">{followUpText}</pre>
      </section>}

      <section className="tool-info" aria-labelledby="pw-how">
        <h2 id="pw-how">How to use your notice</h2>
        <ol>
          <li>Talk to your neighbour first and show them the drawings. A friendly conversation makes consent far more likely.</li>
          <li>Print the notice, sign it and attach the drawings. Make a copy for your records.</li>
          <li>Serve it on every owner of the neighbouring property, by hand or by post, together with the reply slip.</li>
          <li>Wait 14 days for a reply. Written consent ends the process. For shared wall and excavation notices, if they dissent or do not reply, surveyors must be appointed. A new wall wholly on your own land does not need their consent.</li>
          <li>Start work no earlier than the date on the notice, unless your neighbour agrees in writing to an earlier start. If surveyors are appointed, wait for their award.</li>
        </ol>
        <p>Has your neighbour asked how to answer? Send them our free <Link href="/party-wall-notice-reply/">party wall notice reply letter</Link>.</p>
        <p>Read the full <Link href="/guides/party-wall-agreements/">party wall agreement guide</Link> for costs, timescales and what your neighbour can do, or the official <a href="https://www.gov.uk/guidance/party-wall-etc-act-1996-guidance" target="_blank" rel="noopener">GOV.UK party wall guidance</a>.</p>
      </section>
      <div className="tool-no-print"><FindBuildersPanel focus="extensions" showTrades /></div>
      <div className="tool-info tool-no-print"><FaqSection faqs={faqs} title="Party wall notice questions" pageUrl={new URL(PATH, SITE_ORIGIN).toString()} /></div>
    </div>
  );
}
