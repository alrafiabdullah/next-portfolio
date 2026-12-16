import type { HomeBlogResponse } from "../services/blogService";
import { origin, postPath, tagPath, topics } from "./journal";
function escapeXml(s: string) {
  return s
    .replace(/[\x00-\x08\x0b\x0c\x0e-\x1f]/g, "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}
const declaration = '<?xml version="1.0" encoding="UTF-8"?>';
export function rss(posts: HomeBlogResponse[]) {
  return (
    declaration +
    `<rss version="2.0"><channel><title>Abdullah’s Blog</title><link>${origin}/</link><description>Engineering notes by Abdullah Al Rafi</description>${posts
      .map(
        (p) =>
          `<item><title>${escapeXml(p.title)}</title><link>${escapeXml(origin + postPath(p))}</link><guid isPermaLink="false">urn:uuid:${escapeXml(p.id)}</guid><pubDate>${new Date(p.published_at).toUTCString()}</pubDate><description>${escapeXml(p.excerpt)}</description></item>`,
      )
      .join("")}</channel></rss>`
  );
}
export function sitemap(posts: HomeBlogResponse[]) {
  function entry(path: string, date?: string) {
    return `<url><loc>${escapeXml(origin + path)}</loc>${date ? `<lastmod>${new Date(date).toISOString()}</lastmod>` : ""}</url>`;
  }
  return (
    declaration +
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${
      entry("/") +
      entry("/about") +
      topics(posts)
        .map((t) => entry(tagPath(t)))
        .join("") +
      posts.map((p) => entry(postPath(p), p.updated_at)).join("")
    }</urlset>`
  );
}
