import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import React from "react";
import { renderToString } from "react-dom/server";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { httpBatchLink } from "@trpc/client";
import superjson from "superjson";
import { Router } from "wouter";
import { createServer } from "vite";
import { createLastModLookup, ensureFullHistory } from "./sitemap-lastmod.mjs";
import { pageMarkdown } from "./html-to-markdown.mjs";

// Tells vite.config.ts to leave out editor-only plugins (jsx-loc) for the prerender.
process.env.PRERENDER = "1";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const output = path.join(root, "dist", "public");
const fixedRoutes = [
  "/", "/builder/reds-builders-limited/", "/request-quote/", "/project-brief/", "/extension-cost-calculator/", "/free-tools/", "/loft-conversion-cost-calculator/", "/planning-permission-checker/", "/party-wall-notice-generator/", "/party-wall-notice-reply/", "/quote-and-invoice-maker/", "/google-search-preview-tool/", "/review-request-message-maker/", "/builder-area/", "/claim-your-listing/", "/admin/blog/",
  "/how-it-works/", "/homeowner-guides/", "/blog/", "/guides/home-extension-planning/", "/guides/loft-conversion/", "/guides/checking-a-builder/", "/guides/planning-permission/", "/guides/party-wall-agreements/", "/guides/loft-conversions-southampton/", "/guides/house-extensions-winchester/", "/guides/planning-permission-southampton/", "/guides/building-regulations-southampton/", "/guides/building-project-timeline/", "/guides/hmo-rules-southampton/", "/guides/extension-costs-hampshire/", "/guides/extensions-totton-new-forest/", "/guides/southampton-trades-report-2026/", "/about/", "/reviews/", "/privacy/", "/cookies/", "/terms/", "/contact/", "/shortlist/", "/404",
];

const escapeHtml = (value) => value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&#39;");
const normalize = (route) => route === "/" || route === "/404" ? route : route.replace(/\/$/, "");
const headValue = (html, selector, pattern, replacement) => {
  if (pattern.test(html)) return html.replace(pattern, replacement);
  return html.replace("</head>", `${replacement}\n    </head>`);
};

const vite = await createServer({
  configFile: path.join(root, "vite.config.ts"),
  root: path.join(root, "client"),
  server: { middlewareMode: true },
  appType: "custom",
  logLevel: "error",
});

