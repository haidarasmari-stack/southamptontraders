import { ArrowRight, BookOpenCheck } from "lucide-react";
import { Link } from "wouter";
import { Breadcrumbs } from "@/components/SiteFrame";
import { usePageMeta } from "@/lib/seo";

const pageMeta = {
  title: "Homeowner Guides: Extensions & Lofts | Southampton Traders",
  description: "Practical guides to planning home extensions and loft conversions, choosing builders and comparing quotes in Southampton, with checks to make before you hire.",
  path: "/homeowner-guides/",
};

export default function HomeownerGuides() {
  usePageMeta(pageMeta);

  return <div className="page wrap narrow-page">
    <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Homeowner guides" }]} />
    <div className="page-heading content-page-heading">
      <span className="browse-icon"><BookOpenCheck size={21} aria-hidden="true" /></span>
      <p className="eyebrow">Plan with clearer questions</p>
      <h1>Homeowner guides to building work and builders</h1>
      <p className="section-intro">Use these practical prompts to shape your project, speak with tradespeople and compare the information in their quotes. Every business we list is researched from public records; <Link href="/reviews/">see what we check</Link> and what to confirm yourself before you sign. Local news and cost updates are on <Link href="/blog/">the blog</Link>.</p>
      <div className="content-page-cta" aria-label="Detailed project guides">
        <Link className="button button-outline" href="/extension-cost-calculator/">Extension cost calculator <ArrowRight size={16} aria-hidden="true" /></Link>
        <Link className="button button-outline" href="/guides/home-extension-planning/">House extension planning guide <ArrowRight size={16} aria-hidden="true" /></Link>
        <Link className="button button-outline" href="/guides/loft-conversion/">What is a loft conversion? <ArrowRight size={16} aria-hidden="true" /></Link>
        <Link className="button button-outline" href="/guides/checking-a-builder/">How to check a builder <ArrowRight size={16} aria-hidden="true" /></Link>
        <Link className="button button-outline" href="/guides/planning-permission/">Do I need planning permission? <ArrowRight size={16} aria-hidden="true" /></Link>
        <Link className="button button-outline" href="/guides/party-wall-agreements/">Party wall agreements <ArrowRight size={16} aria-hidden="true" /></Link>
        <Link className="button button-outline" href="/guides/building-regulations-southampton/">Building regulations and building control <ArrowRight size={16} aria-hidden="true" /></Link>
        <Link className="button button-outline" href="/guides/building-project-timeline/">How long does building work take? <ArrowRight size={16} aria-hidden="true" /></Link>
        <Link className="button button-outline" href="/guides/hmo-rules-southampton/">HMO rules in Southampton <ArrowRight size={16} aria-hidden="true" /></Link>
        <Link className="button button-outline" href="/guides/southampton-trades-report-2026/">Southampton trades report 2026 <ArrowRight size={16} aria-hidden="true" /></Link>
        <Link className="button button-outline" href="/free-tools/">All free tools <ArrowRight size={16} aria-hidden="true" /></Link>
        <Link className="button button-outline" href="/guides/loft-conversions-southampton/">Loft conversions in Southampton <ArrowRight size={16} aria-hidden="true" /></Link>
        <Link className="button button-outline" href="/guides/house-extensions-winchester/">House extensions in Winchester <ArrowRight size={16} aria-hidden="true" /></Link>
        <Link className="button button-outline" href="/guides/extensions-totton-new-forest/">Extensions in Totton and the New Forest <ArrowRight size={16} aria-hidden="true" /></Link>
        <Link className="button button-outline" href="/guides/planning-permission-southampton/">Planning permission in Southampton <ArrowRight size={16} aria-hidden="true" /></Link>
        <Link className="button button-outline" href="/guides/extension-costs-hampshire/">Extension costs in Hampshire <ArrowRight size={16} aria-hidden="true" /></Link>
        <Link className="button button-outline" href="/guides/boiler-replacement-cost-southampton/">New boiler costs <ArrowRight size={16} aria-hidden="true" /></Link>
        <Link className="button button-outline" href="/guides/rewiring-cost-southampton/">House rewiring costs <ArrowRight size={16} aria-hidden="true" /></Link>
        <Link className="button button-outline" href="/guides/new-roof-cost-southampton/">New roof costs <ArrowRight size={16} aria-hidden="true" /></Link>
        <Link className="button button-outline" href="/guides/bathroom-cost-southampton/">New bathroom costs <ArrowRight size={16} aria-hidden="true" /></Link>
        <Link className="button button-outline" href="/guides/damp-proofing-cost-southampton/">Damp proofing costs <ArrowRight size={16} aria-hidden="true" /></Link>
      </div>
    </div>

    <article className="policy-content homeowner-guide-content">
      <section aria-labelledby="reliable-builder">
        <h2 id="reliable-builder">How to find a reliable builder</h2>
        <p>Start with the work you need and look for builders whose stated services and area fit the project. Ask for relevant examples, who will manage the job, what work is included, and whether the people doing specialist tasks are appropriately qualified for them. Contact previous clients if the builder can provide references, and check business details and any relevant insurance or credentials directly with the provider. Ask questions, check the answers, and make your own decision: a directory listing is not a guarantee or endorsement.</p>
        <h3>Questions to ask builders</h3>
        <p>Ask who your main contact will be, who will carry out each part of the work, what is excluded, how changes are agreed, how the site will be kept safe and accessible, what the expected sequence is, and how delays or defects will be handled. Request written answers and make sure you understand them before agreeing to proceed.</p>
        <p>People searching for the <strong>best builders in Southampton</strong> should compare fit for their particular project rather than rely on a universal ranking. Our <Link href="/locations/southampton/">Southampton builder directory</Link> shows the businesses currently listed and the service information available for each; listings are not recommendations.</p>
      </section>

      <section aria-labelledby="project-choice">
        <h2 id="project-choice">Renovation vs extension: which suits your home?</h2>
        <p>A renovation changes or improves space within the existing building. An extension adds floor area beyond the current footprint. The right option depends on the space you need, the existing layout and structure, the site, your budget and the disruption you can accommodate. Write down what is not working in the home before deciding which type of work might solve it.</p>
        <h3>Extension vs loft conversion</h3>
        <p>An extension creates space outward from the building; a loft conversion adapts space within the roof. Compare usable room shape, access, daylight, headroom, structure, storage, disruption and professional design or approval needs. A suitable designer or building professional can assess what is feasible in your specific property. Read the <Link href="/guides/home-extension-planning/">house extension planning guide</Link> or the <Link href="/guides/loft-conversion/">loft conversion guide</Link>, or browse <Link href="/services/extensions/">extension builders</Link> and <Link href="/services/loft-conversions/">loft-conversion listings</Link>. Directory listings are not recommendations.</p>
      </section>

      <section aria-labelledby="compare-quotes">
        <h2 id="compare-quotes">How to compare builder quotes</h2>
        <p>To compare builder quotes fairly, give each builder the same drawings, specification and scope, then check what each price includes and excludes. Compare materials and allowances, preparation and finishing, waste removal, access arrangements, project duration, payment stages, tax treatment where stated, and how variations are priced. Ask each builder to explain unclear assumptions in writing. A lower headline total may cover a different scope, so do not compare totals alone.</p>
        <h3>Builder quote comparison: make a like-for-like list</h3>
        <p>Put each quote alongside the same checklist: work items, quantities or allowances, specified products, exclusions, start and completion assumptions, payment schedule, change process and quote validity. Record unanswered questions and ask all bidders the same follow-up where possible. Southampton Traders does not assess, verify or negotiate quotes; the comparison is for you to make directly with the businesses.</p>
        <h3>Project brief for builders</h3>
        <p>A useful project brief for builders states the property area, desired outcome, rooms or parts of the home affected, known constraints, preferred materials or finishes, timing expectations and the drawings or specifications available. Separate confirmed requirements from ideas still open to discussion. Avoid sending sensitive personal details in an initial brief. Use the <Link href="/project-brief/">project brief tool</Link> to draft an outline in your browser; it is not sent or saved by this site.</p>
      </section>

      <section aria-labelledby="costs-and-pricing">
        <h2 id="costs-and-pricing">Roofing and brickwork costs: what affects a quote?</h2>
        <p>Roofing costs can depend on roof area and shape, access and scaffold needs, the existing covering and its condition, materials, insulation or repairs included, and disposal arrangements. Brickwork costs can vary with the amount and type of work, access, brick and mortar specification, preparation, structural requirements and making good. These are factors to ask about, not price estimates; this site does not publish a verified local price guide. Request an itemised assessment based on the actual property and scope.</p>
        <h3>Fixed price or day rate for a building project?</h3>
        <p>A fixed price can make the agreed scope and total easier to understand, but check assumptions, exclusions and the process for changes. A day rate charges for time and should explain the rate, expected crew, how time is recorded, materials and any other costs, plus how the total will be kept under review. Neither approach removes the need for a written scope and clear change approval. Ask the builder which arrangement suits the known and unknown parts of your project and get the terms in writing.</p>
      </section>

      <section aria-labelledby="materials-calculators">
        <h2 id="materials-calculators">Work out materials and budgets before you get quotes</h2>
        <p>Knowing roughly how much material a job needs makes it easier to check the quantities and allowances in a quote. <a href="https://bricksums.co.uk/" target="_blank" rel="noopener">BrickSums</a> has free UK calculators for <a href="https://bricksums.co.uk/brick-calculator/" target="_blank" rel="noopener">bricks and blocks</a>, <a href="https://bricksums.co.uk/concrete-calculator/" target="_blank" rel="noopener">concrete</a>, <a href="https://bricksums.co.uk/plaster-calculator/" target="_blank" rel="noopener">plaster</a>, <a href="https://bricksums.co.uk/skip-size-calculator/" target="_blank" rel="noopener">skip sizes</a> and the <a href="https://bricksums.co.uk/extension-cost-calculator/" target="_blank" rel="noopener">fees and contingency on an extension</a>, plus <a href="https://bricksums.co.uk/guides/" target="_blank" rel="noopener">step-by-step guides</a>. BrickSums is a separate site from the same owner; its results are planning estimates, not quotes or local prices.</p>
      </section>

      <div className="content-page-cta">
        <Link className="button" href="/locations/southampton/">Browse Southampton builders <ArrowRight size={16} aria-hidden="true" /></Link>
        <Link className="button button-outline" href="/project-brief/">Prepare a project brief <ArrowRight size={16} aria-hidden="true" /></Link>
      </div>
    </article>
  </div>;
}
