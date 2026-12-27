/**
 * Cloudflare Worker for southamptontraders.co.uk.
 *
 * The site itself is prerendered static HTML in dist/public, served by
 * Cloudflare's static assets. This Worker answers the few /api/ routes that
 * need code and the read-only MCP server for AI agents (/mcp). Other requests
 * go to the static files: HTML, or the Markdown version if the client asks for it.
 */
import { TRPCError } from "@trpc/server";
import { submitBuilderApplication } from "../server/builderApplications";
import { submitSiteMessage } from "../server/siteMessages";
import type { DeliveryEnv } from "../server/ownerDelivery";
import { htmlResponse, markdownPath, markdownResponse, prefersMarkdown } from "./agentPages";
import { handleMcp, MCP_PATH, SERVER_CARD_PATHS, serverCardResponse } from "./mcp";
import { mergedServiceRedirect, thinTownRedirect } from "../client/src/data/trades";

type Env = DeliveryEnv & {
  ASSETS: { fetch(request: Request): Promise<Response> };
};

const CANONICAL_HOST = "southamptontraders.co.uk";

/**
 * Google should only see one copy of the site. Send www, the workers.dev test
 * address and plain http to https://southamptontraders.co.uk with a 301.
 * Local development hosts (localhost, 127.0.0.1) are left alone.
 */
export function canonicalRedirect(url: URL): string | null {
  const host = url.hostname;
  const isDuplicateHost = host === `www.${CANONICAL_HOST}` || host.endsWith(".workers.dev");
  const isInsecureApex = host === CANONICAL_HOST && url.protocol === "http:";
  if (!isDuplicateHost && !isInsecureApex) return null;
  return `https://${CANONICAL_HOST}${url.pathname}${url.search}`;
}

/** "/locations/totton/page/2/" -> "/locations/totton/", or null for any other path. */
export function pagedListBase(pathname: string): string | null {
  const match = pathname.match(/^(\/(?:[a-z0-9-]+\/)+)page\/\d+\/?$/);
  return match ? match[1] : null;
}

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json", "cache-control": "no-store" },
  });

/** Form endpoints: each emails the owner and stores nothing. */
const FORM_ROUTES: Record<string, (body: unknown, ip: string, env: DeliveryEnv) => Promise<unknown>> = {
  "/api/builder-application": submitBuilderApplication,
  "/api/site-message": submitSiteMessage,
};

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    const redirectTo = canonicalRedirect(url);
    if (redirectTo) return Response.redirect(redirectTo, 301);

    // Builder categories merged into trade pages keep their indexed URLs working.
    const mergedTo = mergedServiceRedirect(url.pathname);
    if (mergedTo) return Response.redirect(new URL(`${mergedTo}${url.search}`, url).toString(), 301);

    // Town pages with only a few firms are merged into the main trade or service page.
    const townTo = thinTownRedirect(url.pathname);
    if (townTo) {
      const target = new URL(townTo, url);
      target.search = url.search;
      return Response.redirect(target.toString(), 301);
    }

    if (url.pathname === "/api/health") return json({ status: "ok" });

    if (url.pathname === MCP_PATH) return handleMcp(request);
    if (SERVER_CARD_PATHS.includes(url.pathname)) return serverCardResponse(request);

    const handler = FORM_ROUTES[url.pathname];
    if (handler) {
      if (request.method !== "POST") return json({ message: "Method not allowed." }, 405);
      const ip = request.headers.get("cf-connecting-ip") || "unknown";
      try {
        const body = await request.json().catch(() => null);
        return json(await handler(body, ip, env));
      } catch (error) {
        if (error instanceof TRPCError) {
          const status = error.code === "BAD_REQUEST" ? 400 : error.code === "TOO_MANY_REQUESTS" ? 429 : 503;
          return json({ message: error.message }, status);
        }
        console.error(`[${url.pathname}] Request delivery failed.`, error instanceof Error ? error.message : "Unknown error");
        return json({ message: "The request could not be delivered. Please try again later." }, 503);
      }
    }

    const markdownFile = markdownPath(url.pathname);
    if (markdownFile && prefersMarkdown(request.headers.get("accept"))) {
      const markdown = await env.ASSETS.fetch(new Request(new URL(markdownFile, url), request));
      // Pages kept out of search have no Markdown version, so those fall through to HTML.
      if (markdown.ok || markdown.status === 304) return markdownResponse(markdown, `https://${CANONICAL_HOST}${url.pathname}`, false);
    }

    const response = await env.ASSETS.fetch(request);
    // A list page that no longer exists (fewer listings, or a short last page
    // folded into the one before) sends visitors and Google to page 1.
    if (response.status === 404) {
      const listBase = pagedListBase(url.pathname);
      if (listBase) return Response.redirect(new URL(listBase, url).toString(), 301);
    }
    // Static assets add a missing trailing slash with a 307. Make it a 301 so
    // Google treats /plumbers and /plumbers/ as one permanent address.
    if (response.status === 307) {
      const location = response.headers.get("location");
      if (location) return Response.redirect(new URL(location, url).toString(), 301);
    }
    if (response.ok || response.status === 304) {
      if (url.pathname.endsWith("/index.md")) return markdownResponse(response, `https://${CANONICAL_HOST}${url.pathname.slice(0, -"index.md".length)}`, true);
      if (markdownFile) return htmlResponse(response, url.pathname);
    }
    return response;
  },
};
