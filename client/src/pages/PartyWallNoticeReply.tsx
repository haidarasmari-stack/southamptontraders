import { CalendarClock, FileText, Info, Printer } from "lucide-react";
import { useMemo, useState } from "react";
import { Link } from "wouter";
import CopyButton from "@/components/CopyButton";
import { FaqSection } from "@/components/HomeownerGuidance";
import { Breadcrumbs } from "@/components/SiteFrame";
import ToolJsonLd from "@/components/ToolJsonLd";
import type { Faq } from "@/data/serviceGuidance";
import { formatLongDate } from "@/lib/partyWall";
import {
  buildReply,
  emptyReplyInput,
  isRefusal,
  mayNeedSurveyor,
  replyAnswers,
  replyDates,
  type ReplyInput,
  replyProblems,
  replyRequests,
  replyTypes,
} from "@/lib/partyWallReply";
import { metaForPath, SITE_ORIGIN, usePageMeta } from "@/lib/seo";
import "./FreeTools.css";

const PATH = "/party-wall-notice-reply/";

const faqs: Faq[] = [
  { question: "How long do I have to reply to a party wall notice?", answer: "14 days, counting the day the notice is served as day one. Reply in writing and keep a copy. If you want extra work done to the shared wall for your own benefit, you have one month to serve a counter-notice, but you should still tell your neighbour within the 14 days." },
  { question: "What happens if I ignore a party wall notice?", answer: "For work to a shared wall, or digging near your building, no reply counts as a dispute and surveyors are appointed. If you do not appoint one within 10 days of being asked, your neighbour can appoint one for you. For a new wall wholly on their own land, they can go ahead after one month. For a wall across the boundary, they must move it onto their own land." },
  { question: "Can I refuse a party wall notice?", answer: "You can refuse consent, but that does not normally stop the work. It means surveyors decide how and when the work is done and how your property is protected. Planning permission is separate, so raise objections about the size or look of an extension with the council." },
  { question: "Who pays for my party wall surveyor?", answer: "Normally the neighbour doing the work pays the reasonable fees, although the surveyors make the final decision. You may have to pay if you ask for extra work for your own benefit or call on a surveyor unreasonably." },
  { question: "If I agree, am I still covered for damage?", answer: "Yes. Your neighbour must still put right or pay for damage caused by the work. Ask for a written and photographic record of your walls and ceilings before work starts, because without one it is harder to prove what caused a crack." },
];

