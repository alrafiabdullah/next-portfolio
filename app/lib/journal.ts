import type { Metadata } from "next";
import type { HomeBlogResponse } from "../services/blogService";

export const origin = "https://blogs.abdullahalrafi.com";
export const portfolio = "https://www.abdullahalrafi.com";
export const author = {
  "@type": "Person",
  "@id": portfolio + "/#person",
  name: "Abdullah Al Rafi",
  url: portfolio,
};
export const blogId = origin + "/#blog";
export const postPath = ({ slug, id }: Pick<HomeBlogResponse, "slug" | "id">) =>
  `/blog/${slug || "post"}-${id}`;
export const tagPath = (name: string) =>
  "/category/" + encodeURIComponent(name.toLowerCase().replace(/[_\s]+/g, "-"));
export const tagLabel = (name: string) =>
  name.replace(/[_-]+/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
export const displayDate = (date: string) =>
  new Date(date).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
export function topics(posts: HomeBlogResponse[]) {
  return [
    ...new Map(posts.flatMap((post) => post.tags).map((tag) => [tagPath(tag), tag])).values(),
  ].sort();
}
export function introduction(tag: string) {
  const copy: Record<string, string> = {
    android: "Android projects and notes on making everyday phone interactions easier.",
    projects: "How I design, build and refine software projects, from first idea to working code.",
    "vibe-coding":
      "Experiments with AI-assisted programming and what I learned while testing the results.",
    "version-control":
      "Git problems I’ve encountered, how I traced their causes and the fixes that worked.",
  };
  return (
    copy[tagPath(tag).split("/").pop()!] ||
    `Notes, experiments and practical lessons about ${tagLabel(tag)} by Abdullah Al Rafi.`
  );
}
export function metadataFor(
  path: string,
  title: string,
  description: string,
  image = "/opengraph-image",
): Metadata {
  const url = origin + path;
  const images = [new URL(image, origin).href];
  return {
    title,
    description,
    alternates: { canonical: url, types: { "application/rss+xml": origin + "/feed.xml" } },
    openGraph: { title, description, url, siteName: "Abdullah’s Blog", type: "website", images },
    twitter: { card: "summary_large_image", title, description, images },
  };
}
export function breadcrumb(title: string, path: string) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: origin + "/" },
      { "@type": "ListItem", position: 2, name: title, item: origin + path },
    ],
  };
}
export function schema(...nodes: unknown[]) {
  return JSON.stringify({ "@context": "https://schema.org", "@graph": nodes }).replace(
    /</g,
    "\\u003c",
  );
}
