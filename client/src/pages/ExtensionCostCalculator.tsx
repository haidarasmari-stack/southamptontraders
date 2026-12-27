import { ArrowRight, Calculator, ClipboardList, Info, Mail, Printer } from "lucide-react";
import { FindBuildersPanel } from "@/components/MoneyPageLinks";
import { useMemo, useState } from "react";
import { Link } from "wouter";
import { Breadcrumbs } from "@/components/SiteFrame";
import ToolJsonLd from "@/components/ToolJsonLd";
import { locations } from "@/data/catalog";
import {
  addOns,
  AREA_MAX,
  AREA_MIN,
  AREA_UPLIFT,
  briefScopeFor,
  clampArea,
  estimateCost,
  finishes,
  type FinishId,
  formatPounds,
  formatRange,
  getProjectType,
  projectTypes,
  type ProjectTypeId,
  type Range,
} from "@/lib/extensionCost";
import { metaForPath, usePageMeta } from "@/lib/seo";
import "./ExtensionCostCalculator.css";

const PATH = "/extension-cost-calculator/";
const LOFT_PATH = "/loft-conversion-cost-calculator/";
const sizePresets = [
  { label: "Small", area: 15 },
  { label: "Medium", area: 25 },
  { label: "Large", area: 40 },
];

const mid = (range: Range) => (range.low + range.high) / 2;

