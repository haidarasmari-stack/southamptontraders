import { readFileSync } from "node:fs";
import { execFileSync } from "node:child_process";

const CATALOG = ["client/src/data/builders.json", "client/src/data/listing-placement-overrides.json", "client/src/data/catalog.ts"];
const GUIDE_LAYOUT = "client/src/components/GuideArticleLayout.tsx";
// Trade hub, town and profile path prefixes, read from the trade definitions (before the traders list) in trades.ts.
const TRADE_DEFINITIONS = readFileSync("client/src/data/trades.ts", "utf8").split("export const traders")[0];
const TRADE_PREFIXES = [...TRADE_DEFINITIONS.matchAll(/^    (?:slug|profileBase): "([a-z-]+)",$/gm)].map((match) => match[1]);
const TRADE_PATH = new RegExp(`^/(${TRADE_PREFIXES.join("|")})(/|$)`);
/** Trade pages: data, page components and card. */
const TRADE_SOURCES = ["client/src/data/trades.ts", "client/src/pages/TradePages.tsx", "client/src/components/TraderCard.tsx"];
/** Add new guides here; a test fails if an indexable guide has no entry. */
export const GUIDE_PAGES = {
  "/guides/home-extension-planning": "client/src/pages/HomeExtensionGuide.tsx",
  "/guides/loft-conversion": "client/src/pages/LoftConversionGuide.tsx",
  "/guides/checking-a-builder": "client/src/pages/CheckingABuilderGuide.tsx",
  "/guides/planning-permission": "client/src/pages/PlanningPermissionGuide.tsx",
  "/guides/party-wall-agreements": "client/src/pages/PartyWallGuide.tsx",
  "/guides/loft-conversions-southampton": "client/src/pages/LoftConversionsSouthamptonGuide.tsx",
  "/guides/house-extensions-winchester": "client/src/pages/HouseExtensionsWinchesterGuide.tsx",
  "/guides/planning-permission-southampton": "client/src/pages/PlanningPermissionSouthamptonGuide.tsx",
  "/guides/building-regulations-southampton": "client/src/pages/BuildingRegulationsGuide.tsx",
  "/guides/building-project-timeline": "client/src/pages/BuildingProjectTimelineGuide.tsx",
  "/guides/hmo-rules-southampton": "client/src/pages/HmoRulesSouthamptonGuide.tsx",
  "/guides/extension-costs-hampshire": "client/src/pages/ExtensionCostsHampshireGuide.tsx",
  "/guides/extensions-totton-new-forest": "client/src/pages/ExtensionsTottonNewForestGuide.tsx",
  "/guides/southampton-trades-report-2026": "client/src/pages/SouthamptonTradesReport.tsx",
};

/** Data-driven cost guides (client/src/data/costGuides.ts). Keep in step with that file; a test checks it. */
export const COST_GUIDE_PATHS = [
  "/guides/boiler-replacement-cost-southampton",
  "/guides/rewiring-cost-southampton",
  "/guides/new-roof-cost-southampton",
  "/guides/bathroom-cost-southampton",
  "/guides/damp-proofing-cost-southampton",
];

/** Free tool pages and the files that make up their main content. */
export const TOOL_PAGES = {
  "/free-tools": ["client/src/pages/FreeTools.tsx", "client/src/data/freeTools.ts"],
  "/loft-conversion-cost-calculator": ["client/src/pages/ExtensionCostCalculator.tsx", "client/src/lib/extensionCost.ts"],
  "/planning-permission-checker": ["client/src/pages/PlanningPermissionChecker.tsx", "client/src/lib/planningCheck.ts"],
  "/party-wall-notice-generator": ["client/src/pages/PartyWallNoticeGenerator.tsx", "client/src/lib/partyWall.ts"],
  "/party-wall-notice-reply": ["client/src/pages/PartyWallNoticeReply.tsx", "client/src/lib/partyWallReply.ts"],
  "/quote-and-invoice-maker": ["client/src/pages/QuoteInvoiceMaker.tsx", "client/src/lib/quoteMaker.ts"],
  "/google-search-preview-tool": ["client/src/pages/GoogleSearchPreviewTool.tsx", "client/src/lib/snippetCheck.ts"],
  "/review-request-message-maker": ["client/src/pages/ReviewRequestMaker.tsx", "client/src/lib/reviewRequest.ts"],
};

