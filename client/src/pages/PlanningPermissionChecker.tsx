import { ArrowRight, ClipboardCheck, ClipboardList, Info, Printer } from "lucide-react";
import { FindBuildersPanel } from "@/components/MoneyPageLinks";
import { useMemo, useState } from "react";
import { Link } from "wouter";
import { FaqSection } from "@/components/HomeownerGuidance";
import { Breadcrumbs } from "@/components/SiteFrame";
import ToolJsonLd from "@/components/ToolJsonLd";
import type { Faq } from "@/data/serviceGuidance";
import {
  checkPlanning,
  defaultPlanningInput,
  type Designation,
  designations,
  type PlanningInput,
  projects,
  propertyTypes,
  verdictLabels,
  type YesNo,
} from "@/lib/planningCheck";
import { metaForPath, SITE_ORIGIN, usePageMeta } from "@/lib/seo";
import { planningProjectService, projectBriefHref } from "@/lib/projectBrief";
import "./FreeTools.css";

const PATH = "/planning-permission-checker/";

const faqs: Faq[] = [
  { question: "Do I need planning permission for a single-storey extension?", answer: "Often not. A single-storey rear extension on a house can be permitted development if it is no more than 3 metres deep on a semi-detached or terraced house (4 metres if detached) and no more than 4 metres high. Up to 6 or 8 metres may be possible with the council's prior approval. Conservation areas, national parks and earlier extensions change the answer." },
  { question: "Do I need planning permission for a loft conversion?", answer: "Usually not, if the extra roof space is no more than 40 cubic metres on a terraced house or 50 on a semi-detached or detached house, there is no dormer facing the road and no balcony. Dormers are not permitted development in conservation areas or national parks." },
  { question: "How do I prove my extension did not need planning permission?", answer: "Apply to the council for a Lawful Development Certificate before you build. It is optional, but it gives you a formal record that the work was lawful, which helps when you sell the house." },
  { question: "Which council do I ask in the Southampton area?", answer: "Southampton City Council, Eastleigh Borough Council (Eastleigh and Hedge End), Fareham Borough Council, Winchester City Council, Test Valley Borough Council (Romsey) or New Forest District Council (Totton). Inside a national park, the National Park Authority handles planning instead." },
];

const yesNo: Array<{ id: YesNo; label: string }> = [{ id: "yes", label: "Yes" }, { id: "no", label: "No" }, { id: "unsure", label: "Not sure" }];

function Choice<T extends string>({ name, value, options, onChange }: { name: string; value: T; options: Array<{ id: T; label: string }>; onChange: (value: T) => void }) {
  return <div className="tool-segmented" role="radiogroup" aria-label={name}>
    {options.map((option) => <button key={option.id} type="button" role="radio" aria-checked={value === option.id} className={`service-pill${value === option.id ? " is-active" : ""}`} onClick={() => onChange(option.id)}>{option.label}</button>)}
  </div>;
}

function NumberField({ label, value, unit, step = 0.5, onChange }: { label: string; value: number; unit: string; step?: number; onChange: (value: number) => void }) {
  return <label className="form-field"><span>{label}</span>
    <input type="number" inputMode="decimal" min={0} step={step} value={Number.isFinite(value) ? value : ""} onChange={(event) => onChange(event.target.value === "" ? 0 : Number(event.target.value))} />
    <small>{unit}</small>
  </label>;
}

