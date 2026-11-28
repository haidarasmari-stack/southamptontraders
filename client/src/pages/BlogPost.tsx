import { ArrowLeft, BookOpenText } from "lucide-react";
import { Link, useRoute } from "wouter";
import { Breadcrumbs } from "@/components/SiteFrame";
import { buildArticleJsonLd, serializeJsonLd } from "@/data/jsonld";
import { trpc } from "@/lib/trpc";
import { metaForPath, SITE_ORIGIN, usePageMeta } from "@/lib/seo";

function formatDate(value: Date | string | null) {
  if (!value) return "Recently published";
  const date = value instanceof Date ? value : new Date(value);
  return Number.isNaN(date.getTime()) ? "Recently published" : new Intl.DateTimeFormat("en-GB", { dateStyle: "long" }).format(date);
}

export default function BlogPost() {
  const [, params] = useRoute("/blog/:slug/");
  const slug = params?.slug ?? "";
  const article = trpc.blog.getPublished.useQuery({ slug }, {
    enabled: typeof window !== "undefined" && Boolean(slug),
    retry: false,
  });
  const post = article.data;
  const fallbackMeta = metaForPath(`/blog/${slug}/`);
  const pageMeta = post
    ? { title: `${post.title} | Southampton Traders`, description: post.excerpt, path: `/blog/${post.slug}/`, ogType: "article" as const }
    : article.data === null
      ? { ...fallbackMeta, noindex: true }
      : fallbackMeta;
  usePageMeta(pageMeta);

  const canonicalUrl = new URL(`/blog/${post?.slug ?? slug}/`, SITE_ORIGIN).toString();
  const jsonLd = post?.publishedAt ? buildArticleJsonLd(SITE_ORIGIN, canonicalUrl, {
    headline: post.title,
    description: post.excerpt,
    section: "Building advice",
    datePublished: post.publishedAt.toISOString(),
    dateModified: post.updatedAt.toISOString(),
  }) : null;

  return <div className="page wrap narrow-page blog-page">
    <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Blog", href: "/blog/" }, { label: post?.title ?? "Article" }]} />
    {article.isLoading && <div className="blog-state" role="status">Loading article…</div>}
    {article.isError && <div className="blog-state" role="alert"><h1>Article unavailable</h1><p>We couldn’t load this article just now. Please try again later.</p><Link className="text-link" href="/blog/">Back to the blog <ArrowLeft size={16} aria-hidden="true" /></Link></div>}
    {!article.isLoading && !article.isError && !post && <div className="blog-state"><h1>Article not found</h1><p>This article may have been unpublished or the link may be incorrect.</p><Link className="text-link" href="/blog/">Back to the blog <ArrowLeft size={16} aria-hidden="true" /></Link></div>}
    {post && <article className="policy-content homeowner-guide-content blog-article">
      <header className="page-heading content-page-heading blog-article-heading">
        <span className="browse-icon"><BookOpenText size={21} aria-hidden="true" /></span>
        <p className="eyebrow">Building advice</p>
        <h1>{post.title}</h1>
        <p className="section-intro">{post.excerpt}</p>
        <p className="guide-byline">By Southampton Traders · Published <time dateTime={post.publishedAt?.toISOString?.() ?? undefined}>{formatDate(post.publishedAt)}</time></p>
      </header>
      <div className="blog-body">{post.body.split(/\n\s*\n/).map((paragraph, index) => paragraph.trim() && <p key={index}>{paragraph.trim()}</p>)}</div>
      <div className="content-page-cta"><Link className="button button-outline" href="/blog/"><ArrowLeft size={16} aria-hidden="true" /> Back to all articles</Link></div>
      {jsonLd && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }} />}
    </article>}
  </div>;
}
