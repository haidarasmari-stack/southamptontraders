import { ArrowRight, CheckCircle2, Eye, FileText, LogIn, PenLine, Save, Send } from "lucide-react";
import { FormEvent, useState } from "react";
import { Link } from "wouter";
import { Breadcrumbs } from "@/components/SiteFrame";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/_core/hooks/useAuth";
import { startLogin } from "@/const";
import { trpc } from "@/lib/trpc";
import { metaForPath, usePageMeta } from "@/lib/seo";

type EditorState = {
  id?: number;
  slug?: string;
  title: string;
  excerpt: string;
  body: string;
  status: "draft" | "published";
};

const emptyEditor: EditorState = { title: "", excerpt: "", body: "", status: "draft" };

function formatDate(value: Date | string | null) {
  if (!value) return "Not published";
  const date = value instanceof Date ? value : new Date(value);
  return Number.isNaN(date.getTime()) ? "Not published" : new Intl.DateTimeFormat("en-GB", { dateStyle: "medium" }).format(date);
}

export default function BlogAdmin() {
  usePageMeta(metaForPath("/admin/blog/"));
  const { loading, user } = useAuth();
  const isAdmin = user?.role === "admin";
  const posts = trpc.blog.adminList.useQuery(undefined, { enabled: typeof window !== "undefined" && !loading && isAdmin, retry: false });
  const utils = trpc.useUtils();
  const [editor, setEditor] = useState<EditorState>(emptyEditor);
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");
  const savePost = trpc.blog.save.useMutation({
    onSuccess: async (post) => {
      setEditor({ id: post.id, slug: post.slug, title: post.title, excerpt: post.excerpt, body: post.body, status: post.status });
      setNotice(post.status === "published" ? "Post published. It is now visible on the public blog." : "Draft saved. It is visible only to the site administrator.");
      setError("");
      await Promise.all([utils.blog.adminList.invalidate(), utils.blog.listPublished.invalidate()]);
    },
    onError: () => setError("The post could not be saved. Check your connection and try again."),
  });
  const setStatus = trpc.blog.setStatus.useMutation({
    onSuccess: async (result) => {
      setEditor((current) => current.id === result.id ? { ...current, status: result.status } : current);
      setNotice(result.status === "published" ? "Post published." : "Post unpublished and returned to drafts.");
      setError("");
      await Promise.all([utils.blog.adminList.invalidate(), utils.blog.listPublished.invalidate()]);
    },
    onError: () => setError("The post status could not be changed. Please try again."),
  });

  const selectPost = (post: NonNullable<typeof posts.data>[number]) => {
    setEditor({ id: post.id, slug: post.slug, title: post.title, excerpt: post.excerpt, body: post.body, status: post.status });
    setNotice("");
    setError("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const saveWithStatus = (status: EditorState["status"]) => {
    setNotice("");
    setError("");
    savePost.mutate({ id: editor.id, title: editor.title, excerpt: editor.excerpt, body: editor.body, status });
  };

  const save = (event: FormEvent<HTMLFormElement>, status: EditorState["status"]) => {
    event.preventDefault();
    saveWithStatus(status);
  };

  if (loading) return <div className="page wrap narrow-page"><p className="blog-state" role="status">Checking administrator access…</p></div>;

  return <div className="page wrap blog-page blog-admin-page">
    <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Blog", href: "/blog/" }, { label: "Write a post" }]} />
    <header className="page-heading content-page-heading blog-heading">
      <span className="browse-icon"><PenLine size={21} aria-hidden="true" /></span>
      <p className="eyebrow">Owner workspace · protected editor</p>
      <h1>Write a blog post.</h1>
      <p className="section-intro">Create a draft and publish it when it’s ready. Only published posts are visible on the public blog. Drafts are stored for the administrator; avoid adding private or sensitive details.</p>
    </header>

    {!user && <section className="blog-access-card"><h2>Sign in to continue</h2><p>Use the site owner’s Manus account. Blog editing is restricted to administrators.</p><Button type="button" onClick={() => startLogin()}><LogIn size={16} /> Sign in</Button></section>}
    {user && !isAdmin && <section className="blog-access-card" role="alert"><h2>Administrator access required</h2><p>This account can’t edit blog posts. Sign in with the site owner’s administrator account.</p></section>}

    {isAdmin && <div className="blog-admin-grid">
      <section className="blog-editor-panel" aria-labelledby="blog-editor-heading">
        <div className="blog-panel-heading"><div><p className="eyebrow">{editor.id ? `Post ${editor.status}` : "New article"}</p><h2 id="blog-editor-heading">{editor.id ? "Edit post" : "Start a draft"}</h2></div>{editor.id && <span className={`status-tag ${editor.status === "published" ? "status-tag-published" : ""}`}>{editor.status === "published" ? "Published" : "Draft"}</span>}</div>
        {editor.slug && editor.status === "published" && <p className="blog-public-link">Public URL: <Link href={`/blog/${editor.slug}/`}>/blog/{editor.slug}/ <ArrowRight size={14} aria-hidden="true" /></Link></p>}
        <form className="form-card blog-editor-form" onSubmit={(event) => save(event, editor.status)}>
          <label className="form-field"><span>Title <b>*</b></span><input required minLength={4} maxLength={180} value={editor.title} onChange={(event) => setEditor({ ...editor, title: event.target.value })} placeholder="A clear, useful article title" /></label>
          <label className="form-field"><span>Short summary <b>*</b></span><textarea required minLength={10} maxLength={320} rows={3} value={editor.excerpt} onChange={(event) => setEditor({ ...editor, excerpt: event.target.value })} placeholder="A short introduction shown on the blog page." /><small>10–320 characters.</small></label>
          <label className="form-field"><span>Article text <b>*</b></span><textarea required minLength={30} maxLength={12000} rows={16} value={editor.body} onChange={(event) => setEditor({ ...editor, body: event.target.value })} placeholder="Write your article here. Separate paragraphs with a blank line." /><small>{editor.body.length.toLocaleString("en-GB")} / 12,000 characters · plain text; separate paragraphs with a blank line.</small></label>
          {error && <p className="form-error" role="alert">{error}</p>}
          {notice && <p className="inline-success" role="status"><CheckCircle2 size={16} aria-hidden="true" />{notice}</p>}
          <div className="blog-editor-actions">
            <Button type="submit" disabled={savePost.isPending || setStatus.isPending}><Save size={16} aria-hidden="true" /> {savePost.isPending ? "Saving…" : editor.id ? "Save changes" : "Save draft"}</Button>
            {editor.status !== "published" && <Button type="button" variant="outline" disabled={savePost.isPending || setStatus.isPending} onClick={() => saveWithStatus("published")}><Send size={16} aria-hidden="true" /> Publish</Button>}
            {editor.status === "published" && <Button type="button" variant="outline" disabled={savePost.isPending || setStatus.isPending} onClick={() => editor.id && setStatus.mutate({ id: editor.id, status: "draft" })}><Eye size={16} aria-hidden="true" /> Unpublish</Button>}
            <Button type="button" variant="ghost" disabled={savePost.isPending} onClick={() => { setEditor(emptyEditor); setNotice(""); setError(""); }}>New post</Button>
          </div>
          <p className="blog-publish-note">Publishing makes this article publicly readable. Saving a draft keeps it private.</p>
        </form>
      </section>

      <aside className="blog-post-list" aria-labelledby="blog-post-list-heading">
        <div className="blog-panel-heading"><div><p className="eyebrow">Your writing</p><h2 id="blog-post-list-heading">Posts</h2></div><FileText size={20} aria-hidden="true" /></div>
        {posts.isLoading && <p className="blog-state">Loading posts…</p>}
        {posts.isError && <p className="form-error" role="alert">Posts couldn’t be loaded. Confirm you are signed in as an administrator.</p>}
        {!posts.isLoading && !posts.isError && !posts.data?.length && <p className="blog-state">No posts yet. Start with a draft.</p>}
        {posts.data?.map((post) => <article className="blog-admin-post" key={post.id}>
          <div className="blog-admin-post-meta"><span className={`status-tag ${post.status === "published" ? "status-tag-published" : ""}`}>{post.status === "published" ? "Published" : "Draft"}</span><time>{post.status === "published" ? formatDate(post.publishedAt) : `Updated ${formatDate(post.updatedAt)}`}</time></div>
          <h3>{post.title}</h3>
          <p>{post.excerpt}</p>
          <div className="blog-admin-post-actions"><Button type="button" variant="outline" size="sm" onClick={() => selectPost(post)}>Edit</Button>{post.status === "draft" ? <Button type="button" variant="ghost" size="sm" disabled={setStatus.isPending} onClick={() => setStatus.mutate({ id: post.id, status: "published" })}>Publish</Button> : <Button type="button" variant="ghost" size="sm" disabled={setStatus.isPending} onClick={() => setStatus.mutate({ id: post.id, status: "draft" })}>Unpublish</Button>}</div>
        </article>)}
      </aside>
    </div>}

    <div className="content-page-cta"><Link className="text-link" href="/blog/">View public blog <ArrowRight size={16} aria-hidden="true" /></Link></div>
  </div>;
}
