import { useEffect } from "react";
import profilesHiddenFromSearch from "@/data/profiles-hidden-from-search.json";
import { areaDetails } from "@/data/pageContent";
import { southamptonBudget } from "@/data/serviceGuidance";
import { costGuides } from "@/data/costGuides";
import { directoryProfileTotal, trades, getTrade, getTradeByProfileBase, getTrader, hasTradeAreaPage, tradeAreaCount, tradeAreaGroups, tradeTotal, type Trade, type Trader } from "@/data/trades";
import { pageCount, parsePageParam } from "@/data/locality";
import { getNeighbourhood, neighbourhoodBuilders, neighbourhoodPath } from "@/data/neighbourhoods";
import { type BuilderProfile, builders, getBuilder, getBuildersForLocation, getBuildersForService, getBuildersForServiceInLocation, getLocation, getService, hasServiceAreaPage, serviceHeading, serviceTrade, services } from "@/data/catalog";

export const SITE_ORIGIN = "https://southamptontraders.co.uk";
export const SHARE_IMAGE = `${SITE_ORIGIN}/images/projects/roof-tiling-in-progress.webp`;

export type PageMeta = { title: string; description: string; path: string; noindex?: boolean; ogType?: "website" | "article" };

const informationPages: Record<string, PageMeta> = {
  "/homeowner-guides": { title: "Homeowner Guides: Extensions & Lofts | Southampton Traders", description: "Practical guides to planning home extensions and loft conversions, choosing builders and comparing quotes in Southampton. We add more businesses as each one is checked.", path: "/homeowner-guides/" },
  "/guides/home-extension-planning": { title: "Home Extension Planning Guide | Southampton Traders", description: "Plan a house extension with a clear brief, feasibility checks, approval questions and comparable builder quotes. Practical advice for Southampton homeowners.", path: "/guides/home-extension-planning/", ogType: "article" },
  "/guides/loft-conversion": { title: "Loft Conversion Guide | Southampton Traders", description: "Learn what a loft conversion involves, what to check before work starts and which questions to ask about design, approvals and builder quotes.", path: "/guides/loft-conversion/", ogType: "article" },
  "/guides/checking-a-builder": { title: "How to Check a Builder Before You Hire | Southampton Traders", description: "Seven checks to make before hiring a builder or tradesperson in Southampton: Companies House, insurance, TrustMark, Gas Safe, sign-off and written quotes.", path: "/guides/checking-a-builder/", ogType: "article" },
  "/guides/planning-permission": { title: "Do I Need Planning Permission? | Southampton Traders", description: "When extensions, lofts and porches need planning permission in Hampshire, how permitted development works, and which council to ask.", path: "/guides/planning-permission/", ogType: "article" },
  "/guides/party-wall-agreements": { title: "Party Wall Agreement: Notices, Costs & Timescales (2026)", description: "Do you need a party wall agreement? Which work needs notice, the 1 and 2 month notice periods, typical surveyor fees and what your neighbour can do.", path: "/guides/party-wall-agreements/", ogType: "article" },
  "/guides/loft-conversions-southampton": { title: "Loft Conversions in Southampton: Planning & Approvals", description: "Loft conversions in Southampton: permitted development limits, conservation areas, the HMO Article 4 rule, building regulations and how to compare builders.", path: "/guides/loft-conversions-southampton/", ogType: "article" },
  "/guides/house-extensions-winchester": { title: "House Extensions in Winchester: Planning Guide", description: "Planning a house extension in Winchester: conservation areas, the South Downs National Park, permitted development limits and building regulations.", path: "/guides/house-extensions-winchester/", ogType: "article" },
  "/guides/building-regulations-southampton": { title: "Building Regulations in Southampton & Hampshire (2026)", description: "Who handles building control in Southampton, Eastleigh, Fareham, Winchester, Romsey and the New Forest, how to apply, and work trades can self-certify.", path: "/guides/building-regulations-southampton/", ogType: "article" },
  "/guides/building-project-timeline": { title: "How Long Does Building Work Take? Project Timeline", description: "The fixed waits for planning, prior approval, party wall notices and building regulations, the order that saves time, and the usual causes of delay.", path: "/guides/building-project-timeline/", ogType: "article" },
  "/guides/hmo-rules-southampton": { title: "HMO Rules in Southampton: Article 4, 10% Rule & Licensing", description: "Southampton's citywide Article 4 direction, the 10% and sandwiching rules, the nine wards needing an additional HMO licence to 2030, and room size standards.", path: "/guides/hmo-rules-southampton/", ogType: "article" },
  "/guides/planning-permission-southampton": { title: "Planning Permission in Southampton: Timelines & Fees", description: "How long Southampton City Council takes to decide householder, prior approval and certificate applications, the fees from December 2026, and local rules.", path: "/guides/planning-permission-southampton/", ogType: "article" },
  "/guides/extension-costs-hampshire": { title: "Extension Costs in Hampshire: 2026 Prices", description: "How much a house extension, loft or garage conversion costs in Southampton, Winchester and South Hampshire in 2026, with fees, VAT and hidden costs.", path: "/guides/extension-costs-hampshire/", ogType: "article" },
  "/guides/southampton-trades-report-2026": { title: "Southampton Trades Report 2026: Builders and Trades in Numbers", description: "Original figures from our own Southampton and Hampshire profiles: builders and trades by area, services offered, Gas Safe, NICEIC and FMB records.", path: "/guides/southampton-trades-report-2026/", ogType: "article" },
  "/guides/extensions-totton-new-forest": { title: "Extensions in Totton & the New Forest: Planning Rules", description: "Extending a home in Totton or the New Forest: which planning authority applies, the National Park's 30% extension limit and permitted development rules.", path: "/guides/extensions-totton-new-forest/", ogType: "article" },
  "/how-it-works": { title: "How Southampton Traders works | Southampton Traders", description: "How to find, check and contact researched builders, plumbers, electricians and locksmiths in Southampton and Hampshire, and read their customer reviews.", path: "/how-it-works/" },
  "/about": { title: "About Southampton Traders | Southampton Traders", description: "Southampton Traders is run by a Southampton local who grew up in the city: a free directory of local trades built from public records, with no middleman fees.", path: "/about/" },
  "/reviews": { title: "How we check listings | Southampton Traders", description: "What Southampton Traders checks for every profile: Companies House, Gas Safe, NICEIC and Master Locksmiths registers, plus links to each business's customer reviews.", path: "/reviews/" },
  "/privacy": { title: "Privacy Policy | Southampton Traders", description: "How Southampton Traders handles form messages, what it stores in your browser, and how Google AdSense uses cookies to show ads on this site.", path: "/privacy/" },
  "/cookies": { title: "Cookies | Southampton Traders", description: "The cookies used on Southampton Traders: Google AdSense advertising cookies, consent choices for UK visitors, and the shortlist stored in your browser.", path: "/cookies/" },
  "/terms": { title: "Terms of Use | Southampton Traders", description: "The terms for using Southampton Traders, a free directory of Southampton and Hampshire trades: what listings mean, your own checks, and reporting problems.", path: "/terms/" },
  "/contact": { title: "Contact and feedback | Southampton Traders", description: "Send a question, correction or listing suggestion to the person who runs Southampton Traders.", path: "/contact/" },
  "/request-quote": { title: "How to get quotes from local businesses | Southampton Traders", description: "Get written quotes straight from Southampton and Hampshire businesses: shortlist three, send one brief, compare quotes and check registrations before you sign.", path: "/request-quote/", noindex: true },
  "/shortlist": { title: "Your shortlist | Southampton Traders", description: "Review builder and tradesperson profiles you saved in this browser and compare their listed services and contact details.", path: "/shortlist/", noindex: true },
  "/extension-cost-calculator": { title: "Extension Cost Calculator: Southampton & Hampshire", description: "Rough 2026 price ranges for house extensions, loft and garage conversions in Southampton, Eastleigh, Winchester and nearby. Free, instant, nothing saved.", path: "/extension-cost-calculator/" },
  "/free-tools": { title: "Free Tools for Homeowners & Builders | Southampton Traders", description: "Free calculators, checkers and templates for building work in Southampton: costs, planning permission, party wall notices, quotes, invoices and reviews.", path: "/free-tools/" },
  "/loft-conversion-cost-calculator": { title: "Loft Conversion Cost Calculator: Southampton (2026)", description: "How much does a loft conversion cost in Southampton and Hampshire? Rough 2026 prices for roof-window and dormer lofts, with fees and VAT. Free, nothing saved.", path: "/loft-conversion-cost-calculator/" },
  "/planning-permission-checker": { title: "Do I Need Planning Permission? Free Checker (2026)", description: "Check in 2 minutes whether your extension, loft conversion or porch is likely to need planning permission in England. Free, instant, nothing saved.", path: "/planning-permission-checker/" },
  "/party-wall-notice-generator": { title: "Free Party Wall Notice Template & Generator (2026)", description: "Create a party wall notice and reply slip for your neighbour in 5 minutes, with the correct notice period and dates. Free, print-ready, nothing saved.", path: "/party-wall-notice-generator/" },
  "/party-wall-notice-reply": { title: "Reply to a Party Wall Notice: Free Letter Template", description: "Received a party wall notice from a neighbour? See your 14-day deadline and write a letter to agree, make requests or object. Free, print-ready, nothing saved.", path: "/party-wall-notice-reply/" },
  "/quote-and-invoice-maker": { title: "Free Builder Quote & Invoice Template | Make a PDF", description: "Make a professional builder's quote or invoice in 2 minutes, with VAT, deposit and payment terms, then print or save as PDF. Free, no sign-up, nothing saved.", path: "/quote-and-invoice-maker/" },
  "/google-search-preview-tool": { title: "Google Search Preview Tool for Tradespeople (Free)", description: "See how your trades business looks in Google. Preview and score your page title and description, with suggested wording to win more clicks. Free.", path: "/google-search-preview-tool/" },
  "/review-request-message-maker": { title: "How to Ask Customers for Google Reviews: Free Messages", description: "Free review request messages for builders and trades. Write a text, WhatsApp or email with your Google review link and send it from your phone in one tap.", path: "/review-request-message-maker/" },
  "/project-brief": { title: "Prepare a builder project brief | Southampton Traders", description: "Create a copy-ready project outline to discuss with builders. It stays in page memory and is not sent or saved by Southampton Traders.", path: "/project-brief/", noindex: true },
  "/claim-your-listing": { title: "Claim Your Listing & Get a Free Website Badge", description: "Listed on Southampton Traders? Correct your details for free and add a 'Listed on Southampton Traders' badge to your website that links to your profile.", path: "/claim-your-listing/" },
  "/builder-area": { title: "Get your building business listed | Southampton Traders", description: "Builders and companies can send Southampton Traders a request to be considered for the local directory. Requests are reviewed and are not published automatically.", path: "/builder-area/", noindex: true },
  "/404": { title: "Page not found | Southampton Traders", description: "That Southampton Traders page could not be found. Browse the local builder directory instead.", path: "/404", noindex: true },
};

