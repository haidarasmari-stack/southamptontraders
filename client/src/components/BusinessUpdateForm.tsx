import { CheckCircle2, Send } from "lucide-react";
import { FormEvent, useState } from "react";
import { reviewSiteFor } from "@/data/claimedUpdates";
import { sendSiteMessage } from "@/lib/siteMessage";

const REVIEW_SLOTS = [0, 1, 2];
const JOB_SLOTS = [0, 1, 2];

/**
 * Lets a claimed business send links to its review-site pages and up to three recent jobs.
 * Everything goes to the site owner by email and is checked by hand before it appears.
 */
export default function BusinessUpdateForm({ profilePath }: { profilePath: string }) {
  const [state, setState] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState("");

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const text = (name: string) => String(data.get(name) ?? "").trim();
    setError("");
    if (!profilePath) { setError("Choose your business in step 1 first."); return; }
    const reviewLinks = REVIEW_SLOTS.map((slot) => text(`review-${slot}`)).filter(Boolean);
    const badLink = reviewLinks.find((href) => !reviewSiteFor(href));
    if (badLink) { setError(`"${badLink}" is not a https link to a review site we accept. Copy the address of your page on Google, Trustpilot, Checkatrade or similar.`); return; }
    const jobs = JOB_SLOTS.map((slot) => ({ month: text(`job-${slot}-month`), area: text(`job-${slot}-area`), work: text(`job-${slot}-work`), link: text(`job-${slot}-link`) }))
      .filter((job) => job.month || job.area || job.work || job.link);
    if (jobs.some((job) => !job.month || !job.area || job.work.length < 10)) { setError("For each job, give the month, the area and at least a short sentence about the work."); return; }
    if (!reviewLinks.length && !jobs.length) { setError("Add at least one review link or one recent job."); return; }
    setState("sending");
    try {
      await sendSiteMessage({ kind: "business-update", profilePath, name: text("name"), role: text("role"), email: text("email"), reviewLinks, jobs: jobs.map((job) => ({ ...job, link: job.link || undefined })), consent: data.get("consent") === "on", honeypot: text("companyFax") });
      form.reset();
      setState("sent");
    } catch (failure) {
      setError(failure instanceof Error ? failure.message : "Your update could not be sent. Please try again later.");
      setState("idle");
    }
  };

  if (state === "sent") return <div className="confirmation-card" role="status"><span className="confirmation-icon"><CheckCircle2 size={24} aria-hidden="true" /></span><div><p className="eyebrow">Update sent</p><h3>Thanks. We'll check it and reply by email.</h3><p>We confirm that you speak for the business (usually by email from your business address, or a call to your published number) and open every link before anything is added to your profile.</p><button className="button button-outline" type="button" onClick={() => setState("idle")}>Send another update</button></div></div>;

  return <form className="form-card listing-request-form business-update-form" onSubmit={submit}>
    <div className="form-row">
      <label className="form-field"><span>Your name <b>*</b></span><input name="name" required minLength={2} maxLength={100} autoComplete="name" /></label>
      <label className="form-field"><span>Your role <b>*</b></span><input name="role" required minLength={2} maxLength={60} placeholder="Owner, director, office manager…" /></label>
    </div>
    <label className="form-field"><span>Business email <b>*</b></span><input name="email" type="email" required maxLength={254} autoComplete="email" /><small>An address on your business's own domain is quickest to confirm. It is not shown on the site.</small></label>
    <fieldset className="listing-choice-group"><legend>Where customers review you</legend>
      <p>Paste the address of your page on Google (use "Share" on your Google Business Profile), Trustpilot, Checkatrade, Which? Trusted Traders, TrustATrader, MyBuilder, Rated People, Yell, Facebook or Houzz. We show a link only, never your score or the reviews themselves.</p>
      {REVIEW_SLOTS.map((slot) => <label className="form-field" key={slot}><span className="sr-only">Review page {slot + 1}</span><input name={`review-${slot}`} type="url" maxLength={300} placeholder="https://" /></label>)}
    </fieldset>
    <fieldset className="listing-choice-group"><legend>Recent finished jobs (up to 3)</legend>
      <p>Say what you did, where and when, in a sentence. Use the town or postcode district only, never a customer's name or house number, and only share jobs the customer is happy to have mentioned. Leave out prices and claims such as "best" or "5 stars".</p>
      {JOB_SLOTS.map((slot) => <div className="claimed-job-fields" key={slot}>
        <div className="form-row">
          <label className="form-field"><span>Month finished</span><input name={`job-${slot}-month`} type="month" min="2024-01" /></label>
          <label className="form-field"><span>Area</span><input name={`job-${slot}-area`} maxLength={60} placeholder="e.g. Shirley, SO15" /></label>
        </div>
        <label className="form-field"><span>The work</span><input name={`job-${slot}-work`} maxLength={200} placeholder="e.g. Single-storey rear extension with bi-fold doors" /></label>
        <label className="form-field"><span>Photos on your website <small>(optional)</small></span><input name={`job-${slot}-link`} type="url" maxLength={300} placeholder="https://" /></label>
      </div>)}
    </fieldset>
    <label className="check-row consent-row"><input type="checkbox" name="consent" required /><span>I can speak for this business. The jobs are real and the customers are happy for them to be mentioned. I understand Southampton Traders checks every detail by hand and may leave out anything it cannot confirm.</span></label>
    <div className="honeypot" aria-hidden="true"><label htmlFor="update-company-fax">Leave this field blank</label><input id="update-company-fax" name="companyFax" tabIndex={-1} autoComplete="off" /></div>
    {error && <p className="form-error" role="alert">{error}</p>}
    <button className="button form-submit" type="submit" disabled={state === "sending"}>{state === "sending" ? "Sending…" : "Send for checking"} <Send size={16} aria-hidden="true" /></button>
  </form>;
}