export default function PartyWallNoticeReply() {
  const [input, setInput] = useState<ReplyInput>(emptyReplyInput);
  usePageMeta(metaForPath(PATH));

  const set = <K extends keyof ReplyInput>(key: K, value: ReplyInput[K]) => setInput((current) => ({ ...current, [key]: value }));
  const toggle = <T extends string>(list: T[], id: T) => (list.includes(id) ? list.filter((item) => item !== id) : [...list, id]);

  const dates = replyDates(input);
  const problems = useMemo(() => replyProblems(input), [input]);
  const letter = useMemo(() => buildReply(input), [input]);
  const chosen = replyTypes.filter((type) => input.types.includes(type.id));
  const silences = Array.from(new Set(chosen.map((type) => type.silence)));
  const late = Boolean(dates && new Date(new Date().setHours(0, 0, 0, 0)) > dates.replyBy);
  const refused = isRefusal(input.answer);

  return (
    <div className="page wrap tool-page">
      <ToolJsonLd path={PATH} />
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Free tools", href: "/free-tools/" }, { label: "Party wall notice reply letter" }]} />
      <div className="page-heading">
        <p className="eyebrow">Free tool · England and Wales</p>
        <h1>Reply to a party wall notice.</h1>
        <p className="section-intro">Has a neighbour sent you a party wall notice? See when you need to answer, then write a letter to agree, make requests or object. Nothing you type leaves this page.</p>
      </div>

      <div className="tool-layout">
        <form className="form-card tool-form" onSubmit={(event) => event.preventDefault()} aria-label="Reply details">
          <fieldset>
            <legend>1. What is the notice about? Tick all that apply.</legend>
            <div className="tool-choice-list">
              {replyTypes.map((type) => <label key={type.id} className={`tool-choice${input.types.includes(type.id) ? " is-selected" : ""}`}>
                <input type="checkbox" checked={input.types.includes(type.id)} onChange={() => set("types", toggle(input.types, type.id))} />
                <strong>{type.label}</strong>
                <small>{type.hint}</small>
              </label>)}
            </div>
          </fieldset>

          <fieldset>
            <legend>2. Dates</legend>
            <div className="tool-form-row">
              <label className="form-field"><span>Date the notice reached you</span><input type="date" value={input.receivedDate} onChange={(event) => set("receivedDate", event.target.value)} /></label>
              <label className="form-field"><span>Date written on the notice</span><input type="date" value={input.noticeDate} onChange={(event) => set("noticeDate", event.target.value)} /></label>
            </div>
          </fieldset>

          <fieldset>
            <legend>3. Your answer</legend>
            <div className="tool-choice-list">
              {replyAnswers.map((answer) => <label key={answer.id} className={`tool-choice${input.answer === answer.id ? " is-selected" : ""}`}>
                <input type="radio" name="pw-answer" checked={input.answer === answer.id} onChange={() => set("answer", answer.id)} />
                <strong>{answer.label}</strong>
                <small>{answer.hint}</small>
              </label>)}
            </div>
            {input.types.length > 1 && <p className="tool-help">To answer each notice differently, tick one at a time and make a letter for each.</p>}
          </fieldset>

          {input.answer === "consent-requests" && <fieldset>
            <legend>Your requests</legend>
            <div className="tool-choice-list">
              {replyRequests.map((request) => <label key={request.id} className={`tool-choice${input.requests.includes(request.id) ? " is-selected" : ""}`}>
                <input type="checkbox" checked={input.requests.includes(request.id)} onChange={() => set("requests", toggle(input.requests, request.id))} />
                <strong>{request.label}</strong>
              </label>)}
              <label className="form-field"><span>Anything else <small>(one request per line)</small></span><textarea value={input.otherRequests} onChange={(event) => set("otherRequests", event.target.value)} /></label>
            </div>
            <p className="tool-help">These are requests, not conditions. If one is essential to you, get it agreed in writing before you consent.</p>
          </fieldset>}

          {refused && <fieldset>
            <legend>Your objection</legend>
            <div className="tool-choice-list">
              {mayNeedSurveyor(input.types) && <label className="form-field"><span>Surveyor's name and address</span><input value={input.surveyor} onChange={(event) => set("surveyor", event.target.value)} autoComplete="off" /><small>{input.answer === "agreed-surveyor" ? "Use the one named in the notice if you are happy with them, or suggest another." : "Choose someone with party wall experience."} It cannot be you or your neighbour.</small></label>}
              <label className="form-field"><span>Your reason <small>(optional)</small></span><textarea value={input.objection} onChange={(event) => set("objection", event.target.value)} placeholder="e.g. the notice does not say how my foundations will be protected" /></label>
            </div>
          </fieldset>}

          <fieldset>
            <legend>4. Names and addresses</legend>
            <div className="tool-choice-list">
              <label className="form-field"><span>Your full name <small>(every owner)</small></span><input value={input.yourNames} onChange={(event) => set("yourNames", event.target.value)} autoComplete="off" /></label>
              <label className="form-field"><span>Your address</span><input value={input.yourAddress} onChange={(event) => set("yourAddress", event.target.value)} autoComplete="off" /></label>
              <label className="form-field"><span>Neighbour doing the work</span><input value={input.ownerNames} onChange={(event) => set("ownerNames", event.target.value)} autoComplete="off" /><small>Copy the names from the notice.</small></label>
              <label className="form-field"><span>Their address</span><input value={input.ownerAddress} onChange={(event) => set("ownerAddress", event.target.value)} autoComplete="off" /></label>
            </div>
          </fieldset>
        </form>

        <section className="tool-result tool-no-print" aria-labelledby="pr-result-title" aria-live="polite">
          <p className="eyebrow"><CalendarClock size={14} aria-hidden="true" /> Your deadline</p>
          <h2 id="pr-result-title">{dates ? `Reply by ${formatLongDate(dates.replyBy)}` : "You have 14 days to reply"}</h2>
          {dates ? <dl className="tool-dates">
            <div><dt>Notice received</dt><dd>{formatLongDate(dates.received)}</dd></div>
            {dates.counterNoticeBy && <div><dt>Last day for a counter-notice</dt><dd>{formatLongDate(dates.counterNoticeBy)}</dd></div>}
          </dl> : <p className="tool-help">Tick what the notice is about and add the date it reached you to see your last day.</p>}
          {late && <p><strong>That date has passed.</strong> Reply as soon as you can. Your neighbour may already be arranging the next step.</p>}
          {silences.map((silence) => <p key={silence} className="tool-help"><strong>If you do not reply{silences.length > 1 ? ` (${chosen.filter((type) => type.silence === silence).map((type) => type.label.toLowerCase()).join("; ")})` : ""}:</strong> {silence}</p>)}
          {dates?.counterNoticeBy && <p className="tool-help"><strong>Want extra work done to the shared wall?</strong> A counter-notice asks for work that benefits you, normally at your cost. It needs its own plans, so speak to a surveyor before you agree.</p>}
          {problems.length > 0 ? <ul className="tool-problems">{problems.map((problem) => <li key={problem}>{problem}</li>)}</ul> : <p><strong>Your letter is complete.</strong> Print it, sign it and keep a copy.</p>}
          <div className="tool-actions">
            <button className="button button-full" type="button" onClick={() => window.print()} disabled={!letter}><Printer size={16} aria-hidden="true" /> Print or save as PDF</button>
            {letter && <CopyButton text={letter} label="Copy the letter" />}
          </div>
          <div className="form-warning" role="note"><Info size={18} aria-hidden="true" /><p><strong>Not legal advice.</strong> This follows the Party Wall etc. Act 1996 and the GOV.UK booklet. If the work is complex or you are worried about damage, speak to a party wall surveyor before you agree.</p></div>
        </section>
      </div>

      {letter && <section aria-labelledby="pr-letter-title">
        <h2 id="pr-letter-title" className="tool-output-title tool-no-print"><FileText size={20} aria-hidden="true" /> Your reply</h2>
        <pre className="tool-document">{letter}</pre>
      </section>}

      <section className="tool-info" aria-labelledby="pr-how">
        <h2 id="pr-how">Before you reply</h2>
        <ol>
          <li>Check the notice names you, describes the work and gives a start date. A digging notice must come with plans showing where and how deep.</li>
          <li>Ask your neighbour to talk you through the drawings. Many worries can be settled this way.</li>
          <li>Take dated photos of your walls, ceilings and any cracks near the work, whatever you decide.</li>
          <li>Send your signed reply by hand or post, and keep a copy. Email counts only if your neighbour has said they will accept it.</li>
        </ol>
        <p>Read the <Link href="/guides/party-wall-agreements/">party wall agreement guide</Link> for costs and timescales, or the <a href="https://www.gov.uk/party-walls-building-works" target="_blank" rel="noopener">GOV.UK guide to party walls</a>. If you are the one doing the work, use the <Link href="/party-wall-notice-generator/">party wall notice generator</Link>.</p>
      </section>
      <div className="tool-info tool-no-print"><FaqSection faqs={faqs} title="Questions about replying" pageUrl={new URL(PATH, SITE_ORIGIN).toString()} /></div>
    </div>
  );
}
