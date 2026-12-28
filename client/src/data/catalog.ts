import importedBuilders from "./builders.json";
import { pageCount, pagePath } from "./locality";
import placementOverrides from "./listing-placement-overrides.json";

export type Service = {
  slug: string;
  name: string;
  description: string;
  icon: string;
};

export type Location = {
  slug: string;
  name: string;
  description: string;
  postcodeCoverage: string;
  /** Local, factual context shown near the top of the location page. */
  areaGuide?: string;
};

export type BuilderCsvRow = {
  slug: string;
  Business_Name: string;
  Primary_Location: string;
  Full_Address_Or_Postcode: string;
  Phone_Number: string;
  Website_URL: string;
  Primary_Service: string;
  Secondary_Services: string;
  SEO_Meta_Title: string;
  SEO_Meta_Description: string;
  Unique_Profile_Summary: string;
};

export type BuilderProfile = BuilderCsvRow & {
  name: string;
  summary: string;
  serviceSlugs: string[];
  locationSlugs: string[];
  sponsoredServiceSlugs: string[];
  sponsoredInGeneralSearch: boolean;
  primaryServiceSlug: string;
};

/** Every builder service category, including the three now merged into trade pages. Used to read builder data. */
export const allServices: Service[] = [
  { slug: "extensions", name: "Extensions", description: "Browse local builder profiles that list extensions among their services.", icon: "addition" },
  { slug: "renovations", name: "Renovations", description: "Browse Hampshire businesses listing residential renovation services.", icon: "refresh" },
  { slug: "loft-conversions", name: "Loft conversions", description: "Find directory profiles that list loft conversions as a service.", icon: "roof" },
  { slug: "new-builds", name: "New builds", description: "Explore businesses listing new-build work among their services.", icon: "home" },
  { slug: "brickwork", name: "Brickwork", description: "Browse local business profiles that list brickwork services.", icon: "brick" },
  { slug: "roofing", name: "Roofing", description: "Find businesses listing roofing services across the launch areas.", icon: "roof" },
  { slug: "plastering", name: "Plastering", description: "Browse directory profiles that list plastering among their services.", icon: "wall" },
  { slug: "groundworks", name: "Groundworks", description: "Explore businesses listing groundworks services in Hampshire.", icon: "ground" },
  { slug: "kitchens-and-bathrooms", name: "Kitchens & bathrooms", description: "Browse profiles listing kitchen and bathroom services.", icon: "kitchen" },
  { slug: "electrical-services", name: "Electrical services", description: "Browse local businesses that list electrical services.", icon: "bolt" },
  { slug: "carpentry-and-joinery", name: "Carpentry & joinery", description: "Browse businesses that list carpentry and joinery services.", icon: "hammer" },
  { slug: "plumbing", name: "Plumbing", description: "Browse local business profiles that list plumbing services.", icon: "pipe" },
];

