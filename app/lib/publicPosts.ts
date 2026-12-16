import "server-only";
import { cache } from "react";
import { notFound, permanentRedirect } from "next/navigation";
import type { BlogResponse, HomeBlogResponse } from "../services/blogService";
import { postPath } from "./journal";

async function read(query: string) {
  const base = (
    process.env.BLOG_API_BASE_URL ||
    process.env.NEXT_PUBLIC_API_BASE_URL ||
    "http://127.0.0.1:8000"
  ).replace(/\/$/, "");
  const response = await fetch(`${base}/blog/?${query}`, {
    headers: { "X-App-Source": "blog" },
    cache: "no-store",
    signal: AbortSignal.timeout(8000),
  });
  if (response.status === 404 && query.startsWith("blog_id=")) return null;
  if (!response.ok) throw new Error(`Journal API returned ${response.status}`);
  return response.json();
}
export const listPosts = cache(async (): Promise<HomeBlogResponse[]> => {
  const data = await read("less_details=true");
  if (!Array.isArray(data)) throw new Error("Missing journal list");
  return data
    .filter((post) => post.is_draft === false)
    .sort((a, b) => Date.parse(b.published_at) - Date.parse(a.published_at));
});
export const article = cache(async (id: string): Promise<BlogResponse> => {
  const uuid = id.match(/(?:^|-)([a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12})$/i)?.[1];
  if (!uuid) notFound();
  const post = await read("blog_id=" + uuid);
  if (!post || post.is_draft) notFound();
  // Older backends omit draft status from detail responses. Require a public
  // listing there as well during rollout. The list is shared with navigation.
  if (post.is_draft === undefined && !(await listPosts()).some((p) => p.id === post.id)) notFound();
  if (post.id !== uuid.toLowerCase() || typeof post.content_html !== "string")
    throw new Error("Invalid article response");
  if (postPath(post) !== "/blog/" + id) permanentRedirect(postPath(post));
  return post;
});