for (const guide of costGuides) {
  informationPages[guide.path.replace(/\/$/, "")] = { title: guide.title, description: guide.description, path: guide.path, ogType: "article" };
}

const TITLE_SUFFIX = " | Southampton Traders";

/** Keep titles within 60 characters: add the brand when it fits, otherwise fall back to a shorter phrasing. */
function fitTitle(...options: string[]) {
  for (const option of options) if (`${option}${TITLE_SUFFIX}`.length <= 60) return `${option}${TITLE_SUFFIX}`;
  for (const option of options) if (option.length <= 60) return option;
  return options[options.length - 1].slice(0, 60);
}

function fitDescription(options: string[]) {
  return options.find((option) => option.length <= 160) ?? options[options.length - 1];
}

/** First option that fits in 60 characters, without the brand suffix (Google usually shows the site name separately). */
function firstFitting(...options: string[]) {
  return options.find((option) => option.length <= 60);
}

/** The services with the most listings in an area, e.g. "extensions, renovations and loft conversions". */
function topServicesIn(locationSlug: string, limit = 3) {
  const names = services
    .map((service) => ({ name: service.name.toLowerCase(), count: getBuildersForServiceInLocation(service.slug, locationSlug).length }))
    .filter((entry) => entry.count > 0)
    .sort((left, right) => right.count - left.count)
    .slice(0, limit)
    .map((entry) => entry.name);
  return names.length > 1 ? `${names.slice(0, -1).join(", ")} and ${names[names.length - 1]}` : names[0] ?? "building work";
}

