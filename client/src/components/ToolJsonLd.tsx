import { freeTools } from "@/data/freeTools";
import { buildToolJsonLd, serializeJsonLd } from "@/data/jsonld";
import { SITE_ORIGIN } from "@/lib/seo";

/** Structured data for a free tool page, from the same name and summary the free tools hub shows. */
export default function ToolJsonLd({ path }: { path: string }) {
  const tool = freeTools.find((item) => item.path.replace(/\/$/, "") === path.replace(/\/$/, ""));
  if (!tool) return null;
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(buildToolJsonLd(SITE_ORIGIN, tool)) }} />;
}
