import { Flag } from "lucide-react";
import { FormEvent, useState } from "react";
import { sendSiteMessage } from "@/lib/siteMessage";

const REASONS = ["Incorrect business information", "Incorrect contact details", "Business has closed", "This is my business", "Other"];

/** "Report a profile detail": emails the site owner, who checks and corrects the profile. */
export default function ReportProfileForm({ profilePath }: { profilePath: string }) {
  const [open, setOpen] = useState(false);
  const [state, setState] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState("");

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const text = (name: string) => String(data.get(name) ?? "").trim();
    setError("");
    setState("sending");
    try {
      await sendSiteMessage({ kind: "profile-report", profilePath, reason: text("reason"), details: text("details") || undefined, email: text("email") || undefined, honeypot: text("companyFax") });
      form.reset();
      setState("sent");
    } catch (failure) {
      setError(failure instanceof Error ? failure.message : "Your report could not be sent. Please try again later.");
      setState("idle");
    }
  };

  return <>
    <button className="report-link" type="button" onClick={() => { setOpen((value) => !value); setState("idle"); setError(""); }}><Flag size={15} aria-hidden="true" /> Report a profile detail</button>
    {open && (state === "sent"
      ? <p className="inline-success report-box" role="status">Thanks. Your report was sent to the site owner, who checks it against public records before changing the profile.</p>
      : <form className="report-box" onSubmit={submit}>
        <label htmlFor="profile-report">Reason for report</label>
        <select id="profile-report" name="reason" required defaultValue=""><option value="" disabled>Choose a reason</option>{REASONS.map((reason) => <option key={reason}>{reason}</option>)}</select>
        <label htmlFor="profile-report-details">What should change? <small>(optional)</small></label>
        <textarea id="profile-report-details" name="details" rows={3} maxLength={1000} />
        <label htmlFor="profile-report-email">Your email <small>(optional, if you want a reply)</small></label>
        <input id="profile-report-email" name="email" type="email" maxLength={254} autoComplete="email" />
        <div className="honeypot" aria-hidden="true"><label htmlFor="report-company-fax">Leave this field blank</label><input id="report-company-fax" name="companyFax" tabIndex={-1} autoComplete="off" /></div>
        {error && <p className="form-error" role="alert">{error}</p>}
        <button className="button button-small" type="submit" disabled={state === "sending"}>{state === "sending" ? "Sending…" : "Send report"}</button>
      </form>)}
  </>;
}