/** How a business is described in its profile title, based on its primary listed service. */
const profileRoleByService: Record<string, string> = {
  extensions: "Builder",
  renovations: "Builder",
  "new-builds": "Builder",
  "loft-conversions": "Loft Conversion Specialist",
  brickwork: "Bricklayer",
  roofing: "Roofer",
  plastering: "Plasterer",
  groundworks: "Groundworks Contractor",
  "kitchens-and-bathrooms": "Kitchen & Bathroom Fitter",
};

const UPPERCASE_KEEP = new Set(["UK", "PLC", "LLP", "CIC"]);
const LOWERCASE_WORDS = new Set(["AND", "OF", "THE"]);

/** Company names copied from Companies House are often all capitals; show them in normal case in search results. */
export function readableBusinessName(raw: string) {
  const name = raw.trim();
  if (name !== name.toUpperCase() || !/[A-Z]{4}/.test(name)) return name;
  return name.split(/(\s+)/).map((word, index) => {
    if (/^\s+$/.test(word) || UPPERCASE_KEEP.has(word)) return word;
    if (index > 0 && LOWERCASE_WORDS.has(word)) return word.toLowerCase();
    if (word === "LTD") return "Ltd";
    if (word.length <= 3 && !/[AEIOU]/.test(word)) return word;
    return word.charAt(0) + word.slice(1).toLowerCase();
  }).join("");
}

function listPhrase(items: string[]) {
  return items.length > 1 ? `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}` : items[0] ?? "";
}

const STREET_WORDS = /\b(road|rd|street|st|lane|close|way|avenue|drive|court|crescent|grove|place|gardens|terrace|hill|chambers|house|centre|estate|unit|farm|nurseries|cottage|lodge|business|industrial|office|parade|square|walk|mews|row|path)\b/i;

/**
 * The village or suburb a business gives in its address, when it is more specific than its directory
 * area: "12a School Road, Wickham, Fareham" gives Wickham for a Fareham listing. People searching a
 * business by name often know it by that place, so it reads better in the search result.
 */
export function profileLocality(builder: Pick<BuilderProfile, "Full_Address_Or_Postcode" | "Primary_Location">) {
  const area = builder.Primary_Location.trim();
  const parts = builder.Full_Address_Or_Postcode.split(",").map((part) => part.replace(/\b[A-Z]{1,2}\d[A-Z\d]?\s*\d[A-Z]{2}\b/g, "").trim());
  const index = parts.findIndex((part) => part.toLowerCase() === area.toLowerCase());
  const candidate = index > 0 ? parts[index - 1] : "";
  if (!candidate || /\d/.test(candidate) || STREET_WORDS.test(candidate) || candidate.split(/\s+/).length > 3) return area;
  return candidate;
}

/** The postcode district (e.g. "PO17") from a business address, if one is given. */
export function profilePostcodeDistrict(address: string) {
  return address.match(/\b([A-Z]{1,2}\d[A-Z\d]?)\s*\d[A-Z]{2}\b/)?.[1];
}

/** Whether a postcode district such as "SO16" falls in an area's coverage text, e.g. "SO14–SO19" or "SO50, SO53". */
export function districtInCoverage(district: string, coverage: string) {
  const match = district.match(/^([A-Z]+)(\d+)$/);
  if (!match) return false;
  const [, letters, digits] = match;
  const number = Number(digits);
  for (const range of coverage.matchAll(/([A-Z]+)(\d+)(?:\s*[–-]\s*([A-Z]+)(\d+))?/g)) {
    const [, from, low, , high] = range;
    if (from !== letters) continue;
    if (number >= Number(low) && number <= Number(high ?? low)) return true;
  }
  return false;
}