export const locations: Location[] = [
  { slug: "southampton", name: "Southampton", description: "Compare local builders in Southampton for extensions, loft conversions, renovations and new builds, with phone numbers, websites and the planning rules to check first.", postcodeCoverage: "SO14–SO19", areaGuide: "Southampton's SO14 to SO19 postcodes cover the city centre and Ocean Village (SO14), Shirley and Freemantle (SO15), Bassett and Lordshill (SO16), Portswood and Highfield (SO17), Bitterne (SO18) and Woolston and Sholing (SO19). Many streets in Shirley, Freemantle and Portswood are lined with Victorian and Edwardian terraces, where rear extensions and loft conversions are common ways to add space. Southampton City Council handles planning and building control for the city." },
  { slug: "eastleigh", name: "Eastleigh", description: "Compare local builders in Eastleigh for extensions, loft conversions, renovations and new builds, with phone numbers, websites and the planning rules to check first.", postcodeCoverage: "SO50, SO53", areaGuide: "The Eastleigh area covers SO50 (Eastleigh town, Bishopstoke, Fair Oak and Boyatt Wood) and SO53 (Chandler's Ford and Valley Park). Eastleigh Borough Council handles planning applications for most of it, but Valley Park and the Ampfield side of Chandler's Ford are in Test Valley, so Test Valley Borough Council decides those. Check permitted development limits with the council before you design a rear extension or loft conversion." },
  { slug: "fareham", name: "Fareham", description: "Compare local builders in Fareham for extensions, loft conversions, renovations and new builds, with phone numbers, websites and the planning rules to check first.", postcodeCoverage: "PO14–PO17", areaGuide: "The Fareham area covers PO14 to PO17, including Stubbington, Titchfield and Hill Head (PO14), Segensworth and Whiteley (PO15), Fareham town centre and Portchester (PO16), and Wickham and Knowle (PO17). Most of the area is handled by Fareham Borough Council, but Wickham and part of Whiteley fall within Winchester City Council's district, so check which council covers your address before applying for planning permission." },
  { slug: "new-forest", name: "New Forest", description: "Compare local builders in the New Forest for extensions, loft conversions, renovations and new builds, with phone numbers, websites and the planning rules to check first.", postcodeCoverage: "New Forest District & nearby SP6", areaGuide: "This area covers builders based in or serving the New Forest District, including towns such as Lymington, New Milton, Ringwood, Hythe and Fordingbridge. New Forest District Council handles planning for most of the district, but villages inside the New Forest National Park, such as Lyndhurst and Brockenhurst, have planning applications decided by the New Forest National Park Authority. Outside its four main villages (Ashurst, Brockenhurst, Lyndhurst and Sway), the National Park generally limits house extensions to 30% of the original floorspace." },
  { slug: "winchester", name: "Winchester", description: "Compare local builders in Winchester for extensions, loft conversions, renovations and new builds, with phone numbers, websites and the planning rules to check first.", postcodeCoverage: "SO21–SO23", areaGuide: "The Winchester area covers SO22 and SO23 in and around the city, including Fulflood, Weeke, Harestock, Stanmore, Badger Farm, Winnall and Kings Worthy, plus SO21 villages such as Twyford, Colden Common, Otterbourne, Sutton Scotney and Micheldever. Winchester City Council handles most planning applications, but parts of the district fall within the South Downs National Park. Much of the city centre is a conservation area with many listed buildings, where permitted development rules are tighter (for example for side extensions and dormer loft conversions), so check early whether your project needs planning permission or listed building consent." },
  { slug: "totton", name: "Totton", description: "Compare local builders in Totton for extensions, loft conversions, renovations and new builds, with phone numbers, websites and the planning rules to check first.", postcodeCoverage: "SO40", areaGuide: "Totton (SO40) sits on the western edge of Southampton, across the River Test. The SO40 postcode also covers Eling, Calmore, Testwood, Hounsdown, Netley Marsh, Marchwood and Ashurst. Most of the area is in New Forest District Council's planning area, but villages inside the New Forest National Park, such as Ashurst, have planning applications decided by the New Forest National Park Authority. Check which authority covers your address before you plan an extension or loft conversion." },
  { slug: "hedge-end", name: "Hedge End", description: "Compare local builders in Hedge End for extensions, loft conversions, renovations and new builds, with phone numbers, websites and the planning rules to check first.", postcodeCoverage: "SO30", areaGuide: "Hedge End (SO30) sits east of Southampton near junction 7 of the M27, and the postcode also covers West End and Botley. Eastleigh Borough Council handles planning and building control here. Check permitted development limits with the council before you design an extension or loft conversion." },
  { slug: "romsey", name: "Romsey", description: "Compare local builders in Romsey for extensions, loft conversions, renovations and new builds, with phone numbers, websites and the planning rules to check first.", postcodeCoverage: "SO51", areaGuide: "Romsey (SO51) covers the market town and nearby villages such as Ampfield, Braishfield, Timsbury, Awbridge, Lockerley and Wellow. Test Valley Borough Council handles planning and building control. Romsey town centre is a conservation area with many listed buildings, where permitted development rules are tighter, so check early whether your project needs planning permission or listed building consent." },
];

