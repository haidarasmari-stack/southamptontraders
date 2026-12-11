import { Search } from "lucide-react";
import type { FormEvent } from "react";
import { useEffect, useState } from "react";
import { useLocation } from "wouter";
import { locations, services } from "@/data/catalog";
import { hasTradeAreaPage, trades } from "@/data/trades";

/** Where a search goes: the builder filter for building work, or the trade's town page (or hub filtered to that area). */
export function searchDestination(service: string, place: string) {
  const area = place || "southampton";
  if (service.startsWith("trade:")) {
    const tradeSlug = service.slice("trade:".length);
    return hasTradeAreaPage(tradeSlug, area) ? `/${tradeSlug}/${area}/` : `/${tradeSlug}/?area=${area}`;
  }
  return `/builders/${area}/${service ? `?service=${service}` : ""}`;
}

type SearchPanelProps = { compact?: boolean; initialPlace?: string; initialService?: string };

export default function SearchPanel({ compact = false, initialPlace = "southampton", initialService = "" }: SearchPanelProps) {
  const [, setLocation] = useLocation();
  const [service, setService] = useState(initialService);
  const [place, setPlace] = useState(initialPlace);

  useEffect(() => setPlace(initialPlace), [initialPlace]);
  useEffect(() => setService(initialService), [initialService]);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const destination = searchDestination(service, place);
    // Trade pages read ?area= on load, so leave the single-page router for them.
    if (destination.includes("?area=")) window.location.assign(destination);
    else setLocation(destination);
  }
  return <form className={`search-panel${compact ? " search-panel-compact" : ""}`} onSubmit={submit} aria-label="Search builders and local trades by service and location">
    <div className="search-field"><label htmlFor={compact ? "service-search-compact" : "service-search"}>What do you need?</label><select id={compact ? "service-search-compact" : "service-search"} value={service} onChange={(event) => setService(event.target.value)}><option value="">All building work</option><optgroup label="Building work">{services.map((item) => <option key={item.slug} value={item.slug}>{item.name}</option>)}</optgroup><optgroup label="Other trades">{trades.map((trade) => <option key={trade.slug} value={`trade:${trade.slug}`}>{trade.plural}</option>)}</optgroup></select></div>
    <div className="search-field search-place-field"><label htmlFor={compact ? "location-search-compact" : "location-search"}>Where?</label><select id={compact ? "location-search-compact" : "location-search"} value={place} onChange={(event) => setPlace(event.target.value)}>{locations.map((item) => <option key={item.slug} value={item.slug}>{item.name}</option>)}</select></div>
    <button className="button search-submit" type="submit"><Search size={18} aria-hidden="true" /><span>Search</span></button>
  </form>;
}