try {
  const [{ default: App }, { metaForPath, SITE_ORIGIN, SHARE_IMAGE }, { builders, locations, services, getServiceAreaPages, getPagedListPaths }, { trades, traders, traderPath, getTradeAreaPages }, { trpc }, { costGuides }] = await Promise.all([
    vite.ssrLoadModule("/src/App.tsx"),
    vite.ssrLoadModule("/src/lib/seo.ts"),
    vite.ssrLoadModule("/src/data/catalog.ts"),
    vite.ssrLoadModule("/src/data/trades.ts"),
    vite.ssrLoadModule("/src/lib/trpc.ts"),
    vite.ssrLoadModule("/src/data/costGuides.ts"),
  ]);
  const { neighbourhoods, neighbourhoodPath } = await vite.ssrLoadModule("/src/data/neighbourhoods.ts");
  const { buildLlmsTxt } = await vite.ssrLoadModule("/src/agent/llmsTxt.ts");
  const queryClient = new QueryClient();
  const trpcClient = trpc.createClient({
    links: [httpBatchLink({ url: "http://localhost/api/trpc", transformer: superjson })],
  });
  const routes = [
    ...fixedRoutes,
    ...locations.flatMap((location) => [`/builders/${location.slug}/`, `/locations/${location.slug}/`]),
    ...services.map((service) => `/services/${service.slug}/`),
    ...getServiceAreaPages().map((page) => page.path),
    ...getPagedListPaths(),
    ...neighbourhoods.map((item) => neighbourhoodPath(item)),
    ...builders.map((builder) => `/builder/${builder.slug}/`),
    ...trades.map((trade) => `/${trade.slug}/`),
    ...getTradeAreaPages().map((page) => page.path),
    ...traders.map((trader) => traderPath(trader)),
    ...costGuides.map((guide) => guide.path),
  ];
  ensureFullHistory(root);
  const lastModFor = createLastModLookup(root);
  const template = await fs.readFile(path.join(output, "index.html"), "utf8");
  for (const rawRoute of routes) {
    const route = normalize(rawRoute);
    const meta = metaForPath(route);
    const canonical = new URL(meta.path, SITE_ORIGIN).toString();
    const title = escapeHtml(meta.title);
    const description = escapeHtml(meta.description);
    const robots = meta.noindex ? "noindex,follow" : "index,follow";
    const app = React.createElement(Router, { ssrPath: rawRoute }, React.createElement(App));
    const withProviders = React.createElement(trpc.Provider, { client: trpcClient, queryClient },
      React.createElement(QueryClientProvider, { client: queryClient }, app));
    const markup = renderToString(withProviders);
    let html = template.replace('<div id="root"></div>', `<div id="root">${markup}</div>`);
    html = html.replace(/<title>[^<]*<\/title>/, `<title>${title}</title>`);
    html = html.replace(/<meta name="description"[^>]*>/, `<meta name="description" content="${description}" />`);
    html = html.replace(/<meta name="robots"[^>]*>/, `<meta name="robots" content="${robots}" />`);
    html = html.replace(/<link rel="canonical"[^>]*>/, `<link rel="canonical" href="${escapeHtml(canonical)}" />`);
    html = html.replace(/<meta property="og:type"[^>]*>/, `<meta property="og:type" content="${escapeHtml(meta.ogType ?? "website")}" />`);
    html = html.replace(/<meta property="og:title"[^>]*>/, `<meta property="og:title" content="${title}" />`);
    html = html.replace(/<meta property="og:description"[^>]*>/, `<meta property="og:description" content="${description}" />`);
    html = html.replace(/<meta property="og:url"[^>]*>/, `<meta property="og:url" content="${escapeHtml(canonical)}" />`);
    html = html.replace(/<meta property="og:image"[^>]*>/, `<meta property="og:image" content="${escapeHtml(SHARE_IMAGE)}" />`);
    html = html.replace(/<meta name="twitter:title"[^>]*>/, `<meta name="twitter:title" content="${title}" />`);
    html = html.replace(/<meta name="twitter:description"[^>]*>/, `<meta name="twitter:description" content="${description}" />`);
    html = html.replace(/<meta name="twitter:image"[^>]*>/, `<meta name="twitter:image" content="${escapeHtml(SHARE_IMAGE)}" />`);
    // Pages open to search also get a Markdown version, which the Worker serves to agents that ask for it.
    const hasMarkdown = !meta.noindex;
    if (hasMarkdown) html = html.replace("</head>", `  <link rel="alternate" type="text/markdown" href="${escapeHtml(`${canonical}index.md`)}" />\n  </head>`);
    const relative = route === "/" ? "index.html" : route === "/404" ? "404/index.html" : `${route.slice(1)}/index.html`;
    const destination = path.join(output, relative);
    await fs.mkdir(path.dirname(destination), { recursive: true });
    await fs.writeFile(destination, html, "utf8");
    if (hasMarkdown) {
      const markdown = pageMarkdown(html, { title: meta.title, description: meta.description, url: canonical, lastmod: lastModFor(meta.path) });
      await fs.writeFile(path.join(path.dirname(destination), "index.md"), markdown, "utf8");
    }
  }
  // Static hosts (Cloudflare, Netlify) look for a top-level 404.html for unknown URLs.
  await fs.copyFile(path.join(output, "404", "index.html"), path.join(output, "404.html"));
  const sitemapPaths = [...new Set(routes.map((rawRoute) => metaForPath(normalize(rawRoute))).filter((meta) => !meta.noindex).map((meta) => meta.path))];
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapPaths.map((sitemapPath) => {
    const lastmod = lastModFor(sitemapPath);
    return `  <url><loc>${escapeHtml(new URL(sitemapPath, SITE_ORIGIN).toString())}</loc>${lastmod ? `<lastmod>${lastmod}</lastmod>` : ""}</url>`;
  }).join("\n")}\n</urlset>\n`;
  await fs.writeFile(path.join(output, "sitemap.xml"), sitemap, "utf8");
  const guides = sitemapPaths.filter((sitemapPath) => sitemapPath.startsWith("/guides/"))
    .map((sitemapPath) => ({ title: metaForPath(normalize(sitemapPath)).title.replace(/ \| Southampton Traders$/, ""), url: new URL(sitemapPath, SITE_ORIGIN).toString() }));
  await fs.writeFile(path.join(output, "llms.txt"), buildLlmsTxt(SITE_ORIGIN, guides), "utf8");
  console.log(`Prerendered ${routes.length} route documents into dist/public.`);
  console.log(`Wrote sitemap.xml with ${sitemapPaths.length} indexable URLs.`);
} finally {
  await vite.close();
}