/**
 * Builder categories merged into the matching trade pages (electrical, plumbing and carpentry on
 * 13 Dec 2026, plastering on 14 Dec), so each trade has one list. Builders keep these services on their profiles;
 * the old /services/ pages 301 to the trade pages (see mergedServiceRedirect in trades.ts).
 */
export const MERGED_SERVICE_TRADES: Record<string, string> = {
  "electrical-services": "electricians",
  plumbing: "plumbers",
  "carpentry-and-joinery": "carpenters",
  plastering: "plasterers",
};

/** Builder service categories that still have their own pages and filters. */
export const services: Service[] = allServices.filter((service) => !MERGED_SERVICE_TRADES[service.slug]);

const serviceSlugByName: Record<string, string> = {
  Extensions: "extensions",
  Renovations: "renovations",
  "Loft conversions": "loft-conversions",
  "New builds": "new-builds",
  Brickwork: "brickwork",
  Roofing: "roofing",
  Plastering: "plastering",
  Groundworks: "groundworks",
  "Kitchens & bathrooms": "kitchens-and-bathrooms",
  "Electrical services": "electrical-services",
  "Carpentry & joinery": "carpentry-and-joinery",
  Plumbing: "plumbing",
};

const locationSlugByName: Record<string, string> = Object.fromEntries(
  locations.map((location) => [location.name, location.slug]),
);

type PlacementOverride = { additionalLocationSlugs?: string[]; sponsoredServiceSlugs?: string[]; sponsoredInGeneralSearch?: boolean };
const placementByBuilder = placementOverrides as Record<string, PlacementOverride>;

export const builders: BuilderProfile[] = (importedBuilders as BuilderCsvRow[]).map((row) => {
  const serviceNames = [...new Set([row.Primary_Service, ...row.Secondary_Services.split(",")]
    .map((service) => service.trim())
    .filter(Boolean))];
  const locationSlug = locationSlugByName[row.Primary_Location];
  const placement = placementByBuilder[row.slug];
  return {
    ...row,
    name: row.Business_Name,
    summary: row.Unique_Profile_Summary,
    primaryServiceSlug: serviceSlugByName[row.Primary_Service],
    serviceSlugs: serviceNames.map((service) => serviceSlugByName[service]).filter(Boolean),
    locationSlugs: [...new Set([locationSlug, ...(placement?.additionalLocationSlugs ?? [])].filter((slug): slug is string => Boolean(slug)))],
    sponsoredServiceSlugs: placement?.sponsoredServiceSlugs ?? [],
    sponsoredInGeneralSearch: placement?.sponsoredInGeneralSearch ?? false,
  };
});

export function getService(slug: string | undefined) {
  return services.find((service) => service.slug === slug);
}

export function getLocation(slug: string | undefined) {
  return locations.find((location) => location.slug === slug);
}

export function getBuilder(slug: string | undefined) {
  return builders.find((builder) => builder.slug === slug);
}

export function getBuildersForLocation(slug: string) {
  return builders.filter((builder) => builder.locationSlugs.includes(slug));
}

export function isBuilderSponsoredForSearch(builder: BuilderProfile, serviceSlug?: string) {
  return serviceSlug
    ? builder.sponsoredServiceSlugs.includes(serviceSlug)
    : builder.sponsoredInGeneralSearch;
}

/** 2 when a profile lists both a phone number and a website, 1 for one of them, 0 for neither. */
export function contactScore(builder: Pick<BuilderProfile, "Phone_Number" | "Website_URL">) {
  return Number(Boolean(builder.Phone_Number.trim())) + Number(Boolean(builder.Website_URL.trim()));
}