/**
 * Title and description for a builder profile. Most impressions on profiles come from people
 * searching the business by name (C J Hoare: 101 impressions at position 3.7, no clicks), so the
 * title leads with the name, then what the business does and exactly where, and promises the
 * details the searcher wants: phone and services. The description gives the phone number early,
 * the services and the address area. No reviews are claimed, because the directory shows none.
 */
export function builderProfileMeta(builder: BuilderProfile): Pick<PageMeta, "title" | "description"> {
  const name = readableBusinessName(builder.Business_Name);
  const area = getLocation(builder.locationSlugs[0])?.name ?? builder.Primary_Location;
  const locality = profileLocality(builder);
  const location = getLocation(builder.locationSlugs[0]);
  const rawDistrict = profilePostcodeDistrict(builder.Full_Address_Or_Postcode);
  const district = rawDistrict && location && districtInCoverage(rawDistrict, location.postcodeCoverage) ? rawDistrict : undefined;
  const role = profileRoleByService[builder.primaryServiceSlug] ?? "Builder";
  const roleLower = role.toLowerCase().replace("&", "and");
  const article = /^[aeiou]/i.test(roleLower) ? "an" : "a";
  const serviceList = builder.serviceSlugs.map((slug) => getService(slug)?.name.toLowerCase() ?? slug);
  const place = locality !== area ? `${locality}, ${area}` : area;
  const placeWithDistrict = district ? `${place} (${district})` : place;
  const hook = builder.Phone_Number ? "Phone & Services" : "Contact & Services";
  const title = [
    `${name}, ${role} in ${locality} | ${hook}`,
    `${name}, ${role} in ${locality} | Contact`,
    `${name}, ${role} in ${locality}`,
    `${name}, ${locality} | ${hook}`,
    `${name}, ${locality} | ${builder.Phone_Number ? "Phone" : "Contact"}`,
    `${name} – ${locality}`,
  ].find((option) => option.length <= 60) ?? name.slice(0, 60).replace(/\s+\S*$/, "");
  const contact = builder.Phone_Number ? `Call ${builder.Phone_Number}` : builder.Website_URL ? "Visit their website" : "Contact the company";
  const description = fitDescription([
    `${name}, ${article} ${roleLower} in ${placeWithDistrict}. ${contact}. Listed for ${listPhrase(serviceList)}. See address, services and similar local firms.`,
    `${name}, ${article} ${roleLower} in ${placeWithDistrict}. ${contact}. Listed for ${listPhrase(serviceList.slice(0, 3))}. See address and similar firms.`,
    `${name}, ${article} ${roleLower} in ${place}. ${contact}. Listed for ${listPhrase(serviceList.slice(0, 2))}. See address and similar firms.`,
    `${name}, ${article} ${roleLower} in ${place}. ${contact}. See address, services and similar local firms.`,
    `${name}, ${place}. ${contact} or compare local firms.`,
  ]);
  return { title, description };
}

/**
 * The three head service pages rank deep (positions 70 to 85) for searches like "extension builders"
 * and "loft conversions southampton". Their titles name the search, the number of firms and the
 * budget guide on the page, and the descriptions give a real price range from the cost calculator.
 */
function headServiceMeta(serviceSlug: string, count: number): Pick<PageMeta, "title" | "description"> | undefined {
  if (serviceSlug === "extensions") return {
    title: `House Extension Builders in Southampton | Costs & ${count} Firms`,
    description: fitDescription([
      `Compare ${count} extension builders in Southampton and Hampshire. A 15 m² single-storey extension costs about ${southamptonBudget("single-storey", 15)} + VAT, fees included.`,
      `Compare ${count} extension builders in Southampton and Hampshire. A 15 m² rear extension costs about ${southamptonBudget("single-storey", 15)} + VAT.`,
    ]),
  };
  if (serviceSlug === "loft-conversions") return {
    title: `Loft Conversions in Southampton | 2026 Costs & ${count} Firms`,
    description: fitDescription([
      `Compare ${count} loft conversion firms in Southampton and Hampshire. A rear dormer costs about ${southamptonBudget("loft-dormer", 25)} + VAT. Phone numbers and planning rules.`,
      `Compare ${count} loft conversion firms in Southampton. A rear dormer costs about ${southamptonBudget("loft-dormer", 25)} + VAT.`,
    ]),
  };
  if (serviceSlug === "new-builds") return {
    title: `New Build Builders in Southampton & Hampshire | ${count} Firms`,
    description: `Compare ${count} builders for new homes, self-builds and replacement dwellings in Southampton and Hampshire. Planning, CIL, nutrient rules and phone numbers.`,
  };
  return undefined;
}

