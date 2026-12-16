import { listPosts } from "../lib/publicPosts";
import { rss } from "../lib/xml";

export async function GET() {
  try {
    return new Response(rss(await listPosts()), {
      headers: {
        "Content-Type": "application/rss+xml; charset=utf-8",
        "Cache-Control": "no-cache",
      },
    });
  } catch {
    return new Response("Temporarily unavailable", {
      status: 503,
      headers: { "Retry-After": "60", "Cache-Control": "no-store" },
    });
  }
}
