import { builders, getBuilder, getBuildersForService, isBuilderSponsoredForSearch, locationName, locations, serviceName, services, sortSponsoredBuilders, type BuilderProfile } from "../data/catalog";
import { splitLocalRegional } from "../data/locality";
import { directoryProfileTotal, getCatalogTradeProfiles, getTrade, getTradeByProfileBase, getTrader, getTradersForTrade, getTradersInArea, hasTradeAreaPage, traderPath, traders, tradeTotal, trades, type Trader } from "../data/trades";

/**
 * Read-only directory tools for AI agents. The same three tools are offered in two places:
 * - the MCP server at /mcp (worker/mcp.ts), for assistants that connect to the site;
 * - WebMCP (webmcp.ts), for agents working inside a visitor's browser.
 * They only return what the public pages already show, and never send or store anything.
 */
const ORIGIN = "https://southamptontraders.co.uk";
const MAX_RESULTS = 20;
const DEFAULT_RESULTS = 10;

export const DIRECTORY_NOTE = "Listings are researched from public records. They are not recommendations and Southampton Traders does not vet the businesses. Confirm current details, insurance and registrations with the business before hiring.";

type JsonSchema = { type: "object"; properties: Record<string, unknown>; required?: string[]; additionalProperties: false };
export type DirectoryTool = {
  name: string;
  title: string;
  description: string;
  inputSchema: JsonSchema;
  run: (input: Record<string, unknown>) => unknown;
};

/** A problem with the input that the agent can fix and retry, with a message that says how. */
export class ToolInputError extends Error {}

type Listing = {
  name: string;
  profileUrl: string;
  category: string;
  area: string;
  address?: string;
  phone?: string;
  website?: string;
  services: string[];
  summary: string;
  sponsored?: true;
};

const optional = <K extends string>(key: K, value: string) => (value.trim() ? { [key]: value.trim() } as Record<K, string> : {});
const normalise = (value: string) => value.toLocaleLowerCase("en-GB").replace(/&/g, " and ").replace(/[^a-z0-9]+/g, " ").trim();

function builderListing(builder: BuilderProfile, sponsored: boolean): Listing {
  return {
    name: builder.Business_Name,
    profileUrl: `${ORIGIN}/builder/${builder.slug}/`,
    category: serviceName(builder.primaryServiceSlug),
    area: builder.locationSlugs.map(locationName).join(", "),
    ...optional("address", builder.Full_Address_Or_Postcode),
    ...optional("phone", builder.Phone_Number),
    ...optional("website", builder.Website_URL),
    services: builder.serviceSlugs.map(serviceName),
    summary: builder.Unique_Profile_Summary,
    ...(sponsored ? { sponsored: true as const } : {}),
  };
}

function traderListing(trader: Trader): Listing {
  return {
    name: trader.name,
    profileUrl: `${ORIGIN}${traderPath(trader)}`,
    category: getTrade(trader.trade)?.plural ?? trader.trade,
    area: locationName(trader.area),
    ...optional("address", trader.address),
    ...optional("phone", trader.phone),
    ...optional("website", trader.website),
    services: trader.services,
    summary: trader.summary,
  };
}

function textInput(input: Record<string, unknown>, key: string) {
  const value = input[key];
  if (value === undefined || value === null) return "";
  if (typeof value !== "string") throw new ToolInputError(`"${key}" must be text.`);
  return value.trim().slice(0, 200);
}

function findArea(value: string) {
  const wanted = normalise(value);
  const area = locations.find((item) => normalise(item.slug) === wanted || normalise(item.name) === wanted);
  if (!area) throw new ToolInputError(`Unknown area "${value}". Use one of: ${locations.map((item) => item.slug).join(", ")}.`);
  return area;
}

/** Accepts a slug or an everyday name: "plumbers", "Plumber", "loft-conversions", "Loft conversions", "builders". */
function findCategory(value: string) {
  const wanted = normalise(value);
  if (wanted === "builder" || wanted === "builders") return { kind: "builders" as const };
  const service = services.find((item) => normalise(item.slug) === wanted || normalise(item.name) === wanted);
  if (service) return { kind: "service" as const, service };
  const trade = trades.find((item) => [item.slug, item.profileBase, item.singular, item.plural].some((name) => normalise(name) === wanted));
  if (trade) return { kind: "trade" as const, trade };
  throw new ToolInputError(`Unknown trade "${value}". Use "builders" or one of: ${[...services, ...trades].map((item) => item.slug).join(", ")}.`);
}

const inArea = (builder: BuilderProfile, areaSlug: string) => builder.locationSlugs.includes(areaSlug);

/** Same order as the site's own lists: sponsored (labelled) first, then fullest contact details, local firms before regional ones. */
function builderListings(list: BuilderProfile[], areaSlug: string, serviceSlug?: string) {
  const matching = areaSlug ? list.filter((builder) => inArea(builder, areaSlug)) : list;
  const { local, regional } = areaSlug ? splitLocalRegional(matching, areaSlug) : { local: matching, regional: [] };
  return [...local, ...regional].map((builder) => builderListing(builder, isBuilderSponsoredForSearch(builder, serviceSlug)));
}