/** Sponsored placements first, then profiles with the most complete contact details. The sort is stable, so ties keep catalogue order. */
export function sortSponsoredBuilders(candidates: BuilderProfile[], serviceSlug?: string) {
  return [...candidates].sort((left, right) =>
    Number(isBuilderSponsoredForSearch(right, serviceSlug)) - Number(isBuilderSponsoredForSearch(left, serviceSlug))
    || contactScore(right) - contactScore(left));
}

/** Companies House search for a business name: a next step when a profile has no phone number or website. */
export function companiesHouseSearchUrl(name: string) {
  return `https://find-and-update.company-information.service.gov.uk/search?q=${encodeURIComponent(name)}`;
}

export function getBuildersForService(slug: string) {
  return sortSponsoredBuilders(builders.filter((builder) => builder.serviceSlugs.includes(slug)), slug);
}

export function getSponsoredServiceForSearch(query: string) {
  const text = query.toLocaleLowerCase("en-GB");
  if (/\b(roof|roofing|roofer|roofers)\b/.test(text)) return "roofing";
  if (/\b(brick|brickwork|bricklayer|bricklayers)\b/.test(text)) return "brickwork";
  if (/\b(loft|lofts|attic|attics)\b/.test(text)) return "loft-conversions";
  if (/\b(kitchen|kitchens|bath|baths|bathroom|bathrooms)\b/.test(text)) return "kitchens-and-bathrooms";
  if (/\b(extension|extensions)\b/.test(text)) return "extensions";
  if (/\b(renovation|renovations|refurbishment|refurbishments)\b/.test(text)) return "renovations";
  if (/\b(plaster|plastering|plasterer|plasterers)\b/.test(text)) return "plastering";
  if (/\b(groundwork|groundworks)\b/.test(text)) return "groundworks";
  if (/\b(new[ -]?build|new[ -]?builds|new[ -]?builder|new[ -]?builders)\b/.test(text)) return "new-builds";
  return "";
}

export function serviceName(slug: string) {
  return allServices.find((service) => service.slug === slug)?.name ?? slug.replaceAll("-", " ");
}

export function locationName(slug: string) {
  return getLocation(slug)?.name ?? slug.replaceAll("-", " ");
}

export function phoneHref(phone: string) {
  const value = phone.trim();
  if (!value) return "";
  const compact = value.replace(/[()\s.-]/g, "");
  if (compact.startsWith("+")) return `tel:${compact}`;
  const digits = compact.replace(/\D/g, "");
  if (digits.startsWith("0")) return `tel:+44${digits.slice(1)}`;
  if (digits.startsWith("44")) return `tel:+${digits}`;
  return `tel:${digits}`;
}

export type ServiceSearchCopy = {
  /** The trade name people type into search, e.g. "Roofers". */
  trade: string;
  /** Optional page-heading phrase matching how people search, e.g. "Loft conversions". Defaults to the trade. */
  heading?: string;
  /** Short advice specific to this kind of work, shown on service-in-area pages. */
  checks: Array<{ heading: string; body: string }>;
};

