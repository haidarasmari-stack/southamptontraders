import { ArrowRight, BookOpenText } from "lucide-react";
import { Link } from "wouter";
import { Breadcrumbs } from "@/components/SiteFrame";
import { trpc } from "@/lib/trpc";
import { metaForPath, usePageMeta } from "@/lib/seo";

function formatDate(value: Date | string | null) {
  if (!value) return "Recently published";
  const date = value instanceof Date ? value : new Date(value);
  return Number.isNaN(date.getTime()) ? "Recently published" : new Intl.DateTimeFormat("en-GB", { dateStyle: "long" }).format(date);
}

const articleGuides = [
  "/guides/home-extension-planning/",
  "/guides/planning-permission/",
  "/guides/party-wall-agreements/",
  "/guides/checking-a-builder/",
  "/guides/loft-conversion/",
  "/guides/loft-conversions-southampton/",
  "/guides/house-extensions-winchester/",
  "/guides/planning-permission-southampton/",
  "/guides/building-regulations-southampton/",
  "/guides/building-project-timeline/",
  "/guides/hmo-rules-southampton/",
  "/guides/extension-costs-hampshire/",
  "/guides/extensions-totton-new-forest/",
  "/guides/boiler-replacement-cost-southampton/",
  "/guides/rewiring-cost-southampton/",
  "/guides/new-roof-cost-southampton/",
  "/guides/bathroom-cost-southampton/",
];

export default function BlogIndex() {
  usePageMeta(metaForPath("/blog/"));
  const posts = trpc.blog.listPublished.useQuery(undefined, {
    enabled: typeof window !== "undefined",
    retry: false,
  });

  return <div className="page wrap narrow-page blog-page">
    <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Blog" }]} />
    <header className="page-heading content-page-heading blog-heading">
      <span className="browse-icon"><BookOpenText size={21} aria-hidden="true" /></span>
      <p className="eyebrow">Southampton Traders · practical advice</p>
      <h1>Ideas and advice for your building project.</h1>
      <p className="section-intro">Articles about planning building work, choosing a builder and making a clearer start on your home project.</p>
    </header>

    <section className="blog-list" aria-label="Published blog posts" aria-live="polite">
      {posts.data?.map((post) => <article className="blog-card" key={post.id}>
        <p className="eyebrow blog-card-date"><time dateTime={post.publishedAt?.toISOString?.() ?? undefined}>{formatDate(post.publishedAt)}</time></p>
        <h2><Link href={`/blog/${post.slug}/`}>{post.title}</Link></h2>
        <p className="blog-card-excerpt">{post.excerpt}</p>
        <Link className="text-link" href={`/blog/${post.slug}/`}>Read article <ArrowRight size={16} aria-hidden="true" /></Link>
      </article>)}
      {/* The guides are the site's articles. They are listed in the server HTML so the
          page is useful without the blog database (the static Cloudflare build has none). */}
      {articleGuides.map((guide) => {
        const meta = metaForPath(guide);
        return <article className="blog-card" key={guide}>
          <h2><Link href={guide}>{meta.title.replace(/ \| Southampton Traders$/, "")}</Link></h2>
          <p className="blog-card-excerpt">{meta.description}</p>
          <Link className="text-link" href={guide}>Read guide <ArrowRight size={16} aria-hidden="true" /></Link>
        </article>;
      })}
    </section>
  </div>;
}
