import type { BlogResponse } from "../services/blogService";

export async function fetchPublished(): Promise<BlogResponse[]> {
  const base = process.env.BLOG_API_BASE_URL || process.env.NEXT_PUBLIC_API_BASE_URL;
  if (!base) throw new Error("Missing blog API URL");
  const response = await fetch(`${base.replace(/\/$/, "")}/blog/`, {
    headers: { "X-App-Source": "blog" },
    signal: AbortSignal.timeout(20000),
  });
  if (!response.ok) throw new Error(`Journal API returned ${response.status}`);
  const posts = await response.json();
  if (
    !Array.isArray(posts) ||
    posts.some(
      (post) =>
        post?.is_draft !== false ||
        !/^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/.test(post.id) ||
        typeof post.slug !== "string" ||
        !/^[\w-]*$/.test(post.slug) ||
        !post.title ||
        !Array.isArray(post.tags) ||
        !Number.isFinite(Date.parse(post.published_at)) ||
        typeof post.content_html !== "string",
    )
  )
    throw new Error("Invalid published article snapshot");
  return posts.sort((a, b) => Date.parse(b.published_at) - Date.parse(a.published_at));
}