const tradeNoun: Record<string, string> = { plumbers: "plumbing and heating firms", electricians: "electricians", locksmiths: "MLA approved locksmiths", "painters-and-decorators": "painters and decorators", landscapers: "landscapers and driveway installers", "tree-surgeons": "tree surgeons", roofers: "roofers", "kitchen-fitters": "kitchen fitters", "bathroom-fitters": "bathroom fitters", "fencing-contractors": "fencing contractors", "security-companies": "security companies", "heating-engineers": "boiler and heating engineers", "window-and-door-fitters": "window and door fitters", "solar-installers": "solar, battery and EV charger installers", "drainage-engineers": "drainage engineers", "damp-proofing-specialists": "damp proofing specialists", "pest-control": "pest control firms", plasterers: "plasterers and renderers", "flooring-fitters": "carpet and flooring fitters", "driveway-installers": "driveway installers", removals: "removal firms and man with a van services", cleaners: "end of tenancy, carpet and oven cleaners", "window-cleaners": "window and gutter cleaners", gardeners: "gardeners", "skip-hire": "skip hire firms", handymen: "handymen", carpenters: "carpenters and joiners", glaziers: "glaziers", "garage-door-specialists": "garage door specialists", "appliance-repair": "appliance repair firms", "chimney-sweeps": "chimney sweeps", scaffolders: "scaffolding firms" };
/** What people actually type for trades whose plural name differs from the search ("damp proofing", not "damp proofing specialists"). Used to lead page titles. */
const tradeSearchTerm: Partial<Record<string, string>> = { "damp-proofing-specialists": "Damp Proofing", "garage-door-specialists": "Garage Doors" };
const tradeCheck: Record<string, string> = { plumbers: "Gas Safe checks", electricians: "NICEIC and NAPIT checks", locksmiths: "price checks", "painters-and-decorators": "quote checks", landscapers: "planning rules for driveways", "tree-surgeons": "tree preservation order checks", roofers: "building regulations checks", "kitchen-fitters": "gas and electrical checks", "bathroom-fitters": "quote checks", "fencing-contractors": "fence height rules", "security-companies": "SIA licence checks", "heating-engineers": "Gas Safe checks", "window-and-door-fitters": "FENSA checks", "solar-installers": "MCS checks", "drainage-engineers": "water company rules", "damp-proofing-specialists": "damp survey advice, 2026 costs", "pest-control": "BPCA and NPTA checks", plasterers: "quote checks", "flooring-fitters": "quote checks", "driveway-installers": "planning rules for driveways", removals: "BAR checks", cleaners: "quote checks", "window-cleaners": "insurance checks", gardeners: "quote checks", "skip-hire": "waste carrier checks", handymen: "quote checks", carpenters: "quote checks", glaziers: "call-out price checks", "garage-door-specialists": "quote checks", "appliance-repair": "call-out price checks", "chimney-sweeps": "smoke control rules", scaffolders: "licence checks" };

/** Title and description for a plumber, electrician or locksmith profile, led by the business name like builder profiles. */
export function traderProfileMeta(trader: Trader, trade: Trade): Pick<PageMeta, "title" | "description"> {
  const name = readableBusinessName(trader.name);
  const area = getLocation(trader.area)?.name ?? trader.area;
  const role = trade.singular;
  const hook = trader.phone ? "Phone & Services" : "Contact & Services";
  const title = [
    `${name}, ${role} in ${area} | ${hook}`,
    `${name}, ${role} in ${area}`,
    `${name}, ${area} | ${trader.phone ? "Phone" : "Contact"}`,
    `${name} – ${area}`,
  ].find((option) => option.length <= 60) ?? name.slice(0, 60);
  const district = profilePostcodeDistrict(trader.address);
  const place = district ? `${area} (${district})` : area;
  const contact = trader.phone ? `Call ${trader.phone}` : trader.website ? "Visit their website" : "Contact the business";
  const credential = trader.credentials.find((item) => /MLA|NICEIC|NAPIT|Gas Safe/.test(item.label))?.label;
  const article = /^[aeiou]/i.test(role) ? "an" : "a";
  // Prefer service names without "and" so the joined list reads clearly ("rewires, lighting and EV chargers").
  const simple = trader.services.filter((item) => !/\band\b|,/.test(item));
  const services = (simple.length >= 2 ? simple : trader.services).map((item) => (/^[A-Z][a-z]/.test(item) ? item.charAt(0).toLowerCase() + item.slice(1) : item));
  const description = fitDescription([
    `${name}, ${article} ${role.toLowerCase()} in ${place}. ${contact}.${credential ? ` ${credential}.` : ""} Listed for ${listPhrase(services.slice(0, 3))}.`,
    `${name}, ${article} ${role.toLowerCase()} in ${place}. ${contact}.${credential ? ` ${credential}.` : ""} Listed for ${listPhrase(services.slice(0, 2))}.`,
    `${name}, ${article} ${role.toLowerCase()} in ${place}. ${contact}. See services and similar local firms.`,
    `${name}, ${area}. ${contact}.`,
  ]);
  return { title, description };
}

const TRADE_SLUGS = trades.map((trade) => trade.slug).join("|");
const TRADE_HUB_PATH = new RegExp(`^/(${TRADE_SLUGS})$`);
const TRADE_AREA_PATH = new RegExp(`^/(${TRADE_SLUGS})/([^/]+)$`);
const TRADE_PROFILE_PATH = new RegExp(`^/(${trades.map((trade) => trade.profileBase).join("|")})/([^/]+)$`);

