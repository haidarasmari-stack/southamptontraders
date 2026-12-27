import fs from "node:fs";
import path from "node:path";
import { describe, expect, it, vi } from "vitest";
import worker from "../worker/index";
import { prefersMarkdown } from "../worker/agentPages";
import { serverCard } from "../worker/mcp";
import { directoryTools } from "../client/src/agent/directoryTools";
import { buildLlmsTxt } from "../client/src/agent/llmsTxt";
import { registerWebMcpTools } from "../client/src/agent/webmcp";
import { builders, locations } from "../client/src/data/catalog";
import { buildSiteJsonLd, businessProfileLinks } from "../client/src/data/jsonld";
import { traderPath, traders, trades } from "../client/src/data/trades";
// @ts-expect-error plain ESM build script without type declarations
import { pageMarkdown } from "../scripts/html-to-markdown.mjs";

const ORIGIN = "https://southamptontraders.co.uk";
const files: Record<string, [string, string]> = {
  "/": ["<html></html>", "text/html"],
  "/index.md": ["# Home", "text/markdown"],
  "/shortlist/": ["<html></html>", "text/html"],
};
const env = {
  ASSETS: {
    fetch: async (request: Request) => {
      const file = files[new URL(request.url).pathname];
      return file ? new Response(file[0], { headers: { "content-type": file[1] } }) : new Response("missing", { status: 404 });
    },
  },
} as never;
const get = (pathname: string, headers: Record<string, string> = {}) => worker.fetch(new Request(`${ORIGIN}${pathname}`, { headers }), env);
const post = (body: unknown, headers: Record<string, string> = {}) =>
  worker.fetch(new Request(`${ORIGIN}/mcp`, { method: "POST", body: JSON.stringify(body), headers: { "content-type": "application/json", ...headers } }), env);

const modern = (method: string, params: Record<string, unknown> = {}) => post(
  { jsonrpc: "2.0", id: 1, method, params: { ...params, _meta: { "io.modelcontextprotocol/protocolVersion": "2026-07-28", "io.modelcontextprotocol/clientCapabilities": {} } } },
  { "mcp-protocol-version": "2026-07-28", "mcp-method": method, ...(params.name ? { "mcp-name": String(params.name) } : {}) },
);
const run = (name: string, input: Record<string, unknown> = {}) => directoryTools.find((tool) => tool.name === name)!.run(input) as Record<string, any>;

describe("Markdown for agents", () => {
  it("is chosen only when the client asks for it", () => {
    expect(prefersMarkdown("text/markdown")).toBe(true);
    expect(prefersMarkdown("text/markdown, text/html;q=0.9, */*;q=0.1")).toBe(true);
    expect(prefersMarkdown("text/html, text/markdown;q=0.5")).toBe(false);
    expect(prefersMarkdown("text/markdown;q=0")).toBe(false);
    expect(prefersMarkdown("text/html,application/xhtml+xml,*/*;q=0.8")).toBe(false);
    expect(prefersMarkdown(null)).toBe(false);
  });

  it("serves the same address as HTML or Markdown, and falls back to HTML", async () => {
    const html = await get("/", { accept: "text/html" });
    expect(html.headers.get("content-type")).toContain("text/html");
    expect(html.headers.get("vary")).toContain("Accept");
    expect(html.headers.get("link")).toContain("</llms.txt>");
    expect(html.headers.get("link")).toContain('</index.md>; rel="alternate"; type="text/markdown"');

    const markdown = await get("/", { accept: "text/markdown" });
    expect(markdown.headers.get("content-type")).toBe("text/markdown; charset=utf-8");
    expect(markdown.headers.get("x-robots-tag")).toBeNull();
    expect(await markdown.text()).toBe("# Home");

    const fallback = await get("/shortlist/", { accept: "text/markdown" });
    expect(fallback.headers.get("content-type")).toContain("text/html");
  });

  it("keeps the separate .md address out of search results", async () => {
    const direct = await get("/index.md");
    expect(direct.headers.get("x-robots-tag")).toBe("noindex");
    expect(direct.headers.get("link")).toBe(`<${ORIGIN}/>; rel="canonical"`);
  });

  it("turns page HTML into readable Markdown", () => {
    const markdown: string = pageMarkdown(
      '<body><nav>Menu</nav><main id="main"><script type="application/ld+json">{}</script><h1>Plumbers</h1><a href="/plumber/a/"><strong>A Ltd</strong><small>Listed</small></a><form><label>Name</label></form><table><thead><tr><th>Job</th></tr></thead><tbody><tr><td>Boiler</td></tr></tbody></table></main></body>',
      { title: "Plumbers", description: "Local plumbers", url: `${ORIGIN}/plumbers/` },
    );
    expect(markdown).toContain("# Plumbers");
    expect(markdown).toContain(`[A Ltd Listed](${ORIGIN}/plumber/a/)`);
    expect(markdown).toContain("| Boiler |");
    expect(markdown).not.toMatch(/Menu|Name|\{\}/);
  });
});

