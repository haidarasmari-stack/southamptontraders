import { ArrowRight, Info, Plus, Printer, Receipt, Trash2 } from "lucide-react";
import { useMemo, useState } from "react";
import { Link } from "wouter";
import CopyButton from "@/components/CopyButton";
import { FaqSection } from "@/components/HomeownerGuidance";
import { Breadcrumbs } from "@/components/SiteFrame";
import ToolJsonLd from "@/components/ToolJsonLd";
import type { Faq } from "@/data/serviceGuidance";
import { formatLongDate, parseDateInput } from "@/lib/partyWall";
import { defaultQuoteInput, type DocKind, formatGbp, lineTotal, nextNumber, type QuoteInput, quoteAsText, quoteTotals, type VatRate, vatRates } from "@/lib/quoteMaker";
import { metaForPath, SITE_ORIGIN, usePageMeta } from "@/lib/seo";
import "./FreeTools.css";

const PATH = "/quote-and-invoice-maker/";

const faqs: Faq[] = [
  { question: "What should a builder's quote include?", answer: "Your business name and contact details, the customer and job address, a clear description of the work broken into items, what is and is not included, the price with VAT shown separately if you are registered, how long the quote is valid, any deposit, and your payment terms." },
  { question: "What must an invoice show in the UK?", answer: "A unique invoice number, your business name and address, the customer's name and address, the date, a description of the work, the amount owed and the date payment is due. If you are VAT registered you also need your VAT number, the VAT rate and the VAT amount. A limited company must also show its registered company name and number." },
  { question: "Is my information saved?", answer: "No. Everything stays on this page in your browser and disappears when you close or refresh it. Print or save it as a PDF before you leave, or copy the text into an email." },
  { question: "Should I charge VAT?", answer: "Only if you are VAT registered. Most building work on existing homes is charged at the standard 20% rate. Some work, such as certain energy-saving installations or converting a building into homes, can qualify for a lower or zero rate. Check with HMRC or your accountant." },
];

