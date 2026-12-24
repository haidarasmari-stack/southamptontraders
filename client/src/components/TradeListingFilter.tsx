import { Search, X } from "lucide-react";
import { useEffect, useMemo, useState, type ReactNode } from "react";
import BuilderCard from "@/components/BuilderCard";
import TraderCard from "@/components/TraderCard";
import { getLocation, serviceName, type BuilderProfile } from "@/data/catalog";
import { cardSpeciality, glanceFacts } from "@/data/listingFacts";
import { tradeFilterChips, type Trader } from "@/data/trades";

export type ListingGroup = { id: string; label: string; heading?: ReactNode; note?: ReactNode; traders: Trader[]; catalog: BuilderProfile[] };

type Item = { key: string; name: string; credentials: string; services: string; node: ReactNode };

function traderItem(trader: Trader): Item {
  return {
    key: `t-${trader.trade}-${trader.slug}`,
    name: trader.name,
    credentials: trader.credentials.map((fact) => `${fact.label} ${fact.detail}`).join(" "),
    services: trader.services.join(" "),
    node: <TraderCard key={`t-${trader.trade}-${trader.slug}`} trader={trader} />,
  };
}

function builderItem(builder: BuilderProfile): Item {
  return {
    key: `b-${builder.slug}`,
    name: builder.Business_Name,
    credentials: glanceFacts(builder).map((fact) => `${fact.label} ${fact.detail}`).join(" "),
    services: `${cardSpeciality(builder)} ${builder.serviceSlugs.map(serviceName).join(" ")}`,
    node: <BuilderCard key={`b-${builder.slug}`} builder={builder} />,
  };
}

function matches(item: Item, query: string, chipIds: string[]) {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const haystack = `${item.name} ${item.services} ${item.credentials}`.toLowerCase();
  if (!words.every((word) => haystack.includes(word))) return false;
  return chipIds.every((id) => {
    const chip = tradeFilterChips.find((entry) => entry.id === id);
    return !chip || chip.pattern.test(chip.field === "services" ? item.services : item.credentials);
  });
}

/**
 * Listing cards with a name/service search, registration filters and (on hub pages) an area picker.
 * With no filter set, every card renders, so the prerendered page lists the full directory.
 */
export default function TradeListingFilter({ groups, tradeLabel, showAreaFilter = false }: { groups: ListingGroup[]; tradeLabel: string; showAreaFilter?: boolean }) {
  const [query, setQuery] = useState("");
  const [area, setArea] = useState("");
  const [chipIds, setChipIds] = useState<string[]>([]);
  const [missingArea, setMissingArea] = useState("");

  useEffect(() => {
    if (!showAreaFilter) return;
    const wanted = new URLSearchParams(window.location.search).get("area");
    if (wanted && groups.some((group) => group.id === wanted)) setArea(wanted);
    else if (wanted && getLocation(wanted)) setMissingArea(getLocation(wanted)!.name);
    // Read the URL once on load; later changes come from the area picker.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const itemGroups = useMemo(() => groups.map((group) => ({ group, items: [...group.traders.map(traderItem), ...group.catalog.map(builderItem)] })), [groups]);
  const allItems = itemGroups.flatMap((entry) => entry.items);
  const chips = tradeFilterChips.filter((chip) => allItems.some((item) => chip.pattern.test(chip.field === "services" ? item.services : item.credentials)));
  const filtering = Boolean(query.trim() || area || chipIds.length);
  const visible = itemGroups
    .filter((entry) => !area || entry.group.id === area)
    .map((entry) => ({ ...entry, items: entry.items.filter((item) => matches(item, query, chipIds)) }))
    .filter((entry) => entry.items.length > 0);
  const shown = visible.reduce((total, entry) => total + entry.items.length, 0);
  const clear = () => { setQuery(""); setArea(""); setChipIds([]); };
  const toggleChip = (id: string) => setChipIds((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id]);

  return <>
    {allItems.length >= 4 && <form className="trade-filter" role="search" aria-label={`Filter ${tradeLabel}`} onSubmit={(event) => event.preventDefault()}>
      <div className="trade-filter-row">
        <label className="trade-filter-search"><span className="sr-only">Search by name or service</span><Search size={16} aria-hidden="true" /><input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search by name or service, e.g. boiler" /></label>
        {showAreaFilter && groups.length > 1 && <label className="trade-filter-area"><span className="sr-only">Area</span><select value={area} onChange={(event) => setArea(event.target.value)}><option value="">All areas</option>{groups.map((group) => <option key={group.id} value={group.id}>{group.label} ({group.traders.length + group.catalog.length})</option>)}</select></label>}
      </div>
      {chips.length > 0 && <div className="trade-filter-chips" aria-label="Show only">
        {chips.map((chip) => <button key={chip.id} type="button" className={chipIds.includes(chip.id) ? "trade-chip trade-chip-on" : "trade-chip"} aria-pressed={chipIds.includes(chip.id)} onClick={() => toggleChip(chip.id)}>{chip.label}</button>)}
      </div>}
      {missingArea && !area && <p className="trade-filter-status">No {tradeLabel} are listed in {missingArea} yet, so all areas are shown. Many firms travel, so check the nearest towns.</p>}
      <p className="trade-filter-status" role="status">{filtering ? <>Showing {shown} of {allItems.length} {tradeLabel}. <button type="button" className="text-link trade-filter-clear" onClick={clear}><X size={13} aria-hidden="true" />Clear filters</button></> : <>{allItems.length} {tradeLabel} listed. Filters show only what each business's own sources state.</>}</p>
    </form>}

    {visible.map(({ group, items }) => group.heading
      ? <section className="section-block" key={group.id} aria-labelledby={`area-${group.id}`}>{group.heading}<div className="builder-card-list">{items.map((item) => item.node)}</div>{group.note}</section>
      : <div className="builder-card-list" key={group.id}>{items.map((item) => item.node)}</div>)}
    {filtering && shown === 0 && <div className="empty-state"><h2>No listings match those filters</h2><p>Try fewer filters, or another area.</p><button type="button" className="button button-outline" onClick={clear}>Clear filters</button></div>}
  </>;
}