export const serviceSearchCopy: Record<string, ServiceSearchCopy> = {
  extensions: {
    trade: "House extension builders",
    checks: [
      { heading: "Planning or permitted development", body: "Many single-storey rear extensions fall under permitted development, but limits apply to size, height and conservation areas. Check with the council's planning service before you commit to a design." },
      { heading: "Building Regulations sign-off", body: "Extensions need Building Regulations approval for structure, insulation, drainage and fire safety. Ask the builder who will submit to building control and who arranges inspections." },
      { heading: "What the quote includes", body: "Ask whether drawings, structural calculations, foundations, steelwork and the finished kitchen or flooring are included, or priced separately." },
    ],
  },
  renovations: {
    trade: "Renovation builders",
    checks: [
      { heading: "Survey before you start", body: "Older homes can hide damp, rot or outdated wiring. A survey or opening-up work before pricing reduces surprises once walls and floors are exposed." },
      { heading: "Order of trades", body: "Ask who coordinates electricians, plumbers, plasterers and decorators, and how the work will be sequenced if you are living in the property." },
      { heading: "Contingency", body: "Agree in writing how unforeseen work will be priced and approved, so changes do not appear only on the final invoice." },
    ],
  },
  "loft-conversions": {
    trade: "Loft conversion specialists",
    heading: "Loft conversions",
    checks: [
      { heading: "Head height and roof type", body: "Measure the tallest point of the loft. Roof shape, trusses and head height decide whether a rooflight, dormer, hip-to-gable or mansard conversion is realistic." },
      { heading: "Approvals and neighbours", body: "Most loft conversions need Building Regulations approval, including fire-safe escape routes. Work on a shared wall may need a Party Wall Act notice to neighbours." },
      { heading: "Stairs and services", body: "Ask where the new staircase will land, and whether heating, electrics and insulation upgrades are part of the price." },
    ],
  },
  "new-builds": {
    trade: "New build builders",
    checks: [
      { heading: "Planning permission first", body: "A new dwelling needs full planning permission. Ask builders whether they price from approved drawings or can work with your architect before approval." },
      { heading: "Structural warranty", body: "Mortgage lenders usually expect a structural warranty or professional consultant's certificate on a new home. Ask how the builder handles this." },
      { heading: "Programme and stage payments", body: "Agree a build programme and tie payments to completed stages such as foundations, wall plate, roof and first fix." },
    ],
  },
  brickwork: {
    trade: "Bricklayers",
    checks: [
      { heading: "Matching existing bricks", body: "For extensions and repairs, ask how the bricklayer will source a close brick and mortar match, and whether a sample panel is included." },
      { heading: "Walls, piers and repointing", body: "Garden walls, chimney work and repointing need different skills. Check that the profile lists the type of brickwork you need." },
      { heading: "Scaffolding and waste", body: "Confirm whether scaffolding, skip hire and clearing away are included in the price." },
    ],
  },
  roofing: {
    trade: "Roofers",
    checks: [
      { heading: "Repair or replace", body: "Ask the roofer to explain whether a leak needs a local repair or a wider re-roof, and to show photos of the problem areas." },
      { heading: "Materials and guarantees", body: "Check the tile, slate or flat-roof system being quoted, and what written guarantee covers materials and workmanship." },
      { heading: "Access and scaffolding", body: "Confirm whether scaffolding is included, how long it will stay up, and whether any neighbour access is needed." },
    ],
  },
  plastering: {
    trade: "Plasterers",
    checks: [
      { heading: "Skim, re-plaster or boarding", body: "Ask whether walls will be skimmed, fully re-plastered or plasterboarded, as each suits a different wall condition." },
      { heading: "Drying time", body: "New plaster needs time to dry before painting. Ask for drying guidance so decorating is not booked too early." },
      { heading: "Preparation and protection", body: "Confirm who removes old plaster, protects floors and fixtures, and clears up afterwards." },
    ],
  },
  groundworks: {
    trade: "Groundworkers",
    checks: [
      { heading: "Utilities and drainage", body: "Before digging, ask how underground services will be traced and whether drainage connections need building control or water company approval." },
      { heading: "Spoil removal", body: "Excavation creates a lot of spoil. Check whether muck-away, grab lorries and skips are included." },
      { heading: "Foundations and inspections", body: "For extensions and new builds, ask who books the building control foundation inspection and what happens if ground conditions change the design." },
    ],
  },
  "kitchens-and-bathrooms": {
    trade: "Kitchen & bathroom fitters",
    checks: [
      { heading: "Supply or fit only", body: "Ask whether the quote covers supplying units, worktops and sanitaryware, or fitting only items you buy yourself." },
      { heading: "Gas and electrics", body: "Gas work must be done by a Gas Safe registered engineer, and new electrical circuits in kitchens and bathrooms usually need certification. Ask who carries this out." },
      { heading: "Waterproofing and tiling", body: "For showers and wet rooms, ask how walls and floors will be tanked or waterproofed before tiling." },
    ],
  },
  "electrical-services": {
    // Dedicated electricians have their own pages at /electricians/; this page lists building firms.
    trade: "Builders offering electrical work",
    checks: [
      { heading: "Define the electrical work", body: "List each fitting, circuit, repair or upgrade you need and ask the electrician to confirm what is included in the quote." },
      { heading: "Testing and certification", body: "Before work starts, ask what testing or certification applies to the work and who will provide the paperwork when it is complete." },
      { heading: "Access and making good", body: "Check whether the price includes access equipment, lifting floorboards, chasing walls and making good after the electrical work." },
    ],
  },
  "carpentry-and-joinery": {
    trade: "Carpenters and joiners",
    checks: [
      { heading: "Fitted or made to measure", body: "Share dimensions, drawings or photographs and ask whether the work is made to measure, supplied ready-made or adapted on site." },
      { heading: "Materials and finish", body: "Confirm the timber or board material, finish, hardware and whether painting or staining is included." },
      { heading: "Structural changes", body: "If the work affects a load-bearing structure, ask who is responsible for confirming the design and any required approvals." },
    ],
  },
  plumbing: {
    // Dedicated plumbers have their own pages at /plumbers/; this page lists building firms.
    trade: "Builders offering plumbing",
    checks: [
      { heading: "Describe the problem or installation", body: "Tell the plumber which fixtures, pipes or drainage points are involved and whether the work is a repair, replacement or new installation." },
      { heading: "Parts and making good", body: "Check whether parts, disposal of old fittings, access through walls or floors and repairs to finishes are included in the quote." },
      { heading: "Gas work is a separate check", body: "If a job includes gas work, ask who will do it and verify any required registration directly with the relevant scheme before work begins." },
    ],
  },
};

