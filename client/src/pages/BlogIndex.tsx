import { ArrowRight, BookOpenText, PenLine } from "lucide-react";
import { Link } from "wouter";
import { Breadcrumbs } from "@/components/SiteFrame";
import { trpc } from "@/lib/trpc";
import { metaForPath, usePageMeta } from "@/lib/seo";

function formatDate(value: Date | string | null) {
  if (!value) return "Recently published";
  const date = value instanceof Date ? value : new Date(value);
  return Number.isNaN(date.getTime()) ? "Recently published" : new Intl.DateTimeFormat("en-GB", { dateStyle: "long" }).format(date);
}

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
      <Link className="text-link blog-owner-link" href="/admin/blog/"><PenLine size={16} aria-hidden="true" /> Owner? Write a blog post <ArrowRight size={15} aria-hidden="true" /></Link>
    </header>

    <section className="blog-list" aria-label="Published blog posts" aria-live="polite">
      {posts.isLoading && <p className="blog-state">Loading articles…</p>}
      {posts.isError && <p className="form-error" role="alert">Articles could not be loaded just now. Please try again later.</p>}
      {!posts.isLoading && !posts.isError && posts.data?.length === 0 && <div className="blog-state blog-empty"><h2>New articles are on the way.</h2><p>Published posts will appear here. Drafts are visible only to the site administrator.</p></div>}
      {posts.data?.map((post) => <article className="blog-card" key={post.id}>
        <p className="eyebrow blog-card-date"><time dateTime={post.publishedAt?.toISOString?.() ?? undefined}>{formatDate(post.publishedAt)}</time></p>
        <h2><Link href={`/blog/${post.slug}/`}>{post.title}</Link></h2>
        <p className="blog-card-excerpt">{post.excerpt}</p>
        <Link className="text-link" href={`/blog/${post.slug}/`}>Read article <ArrowRight size={16} aria-hidden="true" /></Link>
      </article>)}
    </section>
  </div>;
}