describe("discovery files", () => {
  it("declares content signals in robots.txt", () => {
    const robots = fs.readFileSync(path.resolve(import.meta.dirname, "../client/public/robots.txt"), "utf8");
    expect(robots).toMatch(/^User-agent: \*\nContent-Signal: search=yes, ai-input=yes, ai-train=no\nAllow: \/$/m);
  });

  it("lists every trade and area in llms.txt", () => {
    const text = buildLlmsTxt(ORIGIN, [{ title: "A guide", url: `${ORIGIN}/guides/a/` }]);
    expect(text.startsWith("# Southampton Traders\n\n> ")).toBe(true);
    for (const trade of trades) expect(text).toContain(`${ORIGIN}/${trade.slug}/`);
    for (const area of locations) expect(text).toContain(`${ORIGIN}/locations/${area.slug}/`);
    expect(text).toContain(`[A guide](${ORIGIN}/guides/a/)`);
  });

  it("publishes a valid server card", async () => {
    const response = await get("/.well-known/mcp/server-card.json");
    expect(response.status).toBe(200);
    expect(response.headers.get("access-control-allow-origin")).toBe("*");
    expect(await response.json()).toEqual(serverCard);
    expect(serverCard.name).toMatch(/^[A-Za-z0-9.-]+\/[A-Za-z0-9._-]+$/);
    expect(serverCard.description.length).toBeLessThanOrEqual(100);
    expect(serverCard.remotes[0].url).toBe(`${ORIGIN}/mcp`);
  });
});

describe("MCP server", () => {
  it("serves current clients without a handshake", async () => {
    const discover = await (await modern("server/discover")).json();
    expect(discover.result).toMatchObject({ resultType: "complete", capabilities: { tools: {} } });
    expect(discover.result.supportedVersions).toContain("2026-07-28");
    const list = await (await modern("tools/list")).json();
    expect(list.result).toMatchObject({ resultType: "complete", cacheScope: "public" });
    expect(list.result.tools.map((tool: { name: string }) => tool.name)).toEqual(directoryTools.map((tool) => tool.name));
    const call = await (await modern("tools/call", { name: "search_directory", arguments: { trade: "plumbers", limit: 2 } })).json();
    expect(call.result.isError).toBe(false);
    expect(JSON.parse(call.result.content[0].text)).toEqual(call.result.structuredContent);
    expect(call.result.structuredContent.businesses).toHaveLength(2);
  });

  it("serves older clients that initialize first", async () => {
    const init = await (await post({ jsonrpc: "2.0", id: 1, method: "initialize", params: { protocolVersion: "2025-06-18", capabilities: {}, clientInfo: { name: "t", version: "1" } } })).json();
    expect(init.result.protocolVersion).toBe("2025-06-18");
    expect((await post({ jsonrpc: "2.0", method: "notifications/initialized" })).status).toBe(202);
    const list = await (await post({ jsonrpc: "2.0", id: 2, method: "tools/list" }, { "mcp-protocol-version": "2025-06-18" })).json();
    expect(list.result.tools).toHaveLength(directoryTools.length);
    expect(list.result).not.toHaveProperty("resultType");
  });

  it("rejects bad requests with the right errors", async () => {
    const mismatch = await post(
      { jsonrpc: "2.0", id: 1, method: "tools/list", params: { _meta: { "io.modelcontextprotocol/protocolVersion": "2026-07-28" } } },
      { "mcp-protocol-version": "2026-07-28", "mcp-method": "tools/call" },
    );
    expect(mismatch.status).toBe(400);
    expect((await mismatch.json()).error.code).toBe(-32020);
    const version = await post({ jsonrpc: "2.0", id: 1, method: "tools/list" }, { "mcp-protocol-version": "1900-01-01" });
    expect(version.status).toBe(400);
    expect((await version.json()).error).toMatchObject({ code: -32022, data: { requested: "1900-01-01" } });
    const unknown = await modern("nope");
    expect(unknown.status).toBe(404);
    expect((await unknown.json()).error.code).toBe(-32601);
    expect((await (await modern("tools/call", { name: "nope" })).json()).error.code).toBe(-32602);
    expect((await (await modern("tools/call", { name: "search_directory", arguments: { trade: "astronauts" } })).json()).result.isError).toBe(true);
    expect((await get("/mcp")).status).toBe(405);
    expect((await post([])).status).toBe(400);
  });
});