/** Minimum listings before a service-in-area page is published, so no page is thin. */
export const MIN_SERVICE_AREA_PROFILES = 5;

export function serviceTrade(slug: string) {
  return serviceSearchCopy[slug]?.trade ?? `${serviceName(slug)} builders`;
}

/** Heading phrase for service pages: the way people search for the work, e.g. "Loft conversions in Totton". */
export function serviceHeading(slug: string) {
  return serviceSearchCopy[slug]?.heading ?? serviceTrade(slug);
}

export function getBuildersForServiceInLocation(serviceSlug: string, locationSlug: string) {
  return getBuildersForService(serviceSlug).filter((builder) => builder.locationSlugs.includes(locationSlug));
}

export function hasServiceAreaPage(serviceSlug: string, locationSlug: string) {
  return Boolean(getService(serviceSlug) && getLocation(locationSlug))
    && getBuildersForServiceInLocation(serviceSlug, locationSlug).length >= MIN_SERVICE_AREA_PROFILES;
}

export function getServiceAreaPages() {
  return services.flatMap((service) => locations
    .filter((location) => hasServiceAreaPage(service.slug, location.slug))
    .map((location) => ({ service, location, path: `/services/${service.slug}/${location.slug}/` })));
}

/** Page 2 onwards of every location, service and service-area list (20 profiles a page). */
export function getPagedListPaths() {
  const paged = (basePath: string, count: number) => Array.from({ length: Math.max(0, pageCount(count) - 1) }, (_, index) => pagePath(basePath, index + 2));
  return [
    ...locations.flatMap((location) => paged(`/locations/${location.slug}/`, getBuildersForLocation(location.slug).length)),
    ...services.flatMap((service) => paged(`/services/${service.slug}/`, getBuildersForService(service.slug).length)),
    ...getServiceAreaPages().flatMap((page) => paged(page.path, getBuildersForServiceInLocation(page.service.slug, page.location.slug).length)),
  ];
}