/** The loft variant is the same calculator limited to loft conversions, on its own page for loft cost searches. */
export default function ExtensionCostCalculator({ variant = "extension" }: { variant?: "extension" | "loft" }) {
  const isLoft = variant === "loft";
  const pagePath = isLoft ? LOFT_PATH : PATH;
  const shownTypes = isLoft ? projectTypes.filter((item) => item.serviceSlug === "loft-conversions") : projectTypes;
  const [locationSlug, setLocationSlug] = useState("southampton");
  const [projectType, setProjectType] = useState<ProjectTypeId>(isLoft ? "loft-dormer" : "single-storey");
  const [finish, setFinish] = useState<FinishId>("standard");
  const [area, setArea] = useState(25);
  const [kitchen, setKitchen] = useState(false);
  const [bathroom, setBathroom] = useState(false);
  const [fees, setFees] = useState(true);
  const [includeVat, setIncludeVat] = useState(false);

  usePageMeta(metaForPath(pagePath));

  const input = { projectType, finish, area, locationSlug, kitchen, bathroom, fees, includeVat };
  const estimate = useMemo(() => estimateCost(input), [projectType, finish, area, locationSlug, kitchen, bathroom, fees, includeVat]);
  const type = getProjectType(projectType) ?? projectTypes[0];
  const place = locations.find((item) => item.slug === locationSlug) ?? locations[0];

  const parts = [
    { key: "build", label: "Building work", range: estimate.build },
    { key: "extras", label: [kitchen && "Kitchen", bathroom && "Bathroom"].filter(Boolean).join(" and "), range: estimate.extras },
    { key: "fees", label: "Design, engineer and approval fees", range: estimate.fees },
    { key: "vat", label: "VAT at 20%", range: estimate.vat },
  ].filter((part) => part.range.high > 0);
  const totalMid = parts.reduce((sum, part) => sum + mid(part.range), 0) || 1;

  const builderLink = `/builders/${locationSlug}/?service=${type.serviceSlug}`;
  const briefParams = new URLSearchParams({ service: type.serviceSlug, area: locationSlug, scope: briefScopeFor(input, estimate) });
  const briefLink = `/project-brief/?${briefParams.toString()}`;

  return (
    <div className="page wrap cost-calc-page">
      <ToolJsonLd path={pagePath} />
      <Breadcrumbs items={isLoft ? [{ label: "Home", href: "/" }, { label: "Free tools", href: "/free-tools/" }, { label: "Loft conversion cost calculator" }] : [{ label: "Home", href: "/" }, { label: "Extension cost calculator" }]} />
      <div className="page-heading">
        <p className="eyebrow">Southampton & Hampshire · 2026 prices</p>
        <h1>{isLoft ? "Loft conversion cost calculator." : "House extension cost calculator."}</h1>
        <p className="section-intro">{isLoft
          ? "Get a rough price range for a loft conversion with roof windows or a dormer in Southampton and nearby areas in under a minute. Nothing you enter is sent or saved."
          : "Get a rough price range for an extension, loft or garage conversion in Southampton and nearby areas in under a minute. Nothing you enter is sent or saved."}</p>
      </div>

      <div className="cost-calc-layout">
        <form className="form-card cost-calc-form" onSubmit={(event) => event.preventDefault()} aria-label="Project details">
          <label className="form-field"><span>1. Where is the property?</span>
            <select value={locationSlug} onChange={(event) => setLocationSlug(event.target.value)}>
              {locations.map((item) => <option key={item.slug} value={item.slug}>{item.name} ({item.postcodeCoverage})</option>)}
            </select>
          </label>

          <fieldset className="cost-calc-fieldset">
            <legend>2. What are you building?</legend>
            <div className="cost-calc-options cost-calc-options-types">
              {shownTypes.map((item) => <label key={item.id} className={`cost-calc-option${projectType === item.id ? " is-selected" : ""}`}>
                <input type="radio" name="projectType" value={item.id} checked={projectType === item.id} onChange={() => setProjectType(item.id)} />
                <strong>{item.label}</strong>
                <small>{item.hint}</small>
              </label>)}
            </div>
          </fieldset>

          <fieldset className="cost-calc-fieldset">
            <legend>3. Roughly how big? <output className="cost-calc-area-value" htmlFor="cost-calc-area">{area} m²</output></legend>
            <input id="cost-calc-area" className="cost-calc-slider" type="range" min={AREA_MIN} max={AREA_MAX} step={1} value={area} onChange={(event) => setArea(clampArea(Number(event.target.value)))} aria-label="New floor area in square metres" />
            <div className="cost-calc-presets" role="group" aria-label="Size presets">
              {sizePresets.map((preset) => <button key={preset.label} type="button" className={`service-pill${area === preset.area ? " is-active" : ""}`} aria-pressed={area === preset.area} onClick={() => setArea(preset.area)}>{preset.label} <span>{preset.area} m²</span></button>)}
            </div>
            <small className="cost-calc-help">Internal floor area of the new space. A 5 m × 5 m room is 25 m². For a double-storey extension, add both floors together.</small>
          </fieldset>

          <fieldset className="cost-calc-fieldset">
            <legend>4. Level of finish</legend>
            <div className="cost-calc-options">
              {finishes.map((item) => <label key={item.id} className={`cost-calc-option${finish === item.id ? " is-selected" : ""}`}>
                <input type="radio" name="finish" value={item.id} checked={finish === item.id} onChange={() => setFinish(item.id)} />
                <strong>{item.label}</strong>
                <small>{item.hint}</small>
              </label>)}
            </div>
          </fieldset>

          <fieldset className="cost-calc-fieldset">
            <legend>5. Anything else to include?</legend>
            <label className="check-row"><input type="checkbox" checked={kitchen} onChange={(event) => setKitchen(event.target.checked)} /> <span>{addOns.kitchen.label} <span className="cost-calc-muted">(+{formatRange(addOns.kitchen.range)})</span></span></label>
            <label className="check-row"><input type="checkbox" checked={bathroom} onChange={(event) => setBathroom(event.target.checked)} /> <span>{addOns.bathroom.label} <span className="cost-calc-muted">(+{formatRange(addOns.bathroom.range)})</span></span></label>
            <label className="check-row"><input type="checkbox" checked={fees} onChange={(event) => setFees(event.target.checked)} /> <span>Architect, structural engineer, planning and Building Control fees <span className="cost-calc-muted">(+10–15%)</span></span></label>
            <label className="check-row"><input type="checkbox" checked={includeVat} onChange={(event) => setIncludeVat(event.target.checked)} /> <span>Show prices including VAT</span></label>
          </fieldset>
        </form>

        <section className="cost-calc-result" aria-labelledby="cost-calc-result-title" aria-live="polite">
          <p className="eyebrow"><Calculator size={14} aria-hidden="true" /> Your estimate</p>
          <h2 id="cost-calc-result-title">Estimated {place.name} build cost</h2>
          <p className="cost-calc-total">{formatRange(estimate.total)}</p>
          <p className="cost-calc-total-note">{includeVat ? "Including VAT" : "Plus VAT"} · {type.label.toLowerCase()} · {estimate.area} m² · {finishes.find((item) => item.id === finish)?.label.toLowerCase()}</p>

          <div className="cost-calc-bar" aria-hidden="true">
            {parts.map((part) => <span key={part.key} className={`cost-calc-bar-${part.key}`} style={{ width: `${(mid(part.range) / totalMid) * 100}%` }} />)}
          </div>
          <dl className="cost-calc-breakdown">
            {parts.map((part) => <div key={part.key}><dt><i className={`cost-calc-swatch cost-calc-bar-${part.key}`} aria-hidden="true" />{part.label}</dt><dd>{formatRange(part.range)}</dd></div>)}
          </dl>
          <p className="cost-calc-contingency"><strong>Keep a contingency of about {formatRange(estimate.contingency)}</strong> (10%) on top for surprises such as foundations, drainage or extra steelwork.</p>
          {estimate.uplift > 0 && <p className="cost-calc-muted">Includes a {Math.round(estimate.uplift * 100)}% allowance for {place.name}, where conservation-area and National Park rules often mean higher-spec materials.</p>}

          <div className="form-warning cost-calc-warning" role="note">
            <Info size={18} aria-hidden="true" />
            <p><strong>Estimate only.</strong> This is a rough guide based on typical 2025/26 cost guides for southern England, not a quote. Real prices depend on your property, ground conditions, access, design and the builder. Ask for itemised written quotes.</p>
          </div>

          <div className="cost-calc-ctas">
            <Link className="button button-full" href={builderLink}>See {type.serviceSlug === "loft-conversions" ? "loft conversion" : "extension"} builders in {place.name} <ArrowRight size={16} aria-hidden="true" /></Link>
            <Link className="button button-outline button-full" href={briefLink}><ClipboardList size={16} aria-hidden="true" /> Turn this into a project brief</Link>
            <button className="button button-outline button-full" type="button" onClick={() => window.print()}><Printer size={16} aria-hidden="true" /> Print or save as PDF</button>
          </div>
          <p className="cost-calc-email-soon"><Mail size={15} aria-hidden="true" /> Emailed breakdowns with a Hampshire planning checklist are coming soon.</p>
        </section>
      </div>

      <section className="cost-calc-info" aria-labelledby="cost-calc-how">
        <h2 id="cost-calc-how">How the estimate is worked out</h2>
        <p>We multiply your floor area by a price per square metre for the type of project and level of finish, then add any kitchen, bathroom and professional fees you ticked. Rates are set from published 2025 and 2026 UK cost guides, adjusted up for Hampshire because builders in the South East usually charge more than the UK average. Prices exclude VAT unless you tick the VAT box.</p>
        <div className="cost-calc-table-wrap">
          <table className="cost-calc-table">
            <caption>Typical price per m² of new floor area, excluding VAT</caption>
            <thead><tr><th scope="col">Project</th>{finishes.map((item) => <th key={item.id} scope="col">{item.label}</th>)}</tr></thead>
            <tbody>{shownTypes.map((item) => <tr key={item.id}><th scope="row">{item.label}</th>{finishes.map((f) => <td key={f.id}>{formatPounds(item.rates[f.id].low)}–{formatPounds(item.rates[f.id].high)}</td>)}</tr>)}</tbody>
          </table>
        </div>
        <p className="cost-calc-muted">Winchester and New Forest estimates include a {Math.round((AREA_UPLIFT.winchester ?? 0) * 100)}% allowance. Not included: demolition, party wall surveyor fees, unusual foundations, moving drains, furniture, landscaping and decorating.</p>

        <h2>Before you get quotes</h2>
        <ul className="cost-calc-checklist">
          <li>Check whether you need <Link href="/guides/planning-permission/">planning permission</Link> or can use permitted development, using the free <Link href="/planning-permission-checker/">planning permission checker</Link>.</li>
          <li>If you are building on or near a shared wall, read about <Link href="/guides/party-wall-agreements/">party wall notices</Link> and write yours with the <Link href="/party-wall-notice-generator/">party wall notice generator</Link>.</li>
          <li>Plan the work with the <Link href="/guides/home-extension-planning/">home extension planning guide</Link> or the <Link href="/guides/loft-conversion/">loft conversion guide</Link>.</li>
          <li>Give every builder the same <Link href="/project-brief/">project brief</Link>, so quotes are easy to compare.</li>
          <li>Run the <Link href="/guides/checking-a-builder/">checks on a builder</Link> before you sign anything.</li>
        </ul>
      </section>
      <FindBuildersPanel focus={isLoft ? "loft-conversions" : "extensions"} showTrades />
    </div>
  );
}
