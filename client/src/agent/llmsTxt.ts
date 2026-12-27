import { builders, getBuildersForLocation, getBuildersForService, locations, services } from "../data/catalog";
import { freeTools } from "../data/freeTools";
import { directoryProfileTotal, tradeTotal, trades } from "../data/trades";

export type LlmsGuide = { title: string; url: string };

/** /llms.txt (https://llmstxt.org), written at build time so its counts and links always match the site. */
export function buildLlmsTxt(origin: string, guides: LlmsGuide[]) {
  const url = (path: string) => `${origin}${path}`;
  const link = (name: string, path: string, note: string) => `- [${name}](${url(path)}): ${note}`;
  return `# Southampton Traders

> A free local directory of ${directoryProfileTotal()} builders, plumbers, electricians, locksmiths and other trades in Southampton and nearby Hampshire. Homeowners contact businesses directly, with no middleman fee.

Every profile is researched from public records: the business's own website, Companies House, and trade registers such as Gas Safe, NICEIC/NAPIT and the Master Locksmiths Association. Profiles link to customer reviews on other sites rather than copying star scores. Listings are not endorsements or recommendations, and sponsored placements are labelled. Confirm current details with the business.

## For AI agents
- Markdown: request any page listed in the sitemap with the header \`Accept: text/markdown\`, or add \`index.md\` to its address, for example ${url("/plumbers/index.md")}.
- MCP server: ${url("/mcp")} (Streamable HTTP, read-only, no sign-in). Tools: search_directory, get_business_profile, list_trades_and_areas.
- [MCP server card](${url("/.well-known/mcp/server-card.json")}): connection details for the MCP server.
- [Sitemap](${url("/sitemap.xml")}): every public page, with the date it last changed.

## Main pages
${[
    link("Home", "/", "Search by trade and area."),
    link("How the directory works", "/how-it-works/", "How to find, check and contact listed businesses."),
    link("How we check listings", "/reviews/", "The public records checked for each profile, and where to read customer reviews."),
    link("About", "/about/", "Who runs the directory."),
    link("Claim your listing", "/claim-your-listing/", "How a listed business corrects or adds to its profile."),
    link("Contact", "/contact/", "Questions, corrections and businesses to add."),
  ].join("\n")}

## Builders by area
${locations.map((area) => link(`Builders in ${area.name}`, `/locations/${area.slug}/`, `${getBuildersForLocation(area.slug).length} firms, covering ${area.postcodeCoverage}.`)).join("\n")}

## Building services
${builders.length} building firms, grouped by the work they list.
${services.map((service) => link(service.name, `/services/${service.slug}/`, `${getBuildersForService(service.slug).length} firms.`)).join("\n")}

## Trades
${trades.map((trade) => link(trade.plural, `/${trade.slug}/`, trade.listingInvite ? "Listed on request." : `${tradeTotal(trade.slug)} businesses, with the checks to make before hiring.`)).join("\n")}

## Guides
${guides.map((guide) => `- [${guide.title}](${guide.url})`).join("\n")}

## Free tools
${freeTools.map((tool) => link(tool.name, tool.path, tool.summary)).join("\n")}
`;
}
