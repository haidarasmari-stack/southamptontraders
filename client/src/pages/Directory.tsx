import { ArrowLeft, ArrowRight, Filter, SlidersHorizontal, X } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { Link, useLocation as useRouterLocation, useParams } from "wouter";
import BuilderCard from "@/components/BuilderCard";
import SearchPanel from "@/components/SearchPanel";
import { Breadcrumbs } from "@/components/SiteFrame";
import { builders, contactScore, getBuildersForLocation, getLocation, getSponsoredServiceForSearch, getService, isBuilderSponsoredForSearch, locationName, locations, services } from "@/data/catalog";
import { usePageMeta } from "@/lib/seo";
import NotFound from "@/pages/NotFound";

const PAGE_SIZE = 15;

export default function Directory() {
  const params = useParams<{ location?: string }>();
  const locationSlug = params.location || "southampton";
  const place = getLocation(locationSlug);
  const [currentPath, setPath] = useRouterLocation();
  const [query, setQuery] = useState("");
  const [service, setService] = useState("");
  const [sortBy, setSortBy] = useState("relevance");
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [requirePhone, setRequirePhone] = useState(false);
  const [requireWebsite, setRequireWebsite] = useState(false);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const sponsoredService = service || getSponsoredServiceForSearch(query);
  const locationBuilders = useMemo(() => getBuildersForLocation(locationSlug), [locationSlug]);

  useEffect(() => {
    const requestedService = new URLSearchParams(currentPath.split("?")[1] ?? "").get("service") ?? "";
    setService(services.some((item) => item.slug === requestedService) ? requestedService : "");
  }, [currentPath]);

  usePageMeta({
    title: `Builders in ${place?.name ?? "Southampton"} | Southampton Traders`,
    description: place
      ? `Browse ${locationBuilders.length} business profiles listed in ${place.name} (${place.postcodeCoverage}). Filter by service, read their reviews and contact companies directly.`
      : "Browse builder profiles across the Southampton Traders launch areas.",
    path: `/builders/${locationSlug}/`,
    noindex: true,
  });

  const filtered = useMemo(() => {
    const text = query.trim().toLocaleLowerCase("en-GB");
    const results = locationBuilders.filter((builder) => {
      if (service && !builder.serviceSlugs.includes(service)) return false;
      if (requirePhone && !builder.Phone_Number) return false;
      if (requireWebsite && !builder.Website_URL) return false;
      if (text) {
        const searchable = [
          builder.Business_Name,
          builder.Unique_Profile_Summary,
          builder.Full_Address_Or_Postcode,
          ...builder.serviceSlugs,
          ...builder.locationSlugs,
        ].join(" ").toLocaleLowerCase("en-GB");
        if (!searchable.includes(text)) return false;
      }
      return true;
    });
    return [...results].sort((left, right) => {
      const leftSponsored = isBuilderSponsoredForSearch(left, sponsoredService || undefined) ? 0 : 1;
      const rightSponsored = isBuilderSponsoredForSearch(right, sponsoredService || undefined) ? 0 : 1;
      if (leftSponsored !== rightSponsored) return leftSponsored - rightSponsored;
      return sortBy === "name"
        ? left.Business_Name.localeCompare(right.Business_Name, "en-GB", { sensitivity: "base" })
        : contactScore(right) - contactScore(left);
    });
  }, [locationBuilders, query, service, sortBy, sponsoredService, requirePhone, requireWebsite]);

  useEffect(() => {
    setVisibleCount(PAGE_SIZE);
  }, [locationSlug, query, service, sortBy, requirePhone, requireWebsite]);

  const serviceCounts = useMemo(
    () => services
      .map((item) => ({ ...item, count: locationBuilders.filter((builder) => builder.serviceSlugs.includes(item.slug)).length }))
      .filter((item) => item.count > 0),
    [locationBuilders],
  );
  const visible = filtered.slice(0, visibleCount);
  const remaining = filtered.length - visible.length;

  if (!place) return <NotFound />;

  const clearFilters = () => {
    setQuery("");
    setService("");
    setRequirePhone(false);
    setRequireWebsite(false);
    setPath(`/builders/${locationSlug}/`);
  };

  const changeLocation = (nextLocation: string) => {
    const params = new URLSearchParams();
    if (service) params.set("service", service);
    const queryString = params.toString();
    setPath(`/builders/${nextLocation}/${queryString ? `?${queryString}` : ""}`);
  };

  return <div className="page wrap">
    <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Builders", href: "/locations/southampton/" }, { label: place.name }]} />
    <div className="page-heading directory-heading">
      <div><p className="eyebrow">Southampton & Hampshire · Builder directory</p><h1>Builders in {place.name}</h1><p className="section-intro">{locationBuilders.length} businesses are currently listed for this launch area ({place.postcodeCoverage}). This is a researched, non-exhaustive directory; confirm current details directly with each company.</p></div>
      <Link className="text-link" href="/how-it-works/">How listings work <ArrowRight size={16} aria-hidden="true" /></Link>
    </div>
    <div className="directory-search-wrap"><SearchPanel compact initialPlace={locationSlug} initialService={service} /></div>
    <div className="directory-layout">
      <aside className={`filter-panel${filtersOpen ? " filters-open" : ""}`} aria-label="Builder filters">
        <div className="filter-heading"><h2><SlidersHorizontal size={18} aria-hidden="true" /> Filters</h2><button type="button" className="icon-button filter-close" onClick={() => setFiltersOpen(false)} aria-label="Close filters"><X size={18} /></button></div>
        <label className="field-label" htmlFor="filter-search">Search profiles</label>
        <input id="filter-search" type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Business, service or postcode" />
        <label className="field-label" htmlFor="filter-service">Service</label>
        <select id="filter-service" value={service} onChange={(event) => setService(event.target.value)}><option value="">All services</option>{services.map((item) => <option key={item.slug} value={item.slug}>{item.name}</option>)}</select>
        <label className="field-label" htmlFor="filter-place">Location</label>
        <select id="filter-place" value={locationSlug} onChange={(event) => changeLocation(event.target.value)}>{locations.map((item) => <option key={item.slug} value={item.slug}>{item.name}</option>)}</select>
        <fieldset className="filter-checks">
          <legend className="field-label">Contact details</legend>
          <label className="check-row"><input type="checkbox" checked={requirePhone} onChange={(event) => setRequirePhone(event.target.checked)} /> Has a phone number</label>
          <label className="check-row"><input type="checkbox" checked={requireWebsite} onChange={(event) => setRequireWebsite(event.target.checked)} /> Has a website</label>
        </fieldset>
        <button className="button button-outline filter-clear" type="button" onClick={clearFilters}>Clear filters</button>
      </aside>
      {filtersOpen && <button className="filter-backdrop" type="button" onClick={() => setFiltersOpen(false)} aria-label="Close filter panel" />}
      <section className="results-column" aria-labelledby="results-heading" aria-live="polite">
        <h2 id="results-heading" className="sr-only">Results</h2>
        <div className="results-toolbar"><p><strong>{filtered.length}</strong> {filtered.length === 1 ? "business" : "businesses"} listed in {place.name}</p><button className="filter-toggle" type="button" onClick={() => setFiltersOpen(true)} aria-expanded={filtersOpen}><Filter size={17} aria-hidden="true" /> Filters</button><label className="sort-label" htmlFor="sort-results">Sort by</label><select id="sort-results" value={sortBy} onChange={(event) => setSortBy(event.target.value)}><option value="relevance">Default</option><option value="name">Business name</option></select></div>
        <div className="service-pill-row" role="group" aria-label="Quick service filter">
          <button type="button" className={service ? "service-pill" : "service-pill is-active"} aria-pressed={!service} onClick={() => setService("")}>All <span>{locationBuilders.length}</span></button>
          {serviceCounts.map((item) => <button type="button" key={item.slug} className={service === item.slug ? "service-pill is-active" : "service-pill"} aria-pressed={service === item.slug} onClick={() => setService(service === item.slug ? "" : item.slug)}>{item.name} <span>{item.count}</span></button>)}
        </div>
        {filtered.length > 0 ? <><div className="builder-card-list">{visible.map((builder) => <BuilderCard key={builder.slug} builder={builder} sponsored={isBuilderSponsoredForSearch(builder, sponsoredService || undefined)} />)}</div>
          {remaining > 0 && <div className="results-more"><p>Showing {visible.length} of {filtered.length}</p><button type="button" className="button button-outline" onClick={() => setVisibleCount((count) => count + PAGE_SIZE)}>Show {Math.min(PAGE_SIZE, remaining)} more</button></div>}</> : <div className="empty-state"><span className="empty-icon"><Filter size={21} aria-hidden="true" /></span><h2>No businesses match those filters</h2><p>Try a different service, search term or launch area.</p><button type="button" className="button" onClick={clearFilters}>Show all businesses <ArrowLeft size={16} aria-hidden="true" /></button></div>}
        <p className="results-disclaimer">Business details are compiled from public company or trade sources. Being listed is not an endorsement; each profile links to the business's customer reviews. Details and availability can change; confirm them directly.</p>
      </section>
    </div>
    <section className="browse-more"><h2>Browse another launch area</h2><div className="inline-link-list">{locations.filter((item) => item.slug !== locationSlug).map((item) => <Link key={item.slug} href={`/builders/${item.slug}/`}>{item.name} <span className="area-link-count">({getBuildersForLocation(item.slug).length})</span><ArrowRight size={14} aria-hidden="true" /></Link>)}</div></section>
    <div className="sr-only">Current location: {locationName(locationSlug)}. {getService(service)?.name ?? "All services"}. {builders.length} businesses are currently in the directory.</div>
  </div>;
}