function tradeMetaForPath(path: string, canonicalPath: string): PageMeta | undefined {
  const hubMatch = path.match(TRADE_HUB_PATH);
  if (hubMatch) {
    const trade = getTrade(hubMatch[1])!;
    const count = tradeTotal(trade.slug);
    const areas = listPhrase(tradeAreaGroups(trade.slug).map((group) => group.location.name));
    return {
      title: tradeSearchTerm[trade.slug]
        ? `${tradeSearchTerm[trade.slug]} in Southampton & Hampshire – ${count} Local Firms`
        : firstFitting(`${trade.plural} in Southampton & Hampshire – ${count} ${trade.slug === "locksmiths" ? "MLA approved" : "local firms"}`, `${trade.plural} in Southampton & Hampshire`) ?? `${trade.plural} in Southampton`,
      description: trade.listingInvite ? fitDescription([
        `${trade.plural} in Southampton, with phone numbers, ${tradeCheck[trade.slug]} and what to ask before you call. Firms can ask to be listed.`,
        `${trade.plural} in Southampton, with ${tradeCheck[trade.slug]} and what to ask before you call.`,
      ]) : fitDescription([
        `Compare ${count} ${tradeNoun[trade.slug]} in ${areas}. Phone numbers, ${tradeCheck[trade.slug]} and what to ask before you call.`,
        `Compare ${count} ${tradeNoun[trade.slug]} across Southampton and Hampshire. Phone numbers, ${tradeCheck[trade.slug]} and what to ask before you call.`,
      ]),
      path: canonicalPath,
    };
  }
  const areaMatch = path.match(TRADE_AREA_PATH);
  if (areaMatch) {
    const [, tradeSlug, areaSlug] = areaMatch;
    const trade = getTrade(tradeSlug)!;
    const place = getLocation(areaSlug);
    if (!place || !hasTradeAreaPage(tradeSlug, areaSlug)) return { title: "Page not found | Southampton Traders", description: informationPages["/404"].description, path: "/404", noindex: true };
    const count = tradeAreaCount(trade.slug, areaSlug);
    return {
      title: firstFitting(...(tradeSearchTerm[trade.slug] ? [`${tradeSearchTerm[trade.slug]} in ${place.name} – compare ${count} local firms`] : []), `${trade.plural} in ${place.name} – compare ${count} ${trade.slug === "locksmiths" ? "MLA approved firms" : "local firms"}`, `${trade.plural} in ${place.name} – compare ${count} local firms`, `${trade.plural} in ${place.name}`) ?? `${trade.plural} in ${place.name}`,
      description: fitDescription([
        `Compare ${count} ${tradeNoun[trade.slug]} in ${place.name} (${place.postcodeCoverage}). Phone numbers, addresses, ${tradeCheck[trade.slug]} and what to ask before you call.`,
        `Compare ${count} ${tradeNoun[trade.slug]} in ${place.name}. Phone numbers, ${tradeCheck[trade.slug]} and what to ask before you call.`,
      ]),
      path: canonicalPath,
    };
  }
  const profileMatch = path.match(TRADE_PROFILE_PATH);
  if (profileMatch) {
    const trade = getTradeByProfileBase(profileMatch[1])!;
    const trader = getTrader(trade.slug, profileMatch[2]);
    if (!trader) return { title: "Profile not found | Southampton Traders", description: "This business profile could not be found in the Southampton Traders directory.", path: "/404", noindex: true };
    return { ...traderProfileMeta(trader, trade), path: canonicalPath };
  }
  return undefined;
}

/** Homepage title and description: builders first (the main search term), then the other trades. */
export function homePageMeta(): PageMeta {
  return {
    title: "Builders & Local Trades in Southampton | Southampton Traders",
    description: `Find ${directoryProfileTotal()} local builders, plumbers, electricians, roofers, locksmiths and more in Southampton and nearby Hampshire, with the checks explained.`,
    path: "/",
  };
}

/**
 * Pages that stay open to visitors but ask search engines to skip them: short profiles Google wasn't
 * showing for the firm's name (28 December 2026), and page 2 onwards of every list. To bring a profile
 * back, for example once the firm has claimed it, take its line out of profiles-hidden-from-search.json.
 */
const hiddenProfiles = new Set(profilesHiddenFromSearch);
export function isHiddenFromSearch(path: string) {
  return hiddenProfiles.has(path.replace(/^\/|\/$/g, "")) || /^\/(?:locations|services)\/.+\/page\/[^/]+\/?$/.test(path);
}

export function metaForPath(pathname: string): PageMeta {
  const meta = pageMetaForPath(pathname);
  return isHiddenFromSearch(meta.path) ? { ...meta, noindex: true } : meta;
}