export default function QuoteInvoiceMaker() {
  const [input, setInput] = useState<QuoteInput>(() => defaultQuoteInput("quote"));
  const [nextId, setNextId] = useState(3);
  usePageMeta(metaForPath(PATH));

  const set = <K extends keyof QuoteInput>(key: K, value: QuoteInput[K]) => setInput((current) => ({ ...current, [key]: value }));
  const setItem = (id: number, patch: Partial<QuoteInput["items"][number]>) => set("items", input.items.map((item) => item.id === id ? { ...item, ...patch } : item));
  const addItem = () => { set("items", [...input.items, { id: nextId, description: "", quantity: 1, unitPrice: 0 }]); setNextId(nextId + 1); };
  const removeItem = (id: number) => set("items", input.items.filter((item) => item.id !== id));
  const switchKind = (kind: DocKind) => setInput((current) => ({ ...current, kind, number: current.number === defaultQuoteInput(current.kind).number ? defaultQuoteInput(kind).number : current.number }));
  const convertToInvoice = () => setInput((current) => ({ ...current, kind: "invoice", number: current.number.replace(/^Q-/, "INV-"), depositPercent: 0 }));

  const totals = useMemo(() => quoteTotals(input), [input]);
  const text = useMemo(() => quoteAsText(input), [input]);
  const isQuote = input.kind === "quote";
  const docDate = parseDateInput(input.date);
  const untilDate = parseDateInput(input.untilDate);
  const shownItems = input.items.filter((item) => item.description.trim() || item.unitPrice);

  return (
    <div className="page wrap tool-page">
      <ToolJsonLd path={PATH} />
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Free tools", href: "/free-tools/" }, { label: "Quote and invoice maker" }]} />
      <div className="page-heading">
        <p className="eyebrow">Free tool · For builders and trades</p>
        <h1>Free builder's quote and invoice maker.</h1>
        <p className="section-intro">Make a clean, professional quote or invoice in a couple of minutes, then print it, save it as a PDF or copy it into an email. No sign-up, and nothing is saved.</p>
      </div>

      <div className="tool-layout">
        <form className="form-card tool-form" onSubmit={(event) => event.preventDefault()} aria-label="Quote or invoice details">
          <fieldset>
            <legend>1. Quote or invoice?</legend>
            <div className="tool-segmented" role="radiogroup" aria-label="Document type">
              {(["quote", "invoice"] as DocKind[]).map((kind) => <button key={kind} type="button" role="radio" aria-checked={input.kind === kind} className={`service-pill${input.kind === kind ? " is-active" : ""}`} onClick={() => switchKind(kind)}>{kind === "quote" ? "Quote" : "Invoice"}</button>)}
            </div>
            <div className="tool-form-row">
              <label className="form-field"><span>{isQuote ? "Quote" : "Invoice"} number</span><input value={input.number} onChange={(event) => set("number", event.target.value)} /></label>
              <label className="form-field"><span>Date</span><input type="date" value={input.date} onChange={(event) => set("date", event.target.value)} /></label>
              <label className="form-field"><span>{isQuote ? "Valid until" : "Payment due by"}</span><input type="date" value={input.untilDate} onChange={(event) => set("untilDate", event.target.value)} /></label>
            </div>
          </fieldset>

          <fieldset>
            <legend>2. Your business</legend>
            <div className="tool-choice-list">
              <label className="form-field"><span>Business name</span><input value={input.businessName} onChange={(event) => set("businessName", event.target.value)} autoComplete="organization" /></label>
              <label className="form-field"><span>Address, phone and email</span><textarea value={input.businessDetails} onChange={(event) => set("businessDetails", event.target.value)} placeholder={"12 High Street, Southampton SO14 1AA\n023 8000 0000 · hello@example.co.uk"} /><small>Limited companies should add the registered company number.</small></label>
              <label className="form-field"><span>VAT number <small>(if registered)</small></span><input value={input.vatNumber} onChange={(event) => set("vatNumber", event.target.value)} /></label>
            </div>
          </fieldset>

          <fieldset>
            <legend>3. Customer</legend>
            <div className="tool-choice-list">
              <label className="form-field"><span>Customer name</span><input value={input.customerName} onChange={(event) => set("customerName", event.target.value)} autoComplete="off" /></label>
              <label className="form-field"><span>Customer address</span><textarea value={input.customerAddress} onChange={(event) => set("customerAddress", event.target.value)} autoComplete="off" /></label>
              <label className="form-field"><span>Job address <small>(if different)</small></span><input value={input.jobAddress} onChange={(event) => set("jobAddress", event.target.value)} autoComplete="off" /></label>
            </div>
          </fieldset>

          <fieldset>
            <legend>4. Work and prices</legend>
            <div className="tool-items">
              {input.items.map((item, index) => <div key={item.id} className="tool-item-row">
                <label className="form-field"><span>Item {index + 1}</span><input value={item.description} onChange={(event) => setItem(item.id, { description: event.target.value })} placeholder="e.g. Strip and retile rear roof" /></label>
                <label className="form-field"><span>Qty</span><input type="number" inputMode="decimal" min={0} step="any" value={item.quantity} onChange={(event) => setItem(item.id, { quantity: Number(event.target.value) })} /></label>
                <label className="form-field"><span>Price (£)</span><input type="number" inputMode="decimal" min={0} step="0.01" value={item.unitPrice || ""} placeholder="0.00" onChange={(event) => setItem(item.id, { unitPrice: Number(event.target.value) })} /></label>
                <button type="button" className="tool-icon-button" onClick={() => removeItem(item.id)} aria-label={`Remove item ${index + 1}`} disabled={input.items.length === 1}><Trash2 size={16} aria-hidden="true" /></button>
              </div>)}
            </div>
            <button type="button" className="button button-outline button-small" onClick={addItem}><Plus size={15} aria-hidden="true" /> Add a line</button>
          </fieldset>

          <fieldset>
            <legend>5. VAT and payment</legend>
            <div className="tool-form-row">
              <label className="form-field"><span>VAT</span>
                <select value={input.vatRate} onChange={(event) => set("vatRate", Number(event.target.value) as VatRate)}>
                  {vatRates.map((rate) => <option key={rate.rate} value={rate.rate}>{rate.label}</option>)}
                </select>
              </label>
              <label className="form-field"><span>Deposit (%)</span><input type="number" min={0} max={100} step={1} value={input.depositPercent || ""} placeholder="0" onChange={(event) => set("depositPercent", Number(event.target.value))} /></label>
            </div>
            <label className="form-field"><span>Notes and terms</span><textarea value={input.notes} onChange={(event) => set("notes", event.target.value)} placeholder={isQuote ? "e.g. Includes removal of waste. Excludes decorating. Start date to be agreed." : "e.g. Thank you for your business."} /></label>
            {!isQuote && <label className="form-field"><span>Bank details for payment</span><textarea value={input.paymentDetails} onChange={(event) => set("paymentDetails", event.target.value)} placeholder={"Account name, sort code and account number\nPlease use the invoice number as the reference."} /></label>}
          </fieldset>
        </form>

        <section className="tool-result tool-no-print" aria-labelledby="qi-result-title" aria-live="polite">
          <p className="eyebrow"><Receipt size={14} aria-hidden="true" /> Total</p>
          <h2 id="qi-result-title">{formatGbp(totals.total)}</h2>
          <dl className="tool-dates">
            <div><dt>Subtotal</dt><dd>{formatGbp(totals.subtotal)}</dd></div>
            {input.vatRate > 0 && <div><dt>VAT at {input.vatRate}%</dt><dd>{formatGbp(totals.vat)}</dd></div>}
            {totals.deposit > 0 && <div><dt>Deposit</dt><dd>{formatGbp(totals.deposit)}</dd></div>}
          </dl>
          <div className="tool-actions">
            <button className="button button-full" type="button" onClick={() => window.print()}><Printer size={16} aria-hidden="true" /> Print or save as PDF</button>
            <CopyButton text={text} label="Copy as text for email or WhatsApp" />
            {isQuote && <button className="button button-outline button-full" type="button" onClick={convertToInvoice}>Job done? Turn this quote into an invoice</button>}
            {!isQuote && <button className="button button-outline button-full" type="button" onClick={() => set("number", nextNumber(input.number))}>Next invoice number ({nextNumber(input.number)})</button>}
          </div>
          <div className="form-warning" role="note"><Info size={18} aria-hidden="true" /><p><strong>Nothing is saved.</strong> Print or save as PDF before you close or refresh this page.</p></div>
        </section>
      </div>

      <section aria-label="Preview">
        <h2 className="tool-output-title tool-no-print">Preview</h2>
        <article className="tool-invoice">
          <header>
            <div>
              <h2>{input.businessName || "Your business name"}</h2>
              {input.businessDetails && <p>{input.businessDetails}</p>}
              {input.vatNumber && <p>VAT number: {input.vatNumber}</p>}
            </div>
            <div className="tool-invoice-meta">
              <h2>{isQuote ? "Quote" : "Invoice"}</h2>
              <p>No. {input.number}</p>
              {docDate && <p>Date: {formatLongDate(docDate)}</p>}
              {untilDate && <p>{isQuote ? "Valid until" : "Due by"}: {formatLongDate(untilDate)}</p>}
            </div>
          </header>
          <div>
            <p><strong>{isQuote ? "Prepared for" : "Bill to"}</strong></p>
            <p>{input.customerName || "Customer name"}</p>
            {input.customerAddress && <p>{input.customerAddress}</p>}
            {input.jobAddress && <p>Job address: {input.jobAddress}</p>}
          </div>
          <table>
            <thead><tr><th scope="col">Description</th><th scope="col">Qty</th><th scope="col">Price</th><th scope="col">Amount</th></tr></thead>
            <tbody>{(shownItems.length ? shownItems : input.items).map((item) => <tr key={item.id}><td>{item.description || "Item"}</td><td>{item.quantity}</td><td>{formatGbp(item.unitPrice || 0)}</td><td>{formatGbp(lineTotal(item))}</td></tr>)}</tbody>
          </table>
          <div className="tool-invoice-totals">
            <div><span>Subtotal</span><span>{formatGbp(totals.subtotal)}</span></div>
            {input.vatRate > 0 && <div><span>VAT at {input.vatRate}%</span><span>{formatGbp(totals.vat)}</span></div>}
            <div className="is-total"><span>Total</span><span>{formatGbp(totals.total)}</span></div>
            {totals.deposit > 0 && <><div><span>Deposit ({input.depositPercent}%)</span><span>{formatGbp(totals.deposit)}</span></div><div><span>Balance on completion</span><span>{formatGbp(totals.balance)}</span></div></>}
          </div>
          {(input.notes || (!isQuote && input.paymentDetails)) && <div className="tool-invoice-notes">
            {input.notes && <p>{input.notes}</p>}
            {!isQuote && input.paymentDetails && <p><strong>Payment details</strong>{"\n"}{input.paymentDetails}</p>}
          </div>}
        </article>
      </section>

      <section className="tool-info" aria-labelledby="qi-more">
        <h2 id="qi-more">Tips for quotes that win work</h2>
        <ul>
          <li>Break the price into items. Homeowners compare quotes line by line, and an itemised quote looks more trustworthy than a single figure.</li>
          <li>Say what is not included, such as decorating, skip hire or making good, so there are no arguments later.</li>
          <li>Give a validity date, because material prices change.</li>
          <li>Ask happy customers for a review when the job is finished. The free <Link href="/review-request-message-maker/">review request message maker</Link> writes the message for you.</li>
          <li>Check how your business looks in Google with the free <Link href="/google-search-preview-tool/">Google search preview tool</Link>.</li>
        </ul>
        <p><Link className="button button-outline" href="/builder-area/">Get your business listed on Southampton Traders <ArrowRight size={16} aria-hidden="true" /></Link></p>
      </section>
      <div className="tool-info tool-no-print"><FaqSection faqs={faqs} title="Quote and invoice questions" pageUrl={new URL(PATH, SITE_ORIGIN).toString()} /></div>
    </div>
  );
}
