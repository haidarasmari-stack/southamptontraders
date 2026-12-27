/** What the Worker adds for AI agents: Markdown versions of pages and discovery headers. */

const quality = (accept: string, type: string) => {
  for (const part of accept.split(",")) {
    const [name, ...params] = part.trim().toLowerCase().split(";").map((item) => item.trim());
    if (name !== type) continue;
    const q = params.find((param) => param.startsWith("q="));
    return q ? Number(q.slice(2)) || 0 : 1;
  }
  return undefined;
};

/** True when the client names text/markdown and does not prefer HTML to it. Browsers never name it. */
export function prefersMarkdown(accept: string | null) {
  const markdown = quality(accept ?? "", "text/markdown");
  return Boolean(markdown) && markdown! >= (quality(accept ?? "", "text/html") ?? 0);
}

/** "/plumbers/" -> "/plumbers/index.md". Other addresses (files, or a missing trailing slash) have no Markdown version. */
export function markdownPath(pathname: string) {
  return pathname.endsWith("/") ? `${pathname}index.md` : null;
}

/** RFC 8288 links from the home page to the resources written for agents. */
export const HOME_LINKS = [
  '</llms.txt>; rel="describedby"; type="text/plain"',
  '</index.md>; rel="alternate"; type="text/markdown"',
  '</.well-known/mcp/server-card.json>; rel="service-desc"; type="application/json"',
  '</sitemap.xml>; rel="sitemap"; type="application/xml"',
].join(", ");

function withHeaders(response: Response, edit: (headers: Headers) => void) {
  const copy = new Response(response.body, response);
  edit(copy.headers);
  return copy;
}

export function markdownResponse(response: Response, pageUrl: string, requestedDirectly: boolean) {
  return withHeaders(response, (headers) => {
    headers.set("content-type", "text/markdown; charset=utf-8");
    headers.set("link", `<${pageUrl}>; rel="canonical"`);
    headers.append("vary", "Accept");
    // The .md address repeats the page, so keep it out of search results.
    if (requestedDirectly) headers.set("x-robots-tag", "noindex");
  });
}

export function htmlResponse(response: Response, pathname: string) {
  return withHeaders(response, (headers) => {
    headers.append("vary", "Accept");
    headers.set("link", pathname === "/" ? HOME_LINKS : '</llms.txt>; rel="describedby"; type="text/plain"');
  });
}