function pageMetaForPath(pathname: string): PageMeta {
  const path = pathname.split("?")[0].replace(/\/$/, "") || "/";
  const canonicalPath = path === "/" || path === "/404" ? path : `${path}/`;
  if (path === "/") return homePageMeta();
  const pagedMatch = path.match(/^(\/(?:locations|services)\/.+)\/page\/([^/]+)$/);
  if (pagedMatch) return pagedListMeta(pagedMatch[1], pagedMatch[2], canonicalPath);
  const neighbourhoodMatch = path.match(/^\/locations\/southampton\/([^/]+)$/);
  if (neighbourhoodMatch) {
    const hood = getNeighbourhood(neighbourhoodMatch[1]);
    if (!hood) return { title: "Page not found | Southampton Traders", description: informationPages["/404"].description, path: "/404", noindex: true };
    const { inDistrict, nearby } = neighbourhoodBuilders(hood);
    return {
      title: fitTitle(`Builders & Plumbers in ${hood.name}, Southampton (${hood.outcode})`, `Builders & Plumbers in ${hood.name} (${hood.outcode})`),
      description: fitDescription([
        `Compare ${inDistrict.length + nearby.length} builders in and next to ${hood.name} (${hood.outcode}), plus local plumbers. Conservation areas and HMO rules for ${hood.name}.`,
        `Builders and plumbers in ${hood.name} (${hood.outcode}), with conservation area and HMO planning rules for ${hood.name}.`,
      ]),
      path: neighbourhoodPath(hood),
    };
  }
  if (informationPages[path]) return { ...informationPages[path], path: canonicalPath };

  if (path === "/blog") return { title: "Blog | Southampton Traders", description: "Read practical articles about building work, choosing a builder and planning a home project in Southampton and nearby areas.", path: "/blog/" };
  if (path === "/admin/blog") return { title: "Write a blog | Southampton Traders", description: "Owner-only blog editor for Southampton Traders.", path: "/admin/blog/", noindex: true };

  const blogArticleMatch = path.match(/^\/blog\/([^/]+)$/);
  // Posts come from the blog database and set their own title when they load. This fallback is
  // what a crawler sees before that (and on the static host, which has no blog database), so it
  // must not be indexed: otherwise every post URL shares one generic title.
  if (blogArticleMatch) return { title: "Southampton Traders Blog | Building advice", description: "Practical building advice and articles from Southampton Traders.", path: canonicalPath, ogType: "article", noindex: true };

  const profileMatch = path.match(/^\/builder\/([^/]+)$/);
  if (profileMatch) {
    if (profileMatch[1] === "reds-builders-limited") {
      return {
        title: "Reds Builders Limited, Builder in Southampton | Phone",
        description: "Reds Builders Limited, a builder listed in Southampton (SO32). Call 023 9269 3337. Service area and specific trades are not stated, so ask when you call.",
        path: "/builder/reds-builders-limited/",
      };
    }
    const builder = getBuilder(profileMatch[1]);
    return builder
      ? { ...builderProfileMeta(builder), path: canonicalPath }
      : { title: "Builder profile not found | Southampton Traders", description: "This business profile could not be found in the Southampton Traders directory.", path: "/404", noindex: true };
  }

  const serviceAreaMatch = path.match(/^\/services\/([^/]+)\/([^/]+)$/);
  if (serviceAreaMatch) {
    const [, serviceSlug, locationSlug] = serviceAreaMatch;
    const place = getLocation(locationSlug);
    if (!place || !hasServiceAreaPage(serviceSlug, locationSlug)) return { title: "Page not found | Southampton Traders", description: informationPages["/404"].description, path: "/404", noindex: true };
    const trade = serviceTrade(serviceSlug);
    const count = getBuildersForServiceInLocation(serviceSlug, locationSlug).length;
    const heading = serviceHeading(serviceSlug);
    const noun = heading === trade ? "firms" : trade.toLowerCase().replace(/^loft conversion /, "");
    return {
      title: firstFitting(`${heading} in ${place.name} – compare ${count} ${noun}`, `${heading} in ${place.name} – ${count} listed`) ?? fitTitle(`${heading} in ${place.name}`, `${heading} ${place.name}`),
      description: fitDescription([
        `Compare ${count} ${trade.toLowerCase()} listed in ${place.name} (${place.postcodeCoverage}). See services, phone numbers and websites, then contact firms directly.`,
        `Compare ${count} ${trade.toLowerCase()} listed in ${place.name}. See services, phone numbers and websites, then contact firms directly.`,
        `Compare ${count} ${trade.toLowerCase()} in ${place.name}, with services, phone numbers and websites.`,
      ]),
      path: canonicalPath,
    };
  }

  const serviceMatch = path.match(/^\/services\/([^/]+)$/);
  if (serviceMatch) {
    const service = getService(serviceMatch[1]);
    const count = getBuildersForService(serviceMatch[1]).length;
    const headMeta = service ? headServiceMeta(service.slug, count) : undefined;
    if (headMeta) return { ...headMeta, path: canonicalPath };
    return {
      title: service ? firstFitting(`${serviceHeading(service.slug)} in Southampton & Hampshire`, `${serviceHeading(service.slug)} in Southampton – ${count} firms`) ?? fitTitle(`${serviceTrade(service.slug)} in Southampton & Hampshire`, `${serviceTrade(service.slug)} in Southampton`) : "Building services | Southampton Traders",
      description: service
        ? fitDescription([
          `Compare ${count} firms listing ${service.name.toLowerCase()} in Southampton, Winchester, Eastleigh, Totton and nearby Hampshire. See phone numbers and websites, then contact them directly.`,
          `Compare ${count} firms listing ${service.name.toLowerCase()} across Southampton and Hampshire. See phone numbers and websites, then contact them directly.`,
          `Browse ${count} builder profiles for ${service.name.toLowerCase()} across Southampton and Hampshire. Researched from public records, with links to customer reviews.`,
        ])
        : "Browse building services in the Southampton Traders directory.",
      path: canonicalPath,
      noindex: !service,
    };
  }

  const tradeMeta = tradeMetaForPath(path, canonicalPath);
  if (tradeMeta) return tradeMeta;

  const locationMatch = path.match(/^\/(?:locations|builders)\/([^/]+)$/);
  if (locationMatch) {
    const place = getLocation(locationMatch[1]);
    const isResults = path.startsWith("/builders/");
    const count = getBuildersForLocation(locationMatch[1]).length;
    const hasAreaGuide = Boolean(place && areaDetails[place.slug]?.costExamples?.length);
    const description = place
      ? fitDescription([
        ...(hasAreaGuide && !isResults ? [
          `Compare ${count} builders in ${place.name} (${place.postcodeCoverage}) for ${topServicesIn(place.slug)}. Typical local costs, planning rules and contact details.`,
          `Compare ${count} builders in ${place.name} for ${topServicesIn(place.slug, 2)}. Typical local costs, planning rules and contact details.`,
        ] : []),
        `Compare ${count} builders in ${place.name} (${place.postcodeCoverage}) for ${topServicesIn(place.slug)}. See phone numbers and websites, then contact firms directly.`,
        `Compare ${count} builders in ${place.name} for ${topServicesIn(place.slug)}. See phone numbers and websites, then contact local firms directly.`,
        `Browse ${count} business profiles listed in ${place.name}. Filter by service, read their reviews and contact firms directly.`,
      ])
      : "Browse the Southampton Traders directory across Hampshire launch areas.";
    const title = place && !isResults
      ? firstFitting(`Builders in ${place.name} (${place.postcodeCoverage}) – compare ${count} firms`, `Builders in ${place.name} – compare ${count} firms`) ?? `Builders in ${place.name} | Southampton Traders`
      : `Builders in ${place?.name ?? "Hampshire"} | Southampton Traders`;
    return { title, description, path: canonicalPath, noindex: isResults || !place };
  }
  return { title: "Page not found | Southampton Traders", description: informationPages["/404"].description, path: "/404", noindex: true };
}

