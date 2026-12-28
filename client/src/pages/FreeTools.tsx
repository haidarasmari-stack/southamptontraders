import { ArrowRight, Calculator, ClipboardCheck, ClipboardList, FileText, Home, MailOpen, Receipt, Search, Star } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Link } from "wouter";
import { Breadcrumbs } from "@/components/SiteFrame";
import { freeTools, type FreeTool } from "@/data/freeTools";
import { metaForPath, usePageMeta } from "@/lib/seo";
import "./FreeTools.css";

const PATH = "/free-tools/";

const icons: Record<string, LucideIcon> = {
  "/extension-cost-calculator/": Calculator,
  "/loft-conversion-cost-calculator/": Home,
  "/planning-permission-checker/": ClipboardCheck,
  "/party-wall-notice-generator/": FileText,
  "/party-wall-notice-reply/": MailOpen,
  "/project-brief/": ClipboardList,
  "/quote-and-invoice-maker/": Receipt,
  "/google-search-preview-tool/": Search,
  "/review-request-message-maker/": Star,
};

function ToolCard({ tool }: { tool: FreeTool }) {
  const Icon = icons[tool.path] ?? Calculator;
  return <Link className="tool-hub-card" href={tool.path}>
    <Icon size={24} aria-hidden="true" />
    <h3>{tool.name}</h3>
    <p>{tool.summary}</p>
    <span>Open the tool <ArrowRight size={14} aria-hidden="true" /></span>
  </Link>;
}

export default function FreeTools() {
  usePageMeta(metaForPath(PATH));
  return (
    <div className="page wrap tool-page">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Free tools" }]} />
      <div className="page-heading">
        <p className="eyebrow">Free · No sign-up · Nothing saved</p>
        <h1>Free tools for homeowners and builders.</h1>
        <p className="section-intro">Calculators, checkers and templates for building work in Southampton and Hampshire. Every tool runs in your browser, and nothing you type is sent or stored.</p>
      </div>
      <section className="tool-hub-section" aria-labelledby="hub-homeowners">
        <h2 id="hub-homeowners">For homeowners planning building work</h2>
        <p className="section-intro">Work out costs, check the rules and get organised before you ask builders for quotes.</p>
        <div className="tool-hub-grid">{freeTools.filter((tool) => tool.audience === "homeowners").map((tool) => <ToolCard key={tool.path} tool={tool} />)}</div>
      </section>
      <section className="tool-hub-section" aria-labelledby="hub-trades">
        <h2 id="hub-trades">For builders and tradespeople</h2>
        <p className="section-intro">Quote faster, look better in Google and build up your reviews.</p>
        <div className="tool-hub-grid">{freeTools.filter((tool) => tool.audience === "trades").map((tool) => <ToolCard key={tool.path} tool={tool} />)}</div>
      </section>
      <section className="tool-info" aria-labelledby="hub-next">
        <h2 id="hub-next">Ready to find a builder?</h2>
        <p>Browse builder profiles across Southampton, Eastleigh, Fareham, Winchester, Totton, Hedge End and Romsey, or read the <Link href="/homeowner-guides/">homeowner guides</Link> first.</p>
        <p><Link className="button" href="/locations/southampton/">Find a builder <ArrowRight size={16} aria-hidden="true" /></Link></p>
      </section>
    </div>
  );
}