function searchDirectory(input: Record<string, unknown>) {
  const tradeInput = textInput(input, "trade");
  const areaInput = textInput(input, "area");
  const keywords = normalise(textInput(input, "keyword")).split(" ").filter(Boolean);
  if (!tradeInput && keywords.length === 0) throw new ToolInputError('Give a "trade" (for example "plumbers") or a "keyword" (for example a business name).');
  const limitInput = input.limit ?? DEFAULT_RESULTS;
  if (typeof limitInput !== "number" || !Number.isFinite(limitInput)) throw new ToolInputError('"limit" must be a number.');
  const limit = Math.min(MAX_RESULTS, Math.max(1, Math.trunc(limitInput)));

  const area = areaInput ? findArea(areaInput) : undefined;
  const areaSlug = area?.slug ?? "";
  const category = tradeInput ? findCategory(tradeInput) : undefined;

  let found: Listing[];
  let page = "";
  if (category?.kind === "trade") {
    const { slug } = category.trade;
    const tradeFirms = areaSlug ? getTradersInArea(slug, areaSlug) : getTradersForTrade(slug);
    found = [...tradeFirms.map(traderListing), ...getCatalogTradeProfiles(slug, areaSlug || undefined).map((builder) => builderListing(builder, false))];
    page = areaSlug && hasTradeAreaPage(slug, areaSlug) ? `/${slug}/${areaSlug}/` : `/${slug}/`;
  } else if (category?.kind === "service") {
    found = builderListings(getBuildersForService(category.service.slug), areaSlug, category.service.slug);
    page = `/services/${category.service.slug}/`;
  } else {
    found = builderListings(sortSponsoredBuilders(builders), areaSlug);
    if (category) page = `/locations/${areaSlug || "southampton"}/`;
    // A keyword on its own searches every trade. A firm with both kinds of profile appears once, as a builder.
    else found.push(...traders.filter((trader) => !trader.builderSlug && (!areaSlug || trader.area === areaSlug)).map(traderListing));
  }

  if (keywords.length > 0) {
    found = found.filter((listing) => {
      const text = ` ${normalise([listing.name, listing.category, listing.address ?? "", ...listing.services, listing.summary].join(" "))}`;
      return keywords.every((word) => text.includes(` ${word}`));
    });
  }

  return {
    totalMatches: found.length,
    returned: Math.min(limit, found.length),
    businesses: found.slice(0, limit),
    ...(page ? { browseUrl: `${ORIGIN}${page}` } : {}),
    note: DIRECTORY_NOTE,
  };
}

function getProfile(input: Record<string, unknown>) {
  const value = textInput(input, "profile");
  const path = value.replace(/^https?:\/\/[^/]+/i, "").split(/[?#]/)[0].replace(/^\/|\/$/g, "");
  const [base, slug, ...rest] = path.split("/");
  const help = 'Use the profileUrl from search_directory, for example "/plumber/example-ltd/".';
  if (!base || !slug || rest.length > 0) throw new ToolInputError(`"${value}" is not a profile address. ${help}`);

  if (base === "builder") {
    const builder = getBuilder(slug);
    if (!builder) throw new ToolInputError(`No profile found at "${value}". ${help}`);
    return { ...builderListing(builder, false), beforeYouHire: `${ORIGIN}/guides/checking-a-builder/`, note: DIRECTORY_NOTE };
  }
  const trade = getTradeByProfileBase(base);
  const trader = trade && getTrader(trade.slug, slug);
  if (!trade || !trader) throw new ToolInputError(`No profile found at "${value}". ${help}`);
  return {
    ...traderListing(trader),
    registrations: trader.credentials,
    sources: trader.sources,
    officialRegisters: trade.registers,
    beforeYouHire: `${ORIGIN}/${trade.slug}/#trade-checks-title`,
    note: DIRECTORY_NOTE,
  };
}

function listCategories() {
  return {
    totalBusinesses: directoryProfileTotal(),
    areas: locations.map((area) => ({ slug: area.slug, name: area.name, postcodes: area.postcodeCoverage, url: `${ORIGIN}/locations/${area.slug}/` })),
    buildingServices: services.map((service) => ({ slug: service.slug, name: service.name, businesses: getBuildersForService(service.slug).length, url: `${ORIGIN}/services/${service.slug}/` })),
    trades: trades.map((trade) => ({ slug: trade.slug, name: trade.plural, businesses: tradeTotal(trade.slug), url: `${ORIGIN}/${trade.slug}/` })),
  };
}

export const directoryTools: DirectoryTool[] = [
  {
    name: "search_directory",
    title: "Search local builders and trades",
    description: "Find builders, plumbers, electricians, roofers and other trades listed in Southampton and nearby Hampshire. Filter by trade, area and keyword. Returns names, phone numbers, websites, services and profile links.",
    inputSchema: {
      type: "object",
      properties: {
        trade: { type: "string", description: `Trade or building service. "builders" for all building firms, or one of: ${[...services, ...trades].map((item) => item.slug).join(", ")}.` },
        area: { type: "string", enum: locations.map((area) => area.slug), description: "Area the business is listed under. Leave out to search every area." },
        keyword: { type: "string", description: "Words to match in the business name, services or summary, for example \"boiler\" or part of a name." },
        limit: { type: "integer", minimum: 1, maximum: MAX_RESULTS, description: `How many businesses to return. Default ${DEFAULT_RESULTS}.` },
      },
      additionalProperties: false,
    },
    run: searchDirectory,
  },
  {
    name: "get_business_profile",
    title: "Get a business profile",
    description: "Get everything the directory publishes about one business: contact details and services, plus registrations and sources where the profile lists them.",
    inputSchema: {
      type: "object",
      properties: { profile: { type: "string", description: "The profileUrl returned by search_directory, or its path." } },
      required: ["profile"],
      additionalProperties: false,
    },
    run: getProfile,
  },
  {
    name: "list_trades_and_areas",
    title: "List trades and areas",
    description: "List every trade, building service and area the directory covers, with the number of businesses and the page for each.",
    inputSchema: { type: "object", properties: {}, additionalProperties: false },
    run: listCategories,
  },
];

export function getDirectoryTool(name: unknown) {
  return directoryTools.find((tool) => tool.name === name);
}