/** Page 2 onwards of a location, service or service-area list. Page 1 keeps the base URL. */
function pagedListMeta(basePath: string, pageValue: string, canonicalPath: string): PageMeta {
  const notFound: PageMeta = { title: "Page not found | Southampton Traders", description: informationPages["/404"].description, path: "/404", noindex: true };
  const location = basePath.match(/^\/locations\/([^/]+)$/);
  const service = basePath.match(/^\/services\/([^/]+)$/);
  const serviceArea = basePath.match(/^\/services\/([^/]+)\/([^/]+)$/);
  let label: string | undefined;
  let count = 0;
  if (location && getLocation(location[1])) {
    label = `Builders in ${getLocation(location[1])!.name}`;
    count = getBuildersForLocation(location[1]).length;
  } else if (service && getService(service[1])) {
    label = `${serviceHeading(service[1])} in Southampton & Hampshire`;
    count = getBuildersForService(service[1]).length;
  } else if (serviceArea && getLocation(serviceArea[2]) && hasServiceAreaPage(serviceArea[1], serviceArea[2])) {
    label = `${serviceHeading(serviceArea[1])} in ${getLocation(serviceArea[2])!.name}`;
    count = getBuildersForServiceInLocation(serviceArea[1], serviceArea[2]).length;
  }
  const page = label ? parsePageParam(pageValue, count) : undefined;
  if (!label || !page || page === 1) return notFound;
  const pages = pageCount(count);
  return {
    title: fitTitle(`${label} – page ${page} of ${pages}`, `${label} – page ${page}`),
    description: `${label}, page ${page} of ${pages}. ${count} profiles listed, 20 per page, each with services, phone number and website where published.`,
    path: canonicalPath,
  };
}

function setMeta(selector: string, attribute: "name" | "property", key: string, content: string) {
  let element = document.head.querySelector<HTMLMetaElement>(selector);
  if (!element) { element = document.createElement("meta"); element.setAttribute(attribute, key); document.head.appendChild(element); }
  element.content = content;
}

export function applyPageMeta({ title, description, path, noindex = false, ogType = "website" }: PageMeta) {
  document.title = title;
  setMeta('meta[name="description"]', "name", "description", description);
  setMeta('meta[name="robots"]', "name", "robots", noindex ? "noindex,follow" : "index,follow");
  const url = new URL(path, SITE_ORIGIN).toString();
  let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!canonical) { canonical = document.createElement("link"); canonical.rel = "canonical"; document.head.appendChild(canonical); }
  canonical.href = url;
  setMeta('meta[property="og:type"]', "property", "og:type", ogType);
  setMeta('meta[property="og:title"]', "property", "og:title", title);
  setMeta('meta[property="og:description"]', "property", "og:description", description);
  setMeta('meta[property="og:url"]', "property", "og:url", url);
  setMeta('meta[property="og:site_name"]', "property", "og:site_name", "Southampton Traders");
  setMeta('meta[property="og:image"]', "property", "og:image", SHARE_IMAGE);
  setMeta('meta[name="twitter:card"]', "name", "twitter:card", "summary_large_image");
  setMeta('meta[name="twitter:title"]', "name", "twitter:title", title);
  setMeta('meta[name="twitter:description"]', "name", "twitter:description", description);
  setMeta('meta[name="twitter:image"]', "name", "twitter:image", SHARE_IMAGE);
}

export function usePageMeta(meta: PageMeta) {
  useEffect(() => { applyPageMeta(meta); }, [meta.title, meta.description, meta.path, meta.noindex, meta.ogType]);
}
