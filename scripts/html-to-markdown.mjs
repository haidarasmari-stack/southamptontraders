import TurndownService from "turndown";
import { gfm } from "turndown-plugin-gfm";

const service = new TurndownService({ headingStyle: "atx", bulletListMarker: "-", codeBlockStyle: "fenced", emDelimiter: "_" });
service.use(gfm);
// Interactive controls, icons and photos carry nothing useful in a text version.
service.remove(["script", "style", "noscript", "svg", "form", "button", "input", "select", "textarea", "iframe"]);
service.addRule("decorative", {
  filter: (node) => node.nodeName === "IMG" || node.getAttribute?.("aria-hidden") === "true",
  replacement: () => "",
});
// Whole cards are often one link. Markdown links must stay on one line, so flatten what is inside.
service.addRule("links", {
  filter: (node) => node.nodeName === "A" && Boolean(node.getAttribute("href")),
  replacement: (content, node) => {
    const label = content.replace(/^\s*#+\s+/gm, "").replace(/\*\*/g, "").replace(/\s+/g, " ").trim();
    return label ? `[${label}](${node.getAttribute("href")})` : "";
  },
});

/** The page's <main> content as Markdown, with a short front matter block. `html` is a full prerendered page. */
export function pageMarkdown(html, { title, description, url, lastmod }) {
  const main = html.match(/<main id="main">([\s\S]*)<\/main>/)?.[1];
  if (!main) throw new Error(`No <main> content found for ${url}`);
  const source = main
    // React's text-node markers.
    .replaceAll("<!-- -->", "")
    // Neighbouring inline elements are spaced by CSS on the site, so give them a space here.
    .replace(/<\/(strong|small|span|a|time|b)><(strong|small|span|a|time|b)\b/g, "</$1> <$2")
    .replace(/href="(\/[^"]*|#[^"]*)"/g, (_, href) => `href="${new URL(href.replaceAll("&amp;", "&"), url).toString().replaceAll("&", "&amp;")}"`);
  const body = service.turndown(source).replace(/[ \t]+$/gm, "").replace(/\n{3,}/g, "\n\n").trim();
  const frontMatter = [`title: ${JSON.stringify(title)}`, `description: ${JSON.stringify(description)}`, `url: ${url}`, ...(lastmod ? [`last_modified: ${lastmod}`] : [])];
  return `---\n${frontMatter.join("\n")}\n---\n\n${body}\n`;
}
