import { ArrowUpRight, Hammer } from "lucide-react";
import { Link } from "wouter";
import { formatJobMonth, getClaimedUpdate } from "@/data/claimedUpdates";
import { formatCheckedDate } from "@/data/profileDetails";

/** Recent jobs that a claimed business reported, shown as its own words, never as our verdict. */
export default function ClaimedJobs({ name, profilePath }: { name: string; profilePath: string }) {
  const update = getClaimedUpdate(profilePath);
  if (!update) return null;
  return <section className="content-panel claimed-jobs-panel" aria-labelledby="claimed-jobs-heading">
    <p className="eyebrow">From the business</p>
    <h2 id="claimed-jobs-heading"><Hammer size={19} aria-hidden="true" /> {update.jobs.length ? "Recent jobs it reported" : "Claimed by the business"}</h2>
    {update.jobs.length > 0 && <>
      <ul className="claimed-job-list">{update.jobs.map((job) => <li key={`${job.month}-${job.work}`}>
        <span className="claimed-job-when">{formatJobMonth(job.month)} · {job.area}</span>
        <span>{job.work}</span>
        {job.link && <a href={job.link} target="_blank" rel="noopener noreferrer">Photos on its website <ArrowUpRight size={13} aria-hidden="true" /></a>}
      </li>)}</ul>
      <p className="results-disclaimer">These are {name}'s own descriptions of finished work. We have not seen the work: ask the business for references you can speak to.</p>
    </>}
    <p className="profile-source-note">{name} confirmed it runs this listing on {formatCheckedDate(update.confirmedOn)}. <Link rel="nofollow" href={`/claim-your-listing/?profile=${encodeURIComponent(profilePath)}`}>Is this your business?</Link></p>
  </section>;
}

/** Review-site pages the business sent us, for the "Read customer reviews" panel. Labels only, no scores. */
export function claimedReviewLinks(profilePath: string) {
  return (getClaimedUpdate(profilePath)?.reviewLinks ?? []).map((link) => ({ label: `Its ${link.label} reviews (link from the business)`, href: link.href }));
}

/** Fit-check row for a claimed profile. */
export function claimedFitRow(profilePath: string) {
  const update = getClaimedUpdate(profilePath);
  return update ? [{ label: "Claimed", value: `Yes, the business confirmed its listing on ${formatCheckedDate(update.confirmedOn)}` }] : [];
}
