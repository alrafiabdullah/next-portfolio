import { listPosts } from "../lib/publicPosts";
import { sitemap } from "../lib/xml";

export const dynamic = "force-static";
export async function GET() {
  return new Response(sitemap(await listPosts()), {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
}
