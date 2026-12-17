import "server-only";
import { readFile } from "node:fs/promises";
import { cache } from "react";
import { notFound } from "next/navigation";
import type { BlogResponse, HomeBlogResponse } from "../services/blogService";
import { postPath } from "./journal";
import { fetchPublished } from "./fetchPublished";

const snapshot = cache(async (): Promise<BlogResponse[]> => {
  if (process.env.NODE_ENV === "development") return fetchPublished();
  return JSON.parse(await readFile(".pages-data/posts.json", "utf8"));
});

// Only summaries may cross the client boundary on the saved page.
export const listPosts = cache(
  async (): Promise<HomeBlogResponse[]> =>
    (await snapshot()).map(
      ({
        id,
        title,
        slug,
        cover_image_url,
        cover_alt,
        published_at,
        updated_at,
        excerpt,
        tags,
      }) => ({
        id,
        title,
        slug,
        cover_image_url,
        cover_alt,
        published_at,
        updated_at,
        excerpt,
        tags,
        is_draft: false,
      }),
    ),
);

export const article = cache(async (id: string) => {
  const post = (await snapshot()).find((item) => postPath(item) === "/blog/" + id);
  if (!post) notFound();
  return post;
});