/** Source files whose changes alter the main content of a sitemap path. Shared header/footer files are left out on purpose. */
export function contentSourcesForPath(sitemapPath) {
  const path = sitemapPath.replace(/\/$/, "") || "/";
  if (path === "/") return ["client/src/pages/Home.tsx", ...CATALOG];
  if (path === "/blog") return ["client/src/pages/BlogIndex.tsx", ...Object.values(GUIDE_PAGES)];
  if (path === "/homeowner-guides") return ["client/src/pages/HomeownerGuides.tsx"];
  if (path === "/extension-cost-calculator") return ["client/src/pages/ExtensionCostCalculator.tsx", "client/src/lib/extensionCost.ts"];
  if (TOOL_PAGES[path]) return TOOL_PAGES[path];
  if (path === "/claim-your-listing") return ["client/src/pages/ClaimListing.tsx", "client/public/badge/listed-on-southampton-traders.svg"];
  if (path === "/how-it-works") return ["client/src/pages/ContentPages.tsx", ...CATALOG];
  if (["/reviews", "/about", "/contact", "/privacy", "/cookies", "/terms"].includes(path)) return ["client/src/pages/ContentPages.tsx"];
  if (path === "/builder/reds-builders-limited") return ["client/src/pages/BusinessListing.tsx"];
  if (path.startsWith("/builder/")) return ["client/src/pages/BuilderProfile.tsx", ...CATALOG];
  if (/^\/services\/[^/]+\/[^/]+(\/page\/\d+)?$/.test(path) && !/^\/services\/[^/]+\/page\/\d+$/.test(path)) return ["client/src/pages/ServiceAreaLanding.tsx", "client/src/data/serviceGuidance.ts", ...CATALOG];
  if (/^\/locations\/southampton\/(?!page$)[^/]+$/.test(path)) return ["client/src/pages/NeighbourhoodPage.tsx", "client/src/data/neighbourhoods.ts", ...CATALOG];
  if (path.startsWith("/services/") || path.startsWith("/locations/")) return ["client/src/pages/BrowseLanding.tsx", "client/src/data/serviceGuidance.ts", ...CATALOG];
  if (GUIDE_PAGES[path]) return [GUIDE_PAGES[path], GUIDE_LAYOUT];
  if (COST_GUIDE_PATHS.includes(path)) return ["client/src/data/costGuides.ts", "client/src/pages/CostGuidePage.tsx", GUIDE_LAYOUT];
  if (TRADE_PATH.test(path)) return TRADE_SOURCES;
  return [];
}

/**
 * Hosts such as Cloudflare clone only the latest commit, which makes every file look as if it changed
 * today. Fetch the rest of the history (commits only, not old file contents) so the dates are real.
 */
export function ensureFullHistory(root) {
  const git = (...args) => execFileSync("git", args, { cwd: root, encoding: "utf8", stdio: ["ignore", "pipe", "pipe"], timeout: 60_000 }).trim();
  try {
    if (git("rev-parse", "--is-shallow-repository") !== "true") return;
    git("fetch", "--unshallow", "--filter=blob:none", "--no-tags", "origin");
  } catch (error) {
    console.warn(`Sitemap dates may be too recent: could not fetch the full git history (${error instanceof Error ? error.message.split("\n")[0] : error}).`);
  }
}

/**
 * Returns a function giving the YYYY-MM-DD date of the last git commit that touched a path's content sources,
 * or undefined when that cannot be worked out (no git history, or no known sources). An omitted <lastmod> is
 * better than a guessed one.
 */
export function createLastModLookup(root) {
  const cache = new Map();
  return (sitemapPath) => {
    const sources = contentSourcesForPath(sitemapPath);
    if (sources.length === 0) return undefined;
    const key = sources.join("|");
    if (!cache.has(key)) {
      let date;
      try {
        date = execFileSync("git", ["log", "-1", "--format=%cs", "--", ...sources], { cwd: root, encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim();
      } catch {
        date = "";
      }
      cache.set(key, /^\d{4}-\d{2}-\d{2}$/.test(date) ? date : undefined);
    }
    return cache.get(key);
  };
}
