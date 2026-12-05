import { describe, expect, it } from "vitest";
import { appRouter } from "./routers";
import { blogPostInputSchema, slugifyBlogTitle } from "./blog";
import type { TrpcContext } from "./_core/context";

function createContext(role: "user" | "admin" | null): TrpcContext {
  const user = role ? {
    id: 1,
    openId: "blog-test-user",
    email: "blog-test@example.com",
    name: "Blog Test User",
    loginMethod: "manus",
    role,
    createdAt: new Date(),
    updatedAt: new Date(),
    lastSignedIn: new Date(),
  } as NonNullable<TrpcContext["user"]> : null;
  return {
    user,
    req: { protocol: "https", headers: {} } as TrpcContext["req"],
    res: {} as TrpcContext["res"],
  };
}

describe("blog post rules", () => {
  it("generates readable, normalized slugs and a safe fallback", () => {
    expect(slugifyBlogTitle("Café & Kitchen Extensions!"))
      .toBe("cafe-and-kitchen-extensions");
    expect(slugifyBlogTitle("東京"))
      .toBe("building-advice");
  });

  it("validates trimmed editor fields and rejects undersized content", () => {
    const valid = {
      title: " Choosing a Builder ",
      excerpt: " What to check before deciding. ",
      body: "Ask for references and check the written scope before work begins.",
      status: "draft",
    };
    expect(blogPostInputSchema.safeParse(valid).success).toBe(true);
    expect(blogPostInputSchema.safeParse({ ...valid, title: "Hi" }).success).toBe(false);
    expect(blogPostInputSchema.safeParse({ ...valid, body: "Too short" }).success).toBe(false);
    expect(blogPostInputSchema.safeParse({ ...valid, status: "scheduled" }).success).toBe(false);
  });

  it("blocks anonymous and non-admin users from blog management operations", async () => {
    for (const role of [null, "user"] as const) {
      const caller = appRouter.createCaller(createContext(role));
      await expect(caller.blog.adminList()).rejects.toMatchObject({ code: "FORBIDDEN" });
      await expect(caller.blog.save({
        title: "A valid title",
        excerpt: "A sufficiently detailed summary.",
        body: "This is a sufficiently long body for an administrator-only test.",
        status: "draft",
      })).rejects.toMatchObject({ code: "FORBIDDEN" });
    }
  });
});
