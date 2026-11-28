import { TRPCError } from "@trpc/server";
import { and, desc, eq } from "drizzle-orm";
import { z } from "zod";
import { blogPosts } from "../drizzle/schema";
import { getDb } from "./db";
import { adminProcedure, publicProcedure, router } from "./_core/trpc";

export const blogPostInputSchema = z.object({
  id: z.number().int().positive().optional(),
  title: z.string().trim().min(4).max(180),
  excerpt: z.string().trim().min(10).max(320),
  body: z.string().trim().min(30).max(12_000),
  status: z.enum(["draft", "published"]),
});

export function slugifyBlogTitle(title: string) {
  const slug = title
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 150)
    .replace(/-+$/g, "");
  return slug || "building-advice";
}

async function requireDatabase() {
  const db = await getDb();
  if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "The blog database is unavailable." });
  return db;
}

async function getAdminPostById(id: number) {
  const db = await requireDatabase();
  const [post] = await db.select().from(blogPosts).where(eq(blogPosts.id, id)).limit(1);
  return post ?? null;
}

export const blogRouter = router({
  listPublished: publicProcedure.query(async () => {
    const db = await requireDatabase();
    return db
      .select({ id: blogPosts.id, slug: blogPosts.slug, title: blogPosts.title, excerpt: blogPosts.excerpt, publishedAt: blogPosts.publishedAt })
      .from(blogPosts)
      .where(eq(blogPosts.status, "published"))
      .orderBy(desc(blogPosts.publishedAt), desc(blogPosts.id))
      .limit(50);
  }),

  getPublished: publicProcedure
    .input(z.object({ slug: z.string().min(1).max(191) }))
    .query(async ({ input }) => {
      const db = await requireDatabase();
      const [post] = await db
        .select({ id: blogPosts.id, slug: blogPosts.slug, title: blogPosts.title, excerpt: blogPosts.excerpt, body: blogPosts.body, publishedAt: blogPosts.publishedAt, updatedAt: blogPosts.updatedAt })
        .from(blogPosts)
        .where(and(eq(blogPosts.slug, input.slug), eq(blogPosts.status, "published")))
        .limit(1);
      return post ?? null;
    }),

  adminList: adminProcedure.query(async () => {
    const db = await requireDatabase();
    return db.select().from(blogPosts).orderBy(desc(blogPosts.updatedAt), desc(blogPosts.id)).limit(100);
  }),

  save: adminProcedure
    .input(blogPostInputSchema)
    .mutation(async ({ input }) => {
      const db = await requireDatabase();
      const values = { title: input.title, excerpt: input.excerpt, body: input.body };

      if (input.id) {
        const existing = await getAdminPostById(input.id);
        if (!existing) throw new TRPCError({ code: "NOT_FOUND", message: "This blog post no longer exists." });
        const publishedAt = input.status === "published" ? existing.publishedAt ?? new Date() : null;
        await db.update(blogPosts).set({ ...values, status: input.status, publishedAt, updatedAt: new Date() }).where(eq(blogPosts.id, input.id));
        const updated = await getAdminPostById(input.id);
        if (!updated) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "The saved blog post could not be reloaded." });
        return updated;
      }

      const baseSlug = slugifyBlogTitle(input.title);
      let slug = baseSlug;
      let suffix = 2;
      while ((await db.select({ id: blogPosts.id }).from(blogPosts).where(eq(blogPosts.slug, slug)).limit(1)).length) {
        slug = `${baseSlug.slice(0, 145)}-${suffix++}`;
      }
      await db.insert(blogPosts).values({ ...values, slug, status: input.status, publishedAt: input.status === "published" ? new Date() : null });
      const [created] = await db.select().from(blogPosts).where(eq(blogPosts.slug, slug)).limit(1);
      if (!created) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "The blog post was saved but could not be reloaded." });
      return created;
    }),

  setStatus: adminProcedure
    .input(z.object({ id: z.number().int().positive(), status: z.enum(["draft", "published"]) }))
    .mutation(async ({ input }) => {
      const existing = await getAdminPostById(input.id);
      if (!existing) throw new TRPCError({ code: "NOT_FOUND", message: "This blog post no longer exists." });
      const db = await requireDatabase();
      const publishedAt = input.status === "published" ? existing.publishedAt ?? new Date() : null;
      await db.update(blogPosts).set({ status: input.status, publishedAt, updatedAt: new Date() }).where(eq(blogPosts.id, input.id));
      return { id: input.id, status: input.status, publishedAt };
    }),
});