describe("directory tools", () => {
  it("accept everyday names and filter by area", () => {
    const bySlug = run("search_directory", { trade: "plumbers", area: "southampton" });
    expect(run("search_directory", { trade: "Plumber", area: "Southampton" })).toEqual(bySlug);
    expect(bySlug.totalMatches).toBeGreaterThan(0);
    expect(bySlug.businesses.every((item: { area: string }) => item.area.includes("Southampton"))).toBe(true);
    expect(run("search_directory", { trade: "builders", area: "totton" }).totalMatches).toBeGreaterThan(0);
  });

  it("find any business by name, and open every result's profile", () => {
    const builder = builders[0];
    const trader = traders.find((item) => !item.builderSlug)!;
    expect(run("search_directory", { keyword: builder.Business_Name }).businesses.map((item: { name: string }) => item.name)).toContain(builder.Business_Name);
    expect(run("search_directory", { keyword: trader.name }).businesses.map((item: { name: string }) => item.name)).toContain(trader.name);
    for (const item of traders) expect(run("get_business_profile", { profile: `${ORIGIN}${traderPath(item)}` }).name).toBe(item.name);
    for (const item of builders) expect(run("get_business_profile", { profile: `/builder/${item.slug}/` }).name).toBe(item.Business_Name);
  });

  it("label sponsored placements", () => {
    const sponsor = builders.find((item) => item.sponsoredServiceSlugs.length > 0)!;
    const results = run("search_directory", { trade: sponsor.sponsoredServiceSlugs[0], limit: 20 }).businesses;
    expect(results.find((item: { name: string }) => item.name === sponsor.Business_Name)).toMatchObject({ sponsored: true });
  });

  it("explain input they cannot use", () => {
    expect(() => run("search_directory")).toThrow(/trade/);
    expect(() => run("search_directory", { trade: "plumbers", area: "london" })).toThrow(/southampton/);
    expect(() => run("get_business_profile", { profile: "/plumber/none/" })).toThrow(/profileUrl/);
  });

  it("register with the browser through either WebMCP object, and do nothing without one", async () => {
    expect(registerWebMcpTools({}, {})).toBe(0);
    for (const place of ["document", "navigator"]) {
      const registerTool = vi.fn();
      const host = { modelContext: { registerTool } };
      expect(place === "document" ? registerWebMcpTools(host, {}) : registerWebMcpTools({}, host)).toBe(directoryTools.length);
      const tool = registerTool.mock.calls[0][0];
      expect(tool).toMatchObject({ name: "search_directory", inputSchema: { type: "object" }, annotations: { readOnlyHint: true } });
      expect(JSON.parse(await tool.execute({ trade: "locksmiths" })).totalMatches).toBeGreaterThan(0);
      expect(await tool.execute({ trade: "astronauts" })).toMatch(/^Error: Unknown trade/);
    }
  });
});

describe("sameAs links", () => {
  it("are published for the site only when real profiles are given", () => {
    expect(buildSiteJsonLd(ORIGIN, [])["@graph"][0]).not.toHaveProperty("sameAs");
    expect(buildSiteJsonLd(ORIGIN, ["https://example.com/st"])["@graph"][0]).toHaveProperty("sameAs", ["https://example.com/st"]);
  });

  it("use a firm's own entries, never search pages", () => {
    expect(businessProfileLinks([
      { href: "https://find-and-update.company-information.service.gov.uk/company/01234567" },
      { href: "https://find-and-update.company-information.service.gov.uk/search?q=a" },
      { href: "https://www.checkatrade.com/Search/Roofer/in/Totton" },
      { href: "https://www.checkatrade.com/trades/example" },
    ])).toEqual(["https://find-and-update.company-information.service.gov.uk/company/01234567", "https://www.checkatrade.com/trades/example"]);
  });
});
