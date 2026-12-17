import { listPosts } from "../lib/publicPosts";
import { rss } from "../lib/xml";

export const dynamic = "force-static";
export async function GET() {
  return new Response(rss(await listPosts()), {
    headers: { "Content-Type": "application/rss+xml; charset=utf-8" },
  });
}
