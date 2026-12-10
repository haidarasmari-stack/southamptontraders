import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Link } from "wouter";
import GuideArticleLayout from "@/components/GuideArticleLayout";
import { FaqSection } from "@/components/HomeownerGuidance";
import { COST_GUIDES_PUBLISHED, costGuides, SOUTH_EAST_NOTE } from "@/data/costGuides";
import { SITE_ORIGIN } from "@/lib/seo";

export default function CostGuidePage({ slug }: { slug: string }) {
  const guide = costGuides.find((item) => item.slug === slug)!;
  const others = costGuides.filter((item) => item.slug !== slug);
  return <GuideArticleLayout path={guide.path} headline={guide.headline} section="Costs and budgets" publishedDate={COST_GUIDES_PUBLISHED} after={<FaqSection faqs={guide.faqs} title="Common questions" pageUrl={new URL(guide.path, SITE_ORIGIN).toString()} />}>
    <section aria-labelledby="short-answer">
      <h2 id="short-answer">The short answer</h2>
      <p>{guide.shortAnswer}</p>
      <p>{SOUTH_EAST_NOTE} These are figures for planning a budget, not quotes from any listed business.</p>
    </section>

    <section aria-labelledby="prices">
      <h2 id="prices">{guide.tableHeading}</h2>
      <div className="table-scroll">
        <table className="data-table guide-table">
          <thead><tr><th>Job</th><th>Typical price</th><th>Notes</th></tr></thead>
          <tbody>{guide.rows.map((row) => <tr key={row.item}><td><strong>{row.item}</strong></td><td style={{ whiteSpace: "nowrap" }}>{row.range}</td><td>{row.note ?? ""}</td></tr>)}</tbody>
        </table>
      </div>
      <p className="results-disclaimer">{guide.tableNote}</p>
    </section>

    {guide.sections.map((section, index) => <section key={section.heading} aria-labelledby={`${guide.slug}-s${index}`}>
      <h2 id={`${guide.slug}-s${index}`}>{section.heading}</h2>
      {section.body && <p>{section.body}</p>}
      {section.points && <ul>{section.points.map((point) => <li key={point}>{point}</li>)}</ul>}
    </section>)}

    <section aria-labelledby="sources">
      <h2 id="sources">Where these prices come from</h2>
      <p>We read these public sources on 10 December 2026 and quote their ranges as published. No listed business supplied or endorsed these figures, and we do not publish businesses' prices or ratings.</p>
      <ul>{guide.sources.map((source) => <li key={source.href}><a href={source.href} target="_blank" rel="noopener noreferrer">{source.label} <ArrowUpRight size={13} aria-hidden="true" /></a> ({source.updated})</li>)}</ul>
    </section>

    <section aria-labelledby="quotes">
      <h2 id="quotes">Getting comparable quotes</h2>
      <ol>
        <li>Write down exactly what you want done, so every business prices the same job. Our <Link href="/project-brief/">project brief</Link> tool helps.</li>
        <li>Ask at least three local firms for a written, itemised quote that says what is included and excluded, and whether VAT is added.</li>
        <li>Check registrations and company details using our <Link href="/guides/checking-a-builder/">guide to checking a tradesperson</Link>.</li>
        <li>Agree a payment schedule tied to finished stages. Avoid paying in full up front.</li>
      </ol>
    </section>

    <div className="content-page-cta">
      {guide.next.map((link, index) => <Link key={link.href} className={index === 0 ? "button" : "button button-outline"} href={link.href}>{link.label} <ArrowRight size={16} aria-hidden="true" /></Link>)}
    </div>

    <section aria-labelledby="more-costs">
      <h2 id="more-costs">More cost guides</h2>
      <ul>
        {others.map((item) => <li key={item.slug}><Link href={item.path}>{item.headline.replace(/\? 2026 prices$/, "?")}</Link></li>)}
        <li><Link href="/guides/extension-costs-hampshire/">How much does an extension cost in Hampshire?</Link></li>
      </ul>
    </section>
  </GuideArticleLayout>;
}