export default function PlanningPermissionChecker() {
  const [input, setInput] = useState<PlanningInput>(defaultPlanningInput);
  usePageMeta(metaForPath(PATH));
  const set = <K extends keyof PlanningInput>(key: K, value: PlanningInput[K]) => setInput((current) => ({ ...current, [key]: value }));
  const toggleDesignation = (id: Designation) => set("designations", input.designations.includes(id) ? input.designations.filter((item) => item !== id) : [...input.designations, id]);
  const result = useMemo(() => checkPlanning(input), [input]);
  const isHouse = input.propertyType !== "flat";
  const projectLabel = projects.find((item) => item.id === input.project)?.label ?? "Building project";
  const service = planningProjectService(input.project);
  const briefLink = projectBriefHref({ service, scope: `${projectLabel}. Planning checker result: ${verdictLabels[result.verdict]}. ${result.headline}` });
  const builderLink = `/services/${service}/`;

  return (
    <div className="page wrap tool-page">
      <ToolJsonLd path={PATH} />
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Free tools", href: "/free-tools/" }, { label: "Planning permission checker" }]} />
      <div className="page-heading">
        <p className="eyebrow">Free tool · England · 2026 rules</p>
        <h1>Do I need planning permission? Check in 2 minutes.</h1>
        <p className="section-intro">Answer a few questions about your house and project to see whether it is likely to be permitted development, need prior approval or need a planning application. Nothing you enter is sent or saved.</p>
      </div>

      <div className="tool-layout">
        <form className="form-card tool-form" onSubmit={(event) => event.preventDefault()} aria-label="Project questions">
          <fieldset>
            <legend>1. What type of home is it?</legend>
            <Choice name="Type of home" value={input.propertyType} options={propertyTypes} onChange={(value) => set("propertyType", value)} />
          </fieldset>

          {isHouse && <fieldset>
            <legend>2. What are you planning?</legend>
            <div className="tool-choice-list">
              {projects.map((project) => <label key={project.id} className={`tool-choice${input.project === project.id ? " is-selected" : ""}`}>
                <input type="radio" name="project" checked={input.project === project.id} onChange={() => setInput((current) => ({ ...current, project: project.id, height: project.id === "porch" ? 2.8 : 3.5 }))} />
                <strong>{project.label}</strong>
                <small>{project.hint}</small>
              </label>)}
            </div>
          </fieldset>}

          {isHouse && <fieldset>
            <legend>3. Size of the work</legend>
            {input.project === "rear-single" && <div className="tool-form-row">
              <NumberField label="How far it sticks out" unit="metres from the original back wall" value={input.depth} onChange={(value) => set("depth", value)} />
              <NumberField label="Height" unit="metres to the highest point" value={input.height} onChange={(value) => set("height", value)} />
            </div>}
            {input.project === "rear-double" && <>
              <NumberField label="How far it sticks out" unit="metres from the original back wall" value={input.depth} onChange={(value) => set("depth", value)} />
              <p className="tool-help">Will it be at least 7 m from the back boundary?</p>
              <Choice name="At least 7 metres from the rear boundary" value={input.boundaryClear} options={yesNo} onChange={(value) => set("boundaryClear", value)} />
            </>}
            {input.project === "side" && <>
              <p className="tool-help">How many storeys?</p>
              <Choice name="Storeys" value={String(input.sideStoreys) as "1" | "2"} options={[{ id: "1", label: "Single storey" }, { id: "2", label: "Two storeys" }]} onChange={(value) => set("sideStoreys", value === "2" ? 2 : 1)} />
              <NumberField label="Height" unit="metres to the highest point" value={input.height} onChange={(value) => set("height", value)} />
              <p className="tool-help">Will it be wider than half the width of the original house?</p>
              <Choice name="Wider than half the original house" value={input.overHalfWidth} options={yesNo} onChange={(value) => set("overHalfWidth", value)} />
            </>}
            {input.project === "loft" && <>
              <NumberField label="Extra roof space added" unit="cubic metres (your designer can work this out; a typical rear dormer adds 25–45 m³)" step={1} value={input.loftVolume} onChange={(value) => set("loftVolume", value)} />
              <p className="tool-help">Will a dormer face the road at the front?</p>
              <Choice name="Dormer faces the road" value={input.dormerFacesRoad} options={yesNo} onChange={(value) => set("dormerFacesRoad", value)} />
              <p className="tool-help">Will there be a balcony or raised platform?</p>
              <Choice name="Balcony" value={input.balcony} options={yesNo} onChange={(value) => set("balcony", value)} />
            </>}
            {input.project === "porch" && <>
              <div className="tool-form-row">
                <NumberField label="Floor area" unit="square metres, measured outside" value={input.porchArea} onChange={(value) => set("porchArea", value)} />
                <NumberField label="Height" unit="metres to the highest point" value={input.height} onChange={(value) => set("height", value)} />
              </div>
              <p className="tool-help">Will every part be at least 2 m from a boundary next to a road?</p>
              <Choice name="At least 2 metres from a road boundary" value={input.boundaryClear} options={yesNo} onChange={(value) => set("boundaryClear", value)} />
            </>}
          </fieldset>}

          {isHouse && <fieldset>
            <legend>4. Does any of this apply to the house? Tick all that apply.</legend>
            {designations.map((item) => <label key={item.id} className="check-row"><input type="checkbox" checked={input.designations.includes(item.id)} onChange={() => toggleDesignation(item.id)} /> <span>{item.label}</span></label>)}
            <small className="tool-help">Leave all unticked if none apply. Your council's planning map shows conservation areas and Article 4 areas.</small>
          </fieldset>}

          {isHouse && <fieldset>
            <legend>5. Has the house been extended before, since it was built?</legend>
            <Choice name="Extended before" value={input.extendedBefore} options={yesNo} onChange={(value) => set("extendedBefore", value)} />
          </fieldset>}
        </form>

        <section className="tool-result" aria-labelledby="pp-result-title" aria-live="polite">
          <p className="eyebrow"><ClipboardCheck size={14} aria-hidden="true" /> Your result</p>
          <div className={`tool-verdict is-${result.verdict}`}>
            <strong id="pp-result-title">{verdictLabels[result.verdict]}</strong>
            <p>{result.headline}</p>
          </div>
          {result.reasons.length > 0 && <><h3>Why</h3><ul>{result.reasons.map((reason) => <li key={reason}>{reason}</li>)}</ul></>}
          <h3>Next steps</h3>
          <ul>{result.nextSteps.map((step) => <li key={step}>{step}</li>)}</ul>
          <div className="form-warning" role="note"><Info size={18} aria-hidden="true" /><p><strong>A first check, not a decision.</strong> It uses the main national limits for houses in England. There are further conditions on materials, windows and roof shape. Check the <a href="https://www.planningportal.co.uk/" target="_blank" rel="noopener">Planning Portal</a> or ask the council before you build.</p></div>
          <div className="tool-actions">
            <Link className="button button-full" href={builderLink}>See local {service === "loft-conversions" ? "loft conversion" : "extension"} builders <ArrowRight size={16} aria-hidden="true" /></Link>
            <Link className="button button-outline button-full" href={briefLink}><ClipboardList size={16} aria-hidden="true" /> Turn this into a project brief</Link>
            <Link className="button button-outline button-full" href="/extension-cost-calculator/">Estimate what it will cost</Link>
            {input.propertyType !== "flat" && input.project !== "porch" && <Link className="button button-outline button-full" href="/party-wall-notice-generator/">Write a party wall notice</Link>}
            <button className="button button-outline button-full" type="button" onClick={() => window.print()}><Printer size={16} aria-hidden="true" /> Print or save as PDF</button>
          </div>
        </section>
      </div>

      <section className="tool-info" aria-labelledby="pp-more">
        <h2 id="pp-more">How this checker works</h2>
        <p>It compares your answers with the headline householder permitted development limits in the national rules for England (Classes A, B and D). Those rights apply to houses only, are measured from the house as first built, and are reduced in conservation areas, national parks and Article 4 areas. Read the full <Link href="/guides/planning-permission/">planning permission guide</Link> for the details and which council covers your address.</p>
        <p>Planning permission is separate from building regulations and party wall notices. Most extensions and loft conversions need building regulations approval even when no planning application is needed.</p>
      </section>
      <div className="tool-no-print"><FindBuildersPanel focus="extensions" showTrades /><FindBuildersPanel focus="loft-conversions" /></div>
      <div className="tool-info tool-no-print"><FaqSection faqs={faqs} title="Planning permission questions" pageUrl={new URL(PATH, SITE_ORIGIN).toString()} /></div>
    </div>
  );
}
